"""
Configuración para producción.
Importa settings base y sobrescribe solo lo necesario.
"""
from .settings import *
import os
from pathlib import Path

# ============================================
# 🔐 SEGURIDAD - PRODUCCIÓN
# ============================================

# DEBUG debe estar en False en producción
DEBUG = os.environ.get('DEBUG', 'False') == 'True'

# Secret Key desde variable de entorno (NUNCA hardcodear)
SECRET_KEY = os.environ.get('SECRET_KEY', SECRET_KEY)

# Hosts permitidos (separados por comas)
ALLOWED_HOSTS = os.environ.get('ALLOWED_HOSTS', '').split(',')
if not ALLOWED_HOSTS or ALLOWED_HOSTS == ['']:
    ALLOWED_HOSTS = ['*']  # Fallback, pero deberías especificar tu dominio

# ============================================
# 🌐 CORS - PRODUCCIÓN
# ============================================

# NO permitir todos los orígenes en producción
CORS_ALLOW_ALL_ORIGINS = False

# Lista de orígenes permitidos (separados por comas)
CORS_ALLOWED_ORIGINS = os.environ.get('CORS_ALLOWED_ORIGINS', '').split(',')
# Filtrar strings vacíos
CORS_ALLOWED_ORIGINS = [origin.strip() for origin in CORS_ALLOWED_ORIGINS if origin.strip()]

# Si no hay orígenes configurados, usar fallback (NO recomendado para producción)
if not CORS_ALLOWED_ORIGINS:
    CORS_ALLOWED_ORIGINS = [
        "https://tu-frontend.railway.app",
        "https://tu-frontend.vercel.app",
        "https://tu-frontend.netlify.app",
    ]

CORS_ALLOW_CREDENTIALS = True

# ============================================
# 🗄️ BASE DE DATOS - PRODUCCIÓN (PostgreSQL)
# ============================================

# Usar PostgreSQL en producción (mejor que SQLite)
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.environ.get('DB_NAME', 'postgres'),
        'USER': os.environ.get('DB_USER', 'postgres'),
        'PASSWORD': os.environ.get('DB_PASSWORD', ''),
        'HOST': os.environ.get('DB_HOST', 'localhost'),
        'PORT': os.environ.get('DB_PORT', '5432'),
    }
}

# ============================================
# 📁 ARCHIVOS ESTÁTICOS Y MEDIA
# ============================================

# Archivos estáticos
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')
STATIC_URL = '/static/'

# Archivos media (imágenes subidas)
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
MEDIA_URL = '/media/'

# Usar WhiteNoise para servir archivos estáticos (recomendado)
MIDDLEWARE.insert(1, 'whitenoise.middleware.WhiteNoiseMiddleware')
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

# ============================================
# 🔒 SEGURIDAD ADICIONAL
# ============================================

# HTTPS en producción
SECURE_SSL_REDIRECT = os.environ.get('SECURE_SSL_REDIRECT', 'False') == 'True'
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True

# ============================================
# 📧 LOGGING (Opcional)
# ============================================

LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'root': {
        'handlers': ['console'],
        'level': 'WARNING',
    },
    'loggers': {
        'django': {
            'handlers': ['console'],
            'level': os.getenv('DJANGO_LOG_LEVEL', 'INFO'),
            'propagate': False,
        },
    },
}

