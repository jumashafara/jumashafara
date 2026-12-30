"""Email through Brevo. A failure is logged and never loses a message."""
import logging

import requests
from django.conf import settings

logger = logging.getLogger(__name__)


def new_message(message):
    if not (settings.BREVO_API_KEY and settings.MESSAGES_EMAIL):
        logger.info('BREVO_API_KEY or MESSAGES_EMAIL is not set; message %s is in admin only', message.pk)
        return
    body = {
        'sender': {'name': 'Portfolio website', 'email': settings.DEFAULT_FROM_EMAIL},
        'to': [{'email': settings.MESSAGES_EMAIL}],
        'subject': f'Website message from {message.name}: {message.get_topic_display()}',
        'textContent': f'{message.name} <{message.email}>\n\n{message.message}',
        'replyTo': {'email': message.email},
    }
    try:
        requests.post(
            'https://api.brevo.com/v3/smtp/email',
            json=body, headers={'api-key': settings.BREVO_API_KEY}, timeout=5,
        ).raise_for_status()
    except requests.RequestException:
        logger.exception('Could not email message %s', message.pk)
