"""
URL configuration for ecommerce project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse, HttpResponseRedirect

# ⭐ IMPORTANTE PARA SERVIR IMÁGENES
from django.conf import settings
from django.conf.urls.static import static


def api_root(request):
    """
    Vista raíz que muestra información sobre los endpoints disponibles de la API.
    """
    return JsonResponse({
        'message': 'Bienvenido a la API de Ecommerce',
        'version': '1.0.0',
        'endpoints': {
            'admin': '/admin/',
            'autenticación': {
                'registro': '/api/auth/register/',
                'login': '/api/auth/login/',
                'refresh_token': '/api/auth/refresh/',
                'perfil_usuario': '/api/auth/profile/ (GET, PUT)',
                'cambiar_contraseña': '/api/auth/change-password/ (POST)',
            },
            'productos': {
                'listar_categorias': '/api/products/categories/',
                'listar_productos': '/api/products/products/',
                'detalle_producto': '/api/products/products/<id>/',
                'comprar_producto': '/api/products/products/<id>/purchase/',
                'reseñas': '/api/products/products/<product_id>/reviews/',
                'crear_reseña': '/api/products/products/<product_id>/reviews/create/',
            },
            'carrito': {
                'obtener_carrito': '/api/products/cart/ (GET)',
                'crear_obtener_carrito': '/api/products/cart/ (POST)',
                'agregar_al_carrito': '/api/products/cart/add/ (POST)',
                'actualizar_item': '/api/products/cart/item/<item_id>/ (PUT)',
                'eliminar_item': '/api/products/cart/item/<item_id>/delete/ (DELETE)',
                'limpiar_carrito': '/api/products/cart/clear/ (DELETE)',
            },
            'órdenes': {
                'listar_órdenes': '/api/products/orders/ (GET)',
                'crear_orden': '/api/products/orders/create/ (POST)',
                'detalle_orden': '/api/products/orders/<order_id>/ (GET)',
            },
            'direcciones': {
                'listar_direcciones': '/api/products/addresses/ (GET, POST)',
                'detalle_dirección': '/api/products/addresses/<address_id>/ (GET, PUT, DELETE)',
            },
            'cupones': {
                'listar_cupones': '/api/products/coupons/ (GET)',
                'validar_cupón': '/api/products/coupons/validate/ (POST)',
            },
            'wishlist': {
                'listar_favoritos': '/api/products/wishlist/ (GET)',
                'agregar_favorito': '/api/products/wishlist/add/<product_id>/ (POST)',
                'eliminar_favorito': '/api/products/wishlist/remove/<product_id>/ (DELETE)',
            }
        },
        'documentation': 'Consulta los endpoints disponibles arriba'
    })


urlpatterns = [
    path('', api_root, name='api-root'),
    path('api/', api_root, name='api-root-alt'),  # Ruta alternativa para /api/
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),  # Autenticación y registro
    path('api/products/', include('products.urls')),  # Productos y carrito
    
    # Redirecciones amigables para rutas comunes
    path('products/', lambda request: HttpResponseRedirect('/api/products/products/')),
    path('auth/', lambda request: HttpResponseRedirect('/api/auth/')),
]

# ⭐ MOSTRAR ARCHIVOS MEDIA (imagenes) EN DESARROLLO
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
