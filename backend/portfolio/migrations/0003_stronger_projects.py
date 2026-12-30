"""Lead with the strongest projects and drop DATAIDEA Logger, which is no longer maintained."""
import json
from pathlib import Path

from django.db import migrations

FOLDER = Path(__file__).resolve().parent.parent / 'content' / 'projects'
SLUGS = [
    'workmate',
    'cepa-parliament-watch-chatbots',
    'open-price-engine-api',
    'cepa-websites',
    'plant-disease-detection',
    'mental-health-assistant',
    'programming-for-data-science-course',
]


def update(apps, schema_editor):
    projects = apps.get_model('portfolio', 'Project').objects
    projects.filter(slug='dataidea-logger').delete()
    for order, slug in enumerate(SLUGS):
        # A project already in the database keeps its text: it may have been edited in admin.
        if projects.filter(slug=slug).update(order=order):
            continue
        head, body = (FOLDER / f'{slug}.md').read_text(encoding='utf-8').split('\n---\n', 1)
        row = json.loads(head)
        row['technologies'] = '\n'.join(row['technologies'])
        projects.create(slug=slug, body=body, is_published=True, **{**row, 'order': order})


class Migration(migrations.Migration):
    dependencies = [('portfolio', '0002_first_content')]
    operations = [migrations.RunPython(update, migrations.RunPython.noop)]
