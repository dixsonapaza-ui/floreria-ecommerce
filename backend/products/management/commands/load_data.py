"""
Management command para cargar datos desde data.json
Uso: python manage.py load_data
"""
from django.core.management.base import BaseCommand
from django.core.management import call_command
import os


class Command(BaseCommand):
    help = 'Carga datos desde data.json a la base de datos'

    def handle(self, *args, **options):
        data_file = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), 'data.json')
        
        if not os.path.exists(data_file):
            self.stdout.write(self.style.ERROR(f'❌ Archivo {data_file} no encontrado'))
            self.stdout.write(self.style.WARNING('💡 Asegúrate de que data.json esté en la carpeta backend/'))
            return
        
        self.stdout.write(self.style.SUCCESS(f'📦 Cargando datos desde {data_file}...'))
        
        try:
            # Cargar datos
            call_command('loaddata', data_file, verbosity=1)
            self.stdout.write(self.style.SUCCESS('✅ Datos cargados exitosamente!'))
            
            # Mostrar resumen
            from products.models import Product, Category
            from accounts.models import User
            
            self.stdout.write(self.style.SUCCESS(
                f'\n📊 Resumen de datos cargados:\n'
                f'   - Categorías: {Category.objects.count()}\n'
                f'   - Productos: {Product.objects.count()}\n'
                f'   - Usuarios: {User.objects.count()}\n'
            ))
            
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'❌ Error al cargar datos: {e}'))
            raise

