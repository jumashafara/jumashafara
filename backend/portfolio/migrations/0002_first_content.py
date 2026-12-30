"""Fill a new site from portfolio/content/. After this, edit everything in admin."""
import json
from pathlib import Path

from django.db import migrations

CONTENT = Path(__file__).resolve().parent.parent / 'content'


def as_text(row):
    return {key: '\n'.join(value) if isinstance(value, list) else value for key, value in row.items()}


def load(apps, schema_editor):
    model = lambda name: apps.get_model('portfolio', name).objects
    cv = json.loads((CONTENT / 'cv.json').read_text(encoding='utf-8'))
    model('Profile').create(**as_text(cv['profile']))
    for name, rows in (('Job', cv['jobs']), ('Education', cv['education'])):
        for row in rows:
            model(name).create(**as_text(row))
    for name, rows in (('Certificate', cv['certificates']), ('Referee', cv['referees'])):
        for order, row in enumerate(rows):
            model(name).create(order=order, **as_text(row))
    for name, folder in (('Project', 'projects'), ('Course', 'courses'), ('Post', 'posts')):
        for file in sorted((CONTENT / folder).glob('*.md')):
            head, body = file.read_text(encoding='utf-8').split('\n---\n', 1)
            model(name).create(slug=file.stem, body=body, is_published=True, **as_text(json.loads(head)))


class Migration(migrations.Migration):
    dependencies = [('portfolio', '0001_initial')]
    operations = [migrations.RunPython(load, migrations.RunPython.noop)]
