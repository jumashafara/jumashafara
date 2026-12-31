from unittest.mock import patch

import requests
from django.contrib.auth.models import User
from django.core.cache import cache
from django.test import override_settings
from rest_framework.test import APITestCase

from .models import Message, Post, Project

MESSAGE = {'name': 'Amina Nakato', 'email': 'amina@example.com', 'topic': 'project', 'message': 'Hello'}


class ContentTests(APITestCase):
    """The first content is loaded by a migration, so it is here in tests too."""

    def test_site_has_everything(self):
        site = self.client.get('/site/').json()
        self.assertEqual(site['profile']['name'], 'Juma Shafara')
        self.assertEqual(
            {key: len(site[key]) for key in site if key != 'profile'},
            {'jobs': 7, 'education': 3, 'certificates': 4, 'referees': 0, 'comments': 6, 'projects': 7, 'courses': 5, 'posts': 3},
        )
        self.assertEqual(site['jobs'][0]['organisation'], 'Refactory')  # current, newest first
        self.assertEqual([p['slug'] for p in site['projects']][:3], ['workmate', 'cepa-parliament-watch-chatbots', 'open-price-engine-api'])
        self.assertIn('Django', site['projects'][2]['technologies'])
        self.assertEqual([p['url'] for p in site['projects']][:3], ['', 'https://www.parliamentwatch.ug', 'https://www.openpricengine.com'])

    def test_every_listed_page_opens_with_its_text(self):
        site = self.client.get('/site/').json()
        for kind in ('projects', 'courses', 'posts'):
            for item in site[kind]:
                self.assertNotIn('body', item)
                self.assertTrue(self.client.get(f'/{kind}/{item["slug"]}/').json()['body'])

    def test_unpublished_pages_are_hidden(self):
        Post.objects.update(is_published=False)
        Project.objects.update(is_published=False)
        site = self.client.get('/site/').json()
        self.assertEqual((site['posts'], site['projects']), ([], []))
        self.assertEqual(self.client.get(f'/posts/{Post.objects.first().slug}/').status_code, 404)


class MessageTests(APITestCase):
    def setUp(self):
        cache.clear()  # throttle counts

    def post(self, **changes):
        return self.client.post('/messages/', {**MESSAGE, **changes}, format='json')

    def test_message_is_saved(self):
        self.assertEqual(self.post(status='closed', notes='hi').status_code, 201)
        message = Message.objects.get()
        self.assertEqual((message.name, message.status, message.notes), ('Amina Nakato', 'new', ''))

    def test_rejects_bad_details(self):
        for bad in ({'email': 'nope'}, {'name': ''}, {'message': ''}, {'topic': 'x'}, {'message': 'x' * 3001}):
            self.assertEqual(self.post(**bad).status_code, 400, bad)
        self.assertFalse(Message.objects.exists())

    def test_bots_are_dropped_quietly(self):
        self.assertEqual(self.post(website='http://spam').status_code, 201)
        self.assertFalse(Message.objects.exists())

    def test_rate_limit(self):
        self.assertEqual([self.post().status_code for _ in range(21)][-2:], [201, 429])

    def test_messages_cannot_be_read(self):
        self.assertEqual(self.client.get('/messages/').status_code, 405)

    @override_settings(BREVO_API_KEY='key', MESSAGES_EMAIL='me@example.com')
    @patch('portfolio.notify.logger')
    @patch('portfolio.notify.requests.post')
    def test_email_is_sent_and_a_failure_loses_nothing(self, send, _logger):
        self.post()
        self.assertEqual(send.call_args.kwargs['json']['replyTo'], {'email': 'amina@example.com'})
        send.side_effect = requests.ConnectionError
        self.assertEqual(self.post().status_code, 201)
        self.assertEqual(Message.objects.count(), 2)


class AdminTests(APITestCase):
    def test_admin_pages_open(self):
        self.client.force_login(User.objects.create_superuser('boss', 'boss@example.com', 'x'))
        for model in ('message', 'project', 'course', 'post', 'job', 'education', 'certificate', 'referee', 'comment'):
            for page in ('', 'add/'):
                self.assertEqual(self.client.get(f'/admin/portfolio/{model}/{page}').status_code, 200, model)
        self.assertEqual(self.client.get('/admin/portfolio/profile/').status_code, 200)
        self.assertEqual(self.client.get('/admin/portfolio/profile/add/').status_code, 403)  # only one profile
