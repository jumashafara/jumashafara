"""Settings for the portfolio API. Same shape as the DATAIDEA backend."""

from pathlib import Path

from decouple import Csv, config
from django.core.exceptions import ImproperlyConfigured

BASE_DIR = Path(__file__).resolve().parent.parent

# Off unless asked for, so a missing setting never exposes debug pages.
DEBUG = config('DEBUG', default=False, cast=bool)

# Production refuses to start without its own key.
SECRET_KEY = config('SECRET_KEY', default='local-development-only-key-not-for-production' if DEBUG else '')
if not SECRET_KEY:
    raise ImproperlyConfigured('Set SECRET_KEY in the environment.')

ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='api.jumashafara.dataidea.org,localhost,127.0.0.1', cast=Csv())
FRONTEND_URL = config('FRONTEND_URL', default='https://jumashafara.dataidea.org')

# Trust TLS terminated by Caddy
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
USE_X_FORWARDED_HOST = True

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    'portfolio',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'main.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'main.wsgi.application'

# Local development and tests without Postgres: USE_SQLITE=True
if config('USE_SQLITE', default=False, cast=bool):
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': config('PGDATABASE', default='jumashafara'),
            'USER': config('PGUSER', default='jumashafara'),
            'PASSWORD': config('PGPASSWORD', default=''),
            'HOST': config('PGHOST', default='localhost'),
            'PORT': config('PGPORT', default='5432'),
        }
    }

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': f'django.contrib.auth.password_validation.{name}'}
    for name in (
        'UserAttributeSimilarityValidator', 'MinimumLengthValidator',
        'CommonPasswordValidator', 'NumericPasswordValidator',
    )
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Africa/Kampala'
USE_I18N = True
USE_TZ = True

STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STORAGES = {
    'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
    'staticfiles': {
        'BACKEND': (
            'django.contrib.staticfiles.storage.StaticFilesStorage' if DEBUG
            else 'whitenoise.storage.CompressedManifestStaticFilesStorage'
        ),
    },
}

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

REST_FRAMEWORK = {
    # Contact form, per visitor address.
    'DEFAULT_THROTTLE_RATES': {'messages': '20/hour'},
    # One reverse proxy (Caddy) sits in front; trust only the address it adds.
    'NUM_PROXIES': 1,
    # Everything the API serves is public. Editing happens in /admin/ only.
    'DEFAULT_AUTHENTICATION_CLASSES': [],
    'DEFAULT_PERMISSION_CLASSES': ['rest_framework.permissions.AllowAny'],
    'DEFAULT_RENDERER_CLASSES': ['rest_framework.renderers.JSONRenderer'],
}

CORS_ALLOWED_ORIGINS = [FRONTEND_URL]
CSRF_TRUSTED_ORIGINS = ['https://api.jumashafara.dataidea.org']

# api.dataidea.org sets cookies for every subdomain, including this one.
# Own names, so a DATAIDEA admin login never breaks this one.
SESSION_COOKIE_NAME = 'jumashafara_session'
CSRF_COOKIE_NAME = 'jumashafara_csrf'
SESSION_COOKIE_SECURE = CSRF_COOKIE_SECURE = not DEBUG

# Email (Brevo). With no key, nothing is sent and messages are still saved.
BREVO_API_KEY = config('BREVO_API_KEY', default='')
DEFAULT_FROM_EMAIL = config('DEFAULT_FROM_EMAIL', default='noreply@dataidea.org')
MESSAGES_EMAIL = config('MESSAGES_EMAIL', default='')
