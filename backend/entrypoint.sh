#!/bin/sh
set -e

echo "Waiting for database..."
python - <<'PY'
import os, time
import psycopg2

host = os.environ.get("PGHOST", "db")
port = int(os.environ.get("PGPORT", "5432"))
name = os.environ.get("PGDATABASE", "jumashafara")
user = os.environ.get("PGUSER", "jumashafara")
password = os.environ.get("PGPASSWORD", "")

for attempt in range(30):
    try:
        conn = psycopg2.connect(
            host=host, port=port, dbname=name, user=user, password=password
        )
        conn.close()
        print("Database is ready.")
        break
    except Exception as exc:
        print(f"DB not ready ({attempt + 1}/30): {exc}")
        time.sleep(2)
else:
    raise SystemExit("Database did not become ready in time.")
PY

python manage.py migrate --noinput
python manage.py collectstatic --noinput

exec gunicorn main.wsgi:application \
  --bind 0.0.0.0:8000 \
  --workers "${GUNICORN_WORKERS:-3}" \
  --timeout 120 \
  --access-logfile - \
  --error-logfile -
