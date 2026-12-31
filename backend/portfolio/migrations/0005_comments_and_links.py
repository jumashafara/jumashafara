"""Add the first TikTok comments, and links to the projects people can open."""
import json
from pathlib import Path

from django.db import migrations

CONTENT = Path(__file__).resolve().parent.parent / 'content'
LINKS = [
    # slug, link before, link after. A link changed in admin stays as it is.
    ('open-price-engine-api', 'https://openpriceengine.com', 'https://www.openpricengine.com'),
    ('cepa-parliament-watch-chatbots', '', 'https://www.parliamentwatch.ug'),
]


def update(apps, schema_editor):
    comments = apps.get_model('portfolio', 'Comment').objects
    for order, row in enumerate(json.loads((CONTENT / 'comments.json').read_text(encoding='utf-8'))):
        comments.create(order=order, **row)

    projects = apps.get_model('portfolio', 'Project').objects
    for slug, before, after in LINKS:
        projects.filter(slug=slug, url=before).update(url=after)
    # WorkMate can be opened online, so the page no longer says that it has no link.
    for project in projects.filter(slug='workmate'):
        project.body = project.body.replace('WorkMate is an internal system, so there is no public link.', 'WorkMate is an internal system.')
        project.save()


class Migration(migrations.Migration):
    dependencies = [('portfolio', '0004_comments')]
    operations = [migrations.RunPython(update, migrations.RunPython.noop)]
