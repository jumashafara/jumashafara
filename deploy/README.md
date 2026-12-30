# Portfolio website

- `backend/`: Django. All content and contact messages, edited in `/admin/`.
- `frontend/`: Next.js, in the DATAIDEA look (`dataidea/branding/brand-guidelines.md`).
- `deploy/`: Docker Compose and Caddy, next to the DATAIDEA site on the Contabo server.

The `README.md` at the top of this repository is the GitHub profile page, not this one.

## Run locally

    cd backend && cp .env.example .env && python3.12 -m venv .venv
    .venv/bin/pip install -r requirements.txt
    .venv/bin/python manage.py migrate            # also loads the first content
    .venv/bin/python manage.py createsuperuser
    .venv/bin/python manage.py runserver

    cd frontend && npm ci
    NEXT_PUBLIC_BACKEND_URL=http://localhost:8000 npm run dev

Tests: `.venv/bin/python manage.py test`

## First deploy

1. DNS: `jumashafara` and `api.jumashafara` as A records to `217.76.49.201`. `jumashafara` is a CNAME to GitHub Pages today, so replace it.
2. On the server make `/opt/apps/jumashafara/` with `docker-compose.yml` and `.env` (from `.env.example`).
3. Add `DEPLOY_KEY` to this repository's Actions secrets.
4. Push to `main`: the two workflows copy each folder and rebuild it, backend first.
5. Add `Caddyfile.snippet` to `/opt/proxy/Caddyfile` and reload Caddy.
6. `docker exec -it jumashafara-backend python manage.py createsuperuser`

After that, a push to `main` deploys whichever folder changed.

Without `DEPLOY_KEY`, deploy by hand from a clean checkout (same for `frontend`):

    git archive HEAD backend | ssh root@217.76.49.201 'cd /opt/apps/jumashafara && rm -rf backend && tar x && docker compose up -d --build backend'
