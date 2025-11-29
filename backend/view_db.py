"""
Script para visualizar datos de la base de datos SQLite
Ejecutar: python view_db.py
"""
import os
import django

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecommerce.settings')
django.setup()

from accounts.models import User
from products.models import Product, Category, Cart, CartItem, Order, OrderItem, Coupon

def print_separator(title):
    print("\n" + "="*60)
    print(f"  {title}")
    print("="*60)

def view_users():
    print_separator("👤 USUARIOS")
    users = User.objects.all()
    if users.exists():
        print(f"Total: {users.count()}\n")
        for user in users:
            print(f"  ID: {user.id}")
            print(f"  Email: {user.email}")
            print(f"  Nombre: {user.first_name} {user.last_name}")
            print(f"  Es Staff: {user.is_staff}")
            print(f"  Fecha Registro: {user.date_joined}")
            print("-" * 60)
    else:
        print("  No hay usuarios registrados")

def view_categories():
    print_separator("📁 CATEGORÍAS")
    categories = Category.objects.all()
    if categories.exists():
        print(f"Total: {categories.count()}\n")
        for cat in categories:
            print(f"  ID: {cat.id} | Nombre: {cat.name}")
            print(f"  Descripción: {cat.description or 'Sin descripción'}")
            print("-" * 60)
    else:
        print("  No hay categorías")

def view_products():
    print_separator("🛍️ PRODUCTOS")
    products = Product.objects.all()
    if products.exists():
        print(f"Total: {products.count()}\n")
        for product in products:
            print(f"  ID: {product.id}")
            print(f"  Nombre: {product.name}")
            print(f"  Precio: S/ {product.price}")
            print(f"  Stock: {product.stock}")
            print(f"  Categoría: {product.category.name if product.category else 'Sin categoría'}")
            print(f"  Imagen: {product.image.name if product.image else 'Sin imagen'}")
            print("-" * 60)
    else:
        print("  No hay productos")

def view_carts():
    print_separator("🛒 CARRITOS")
    carts = Cart.objects.all()
    if carts.exists():
        print(f"Total: {carts.count()}\n")
        for cart in carts:
            print(f"  ID: {cart.id}")
            print(f"  Usuario: {cart.user.email if cart.user else 'Anónimo'}")
            print(f"  Items: {cart.items.count()}")
            print(f"  Total: S/ {cart.get_total():.2f}")
            print("-" * 60)
    else:
        print("  No hay carritos")

def view_orders():
    print_separator("📦 PEDIDOS")
    orders = Order.objects.all()
    if orders.exists():
        print(f"Total: {orders.count()}\n")
        for order in orders:
            print(f"  ID: {order.id}")
            print(f"  Número: {order.order_number}")
            print(f"  Usuario: {order.user.email}")
            print(f"  Estado: {order.status}")
            print(f"  Total: S/ {order.total:.2f}")
            print(f"  Fecha: {order.created_at}")
            print("-" * 60)
    else:
        print("  No hay pedidos")

def view_coupons():
    print_separator("🎫 CUPONES")
    coupons = Coupon.objects.all()
    if coupons.exists():
        print(f"Total: {coupons.count()}\n")
        for coupon in coupons:
            print(f"  ID: {coupon.id}")
            print(f"  Código: {coupon.code}")
            print(f"  Descuento: {coupon.discount}%")
            print(f"  Válido: {coupon.valid_from} - {coupon.valid_to}")
            print(f"  Activo: {coupon.active}")
            print("-" * 60)
    else:
        print("  No hay cupones")

def main():
    print("\n" + "="*60)
    print("  📊 VISUALIZADOR DE BASE DE DATOS - ECOMMERCE")
    print("="*60)
    
    view_users()
    view_categories()
    view_products()
    view_carts()
    view_orders()
    view_coupons()
    
    print("\n" + "="*60)
    print("  ✅ Visualización completada")
    print("="*60 + "\n")

if __name__ == "__main__":
    main()

