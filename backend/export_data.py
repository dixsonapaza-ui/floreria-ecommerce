#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Script para exportar datos de la base de datos local
"""
import os
import sys
import django
import json

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecommerce.settings')
django.setup()

from django.core.management import call_command
from io import StringIO

# Configurar salida UTF-8
sys.stdout.reconfigure(encoding='utf-8')

try:
    # Exportar datos excluyendo permisos y contenttypes
    output = StringIO()
    call_command(
        'dumpdata',
        '--exclude', 'auth.permission',
        '--exclude', 'contenttypes',
        '--exclude', 'sessions',
        '--indent', '2',
        stdout=output
    )
    
    # Guardar en archivo con codificación UTF-8
    with open('data.json', 'w', encoding='utf-8') as f:
        f.write(output.getvalue())
    
    print("✅ Datos exportados exitosamente a data.json")
    print(f"📦 Tamaño del archivo: {os.path.getsize('data.json')} bytes")
    
except Exception as e:
    print(f"❌ Error al exportar: {e}")
    sys.exit(1)

