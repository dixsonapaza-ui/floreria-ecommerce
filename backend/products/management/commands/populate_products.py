"""
Management command para poblar la base de datos con categorías y productos de florería
Uso: python manage.py populate_products
"""
from django.core.management.base import BaseCommand
from products.models import Category, Product


class Command(BaseCommand):
    help = 'Pobla la base de datos con categorías y productos de florería'

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Iniciando poblacion de datos de florería...'))

        # Crear categorías
        categories_data = [
            {'name': 'Rosas'},
            {'name': 'Plantas de Interior'},
            {'name': 'Suculentas'},
            {'name': 'Plantas de Exterior'},
            {'name': 'Arreglos Florales'},
            {'name': 'Plantas Aromáticas'},
            {'name': 'Orquídeas'},
            {'name': 'Cactus'},
        ]

        categories = {}
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(name=cat_data['name'])
            categories[cat_data['name']] = category
            if created:
                self.stdout.write(self.style.SUCCESS(f'[OK] Categoria creada: {category.name}'))
            else:
                self.stdout.write(self.style.WARNING(f'[EXISTE] Categoria ya existe: {category.name}'))

        # Productos de florería
        products_data = [
            # ROSAS
            {
                'name': 'Rosa Roja Clásica',
                'description': 'Hermosas rosas rojas frescas, perfectas para expresar amor y pasión. Ideal para regalos románticos.',
                'price': 45.00,
                'stock': 50,
                'category': 'Rosas',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },
            {
                'name': 'Rosa Blanca Elegante',
                'description': 'Rosas blancas puras y elegantes, símbolo de pureza e inocencia. Perfectas para ocasiones especiales.',
                'price': 42.00,
                'stock': 40,
                'category': 'Rosas',
                'image': 'https://images.unsplash.com/photo-1563241522-7a3c7b5bd7f2?w=500'
            },
            {
                'name': 'Rosa Rosa Romántica',
                'description': 'Delicadas rosas rosadas que transmiten ternura y gratitud. Ideal para mostrar aprecio.',
                'price': 40.00,
                'stock': 35,
                'category': 'Rosas',
                'image': 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=500'
            },
            {
                'name': 'Rosa Amarilla Brillante',
                'description': 'Rosas amarillas vibrantes que expresan amistad y alegría. Perfectas para celebrar.',
                'price': 38.00,
                'stock': 30,
                'category': 'Rosas',
                'image': 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=500'
            },

            # PLANTAS DE INTERIOR
            {
                'name': 'Monstera Deliciosa',
                'description': 'Planta tropical de hojas grandes y perforadas. Perfecta para decorar interiores modernos. Fácil cuidado.',
                'price': 85.00,
                'stock': 25,
                'category': 'Plantas de Interior',
                'image': 'https://images.unsplash.com/photo-1519336056116-9e4ee8130b26?w=500'
            },
            {
                'name': 'Pothos Dorado',
                'description': 'Planta colgante de fácil mantenimiento. Purifica el aire y crece rápidamente. Ideal para principiantes.',
                'price': 35.00,
                'stock': 60,
                'category': 'Plantas de Interior',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Sansevieria Trifasciata',
                'description': 'También conocida como Lengua de Suegra. Planta muy resistente que purifica el aire. Perfecta para oficinas.',
                'price': 45.00,
                'stock': 40,
                'category': 'Plantas de Interior',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Ficus Lyrata',
                'description': 'Planta de hojas grandes en forma de violín. Elegante y decorativa. Requiere luz indirecta.',
                'price': 120.00,
                'stock': 15,
                'category': 'Plantas de Interior',
                'image': 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500'
            },
            {
                'name': 'Calathea Medallion',
                'description': 'Planta con hojas decorativas en tonos verdes y púrpuras. Ideal para ambientes húmedos.',
                'price': 55.00,
                'stock': 20,
                'category': 'Plantas de Interior',
                'image': 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500'
            },

            # SUCULENTAS
            {
                'name': 'Echeveria Elegans',
                'description': 'Suculenta en forma de rosa con hojas carnosas. Muy resistente y fácil de cuidar. Perfecta para principiantes.',
                'price': 25.00,
                'stock': 80,
                'category': 'Suculentas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Aloe Vera',
                'description': 'Planta medicinal con propiedades curativas. Ideal para quemaduras y cuidado de la piel. Muy fácil de mantener.',
                'price': 30.00,
                'stock': 70,
                'category': 'Suculentas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Crassula Ovata',
                'description': 'También conocida como Árbol de Jade. Suculenta que atrae la buena suerte según el Feng Shui.',
                'price': 35.00,
                'stock': 50,
                'category': 'Suculentas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Haworthia Fasciata',
                'description': 'Pequeña suculenta con rayas blancas. Perfecta para terrarios y espacios pequeños.',
                'price': 20.00,
                'stock': 90,
                'category': 'Suculentas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },

            # PLANTAS DE EXTERIOR
            {
                'name': 'Lavanda',
                'description': 'Planta aromática con flores moradas. Perfecta para jardines y terrazas. Atrae mariposas.',
                'price': 40.00,
                'stock': 45,
                'category': 'Plantas de Exterior',
                'image': 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500'
            },
            {
                'name': 'Hortensia Azul',
                'description': 'Arbusto con grandes flores azules. Ideal para jardines con sombra parcial. Muy decorativa.',
                'price': 75.00,
                'stock': 20,
                'category': 'Plantas de Exterior',
                'image': 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500'
            },
            {
                'name': 'Geranio Rojo',
                'description': 'Planta de exterior muy resistente con flores rojas vibrantes. Fácil cuidado y floración continua.',
                'price': 28.00,
                'stock': 55,
                'category': 'Plantas de Exterior',
                'image': 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500'
            },
            {
                'name': 'Petunia Multicolor',
                'description': 'Planta colgante con flores en diversos colores. Perfecta para balcones y jardineras.',
                'price': 32.00,
                'stock': 40,
                'category': 'Plantas de Exterior',
                'image': 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500'
            },

            # ARREGLOS FLORALES
            {
                'name': 'Arreglo de Rosas Rojas',
                'description': 'Hermoso arreglo floral con 12 rosas rojas, follaje verde y decoración elegante. Perfecto para aniversarios.',
                'price': 180.00,
                'stock': 15,
                'category': 'Arreglos Florales',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },
            {
                'name': 'Ramo de Girasoles',
                'description': 'Arreglo alegre con girasoles frescos y follaje complementario. Transmite alegría y energía positiva.',
                'price': 95.00,
                'stock': 20,
                'category': 'Arreglos Florales',
                'image': 'https://images.unsplash.com/photo-1597848212624-e593b32af5d2?w=500'
            },
            {
                'name': 'Centro de Mesa Elegante',
                'description': 'Arreglo floral para centro de mesa con flores variadas y colores armoniosos. Ideal para eventos.',
                'price': 150.00,
                'stock': 12,
                'category': 'Arreglos Florales',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },
            {
                'name': 'Cesta de Flores Mixtas',
                'description': 'Hermosa cesta con flores de temporada en colores vibrantes. Perfecta para cualquier ocasión.',
                'price': 120.00,
                'stock': 18,
                'category': 'Arreglos Florales',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },

            # PLANTAS AROMÁTICAS
            {
                'name': 'Albahaca',
                'description': 'Hierba aromática perfecta para cocina. Hojas frescas y fragantes. Fácil de cultivar en maceta.',
                'price': 18.00,
                'stock': 100,
                'category': 'Plantas Aromáticas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Romero',
                'description': 'Planta aromática perenne. Ideal para cocina y jardín. Muy resistente y fácil de mantener.',
                'price': 22.00,
                'stock': 80,
                'category': 'Plantas Aromáticas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Menta',
                'description': 'Hierba aromática refrescante. Perfecta para tés y cócteles. Crece rápidamente.',
                'price': 20.00,
                'stock': 90,
                'category': 'Plantas Aromáticas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Tomillo',
                'description': 'Planta aromática pequeña y resistente. Ideal para jardines de hierbas y cocina mediterránea.',
                'price': 19.00,
                'stock': 85,
                'category': 'Plantas Aromáticas',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },

            # ORQUÍDEAS
            {
                'name': 'Orquídea Phalaenopsis Blanca',
                'description': 'Elegante orquídea blanca de larga duración. Floración de varios meses. Perfecta para interiores.',
                'price': 95.00,
                'stock': 25,
                'category': 'Orquídeas',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },
            {
                'name': 'Orquídea Morada',
                'description': 'Hermosa orquídea en tonos morados. Exótica y elegante. Requiere cuidados específicos.',
                'price': 110.00,
                'stock': 18,
                'category': 'Orquídeas',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },
            {
                'name': 'Orquídea Rosa',
                'description': 'Delicada orquídea en tonos rosados. Floración espectacular y duradera.',
                'price': 100.00,
                'stock': 20,
                'category': 'Orquídeas',
                'image': 'https://images.unsplash.com/photo-1518621012428-8ae5b2a7d660?w=500'
            },

            # CACTUS
            {
                'name': 'Cactus Barril Dorado',
                'description': 'Cactus grande y redondo con espinas doradas. Muy resistente y decorativo.',
                'price': 45.00,
                'stock': 30,
                'category': 'Cactus',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Cactus Columna',
                'description': 'Cactus alto y elegante. Perfecto para decoración moderna. Muy fácil de cuidar.',
                'price': 35.00,
                'stock': 40,
                'category': 'Cactus',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
            {
                'name': 'Cactus Estrella',
                'description': 'Pequeño cactus en forma de estrella. Ideal para terrarios y espacios pequeños.',
                'price': 25.00,
                'stock': 60,
                'category': 'Cactus',
                'image': 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'
            },
        ]

        # Crear productos
        created_count = 0
        updated_count = 0

        for product_data in products_data:
            category_name = product_data.pop('category')
            category = categories.get(category_name)
            
            product, created = Product.objects.update_or_create(
                name=product_data['name'],
                defaults={
                    **product_data,
                    'category': category
                }
            )
            
            if created:
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f'[OK] Producto creado: {product.name}'))
            else:
                updated_count += 1
                self.stdout.write(self.style.WARNING(f'[ACTUALIZADO] Producto actualizado: {product.name}'))

        self.stdout.write(self.style.SUCCESS(
            f'\n¡Poblacion completada!\n'
            f'Resumen:\n'
            f'   - Categorias: {len(categories)}\n'
            f'   - Productos creados: {created_count}\n'
            f'   - Productos actualizados: {updated_count}\n'
            f'   - Total productos: {Product.objects.count()}'
        ))

