from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Category(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField(default=0)

    # categoría
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    # ⭐ IMAGEN: Permite subir archivo o usar URL externa
    image = models.ImageField(
        upload_to='products/',
        null=True,
        blank=True,
        help_text="Sube una imagen del producto desde tu computadora"
    )
    image_url = models.URLField(
        max_length=500,
        null=True,
        blank=True,
        help_text="O proporciona una URL externa de la imagen (si no subes archivo)"
    )

    def __str__(self):
        return self.name
    
    def get_image_url(self):
        """Retorna la URL de la imagen (archivo subido o URL externa)"""
        if self.image:
            return self.image.url
        elif self.image_url:
            return self.image_url
        return None


class Cart(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='cart',
        null=True,
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        if self.user:
            return f"Cart de {self.user.username}"
        return f"Cart {self.id}"
    
    @classmethod
    def get_or_create_cart(cls, user):
        """Obtiene o crea un carrito para el usuario"""
        cart, created = cls.objects.get_or_create(user=user)
        return cart


class CartItem(models.Model):
    cart = models.ForeignKey(
        Cart,
        related_name="items",
        on_delete=models.CASCADE
    )
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE
    )
    quantity = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.quantity} x {self.product.name}"


class Order(models.Model):
    """Modelo para órdenes/pedidos completados"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='orders'
    )
    order_number = models.CharField(max_length=20, unique=True, blank=True)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    shipping_address = models.ForeignKey(
        'Address',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )
    coupon = models.ForeignKey(
        'Coupon',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )
    payment_method = models.CharField(max_length=50, default='card')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pendiente'),
            ('processing', 'Procesando'),
            ('shipped', 'Enviado'),
            ('delivered', 'Entregado'),
            ('completed', 'Completada'),
            ('cancelled', 'Cancelada'),
        ],
        default='pending'
    )

    def save(self, *args, **kwargs):
        if not self.order_number:
            import random
            import string
            self.order_number = 'ORD-' + ''.join(random.choices(string.ascii_uppercase + string.digits, k=10))
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order {self.order_number} - {self.user.username} - S/ {self.total}"


class OrderItem(models.Model):
    """Items de una orden"""
    order = models.ForeignKey(
        Order,
        related_name='items',
        on_delete=models.CASCADE
    )
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE
    )
    quantity = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)  # Precio al momento de la compra

    def __str__(self):
        return f"{self.quantity} x {self.product.name} - Order {self.order.id}"


class Address(models.Model):
    """Direcciones de envío del usuario"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='addresses'
    )
    full_name = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    address_line1 = models.CharField(max_length=255)
    address_line2 = models.CharField(max_length=255, blank=True, null=True)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    postal_code = models.CharField(max_length=20)
    country = models.CharField(max_length=100, default='Perú')
    is_default = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Addresses"

    def __str__(self):
        return f"{self.full_name} - {self.city}, {self.state}"


class Coupon(models.Model):
    """Cupones de descuento"""
    code = models.CharField(max_length=50, unique=True)
    discount_type = models.CharField(
        max_length=10,
        choices=[
            ('percentage', 'Porcentaje'),
            ('fixed', 'Monto fijo'),
        ],
        default='percentage'
    )
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    min_purchase = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    max_discount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    valid_from = models.DateTimeField()
    valid_to = models.DateTimeField()
    is_active = models.BooleanField(default=True)
    usage_limit = models.IntegerField(null=True, blank=True)  # None = ilimitado
    used_count = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.code} - {self.discount_value}%"

    def is_valid(self, user=None, cart_total=0):
        """Verifica si el cupón es válido"""
        from django.utils import timezone
        from decimal import Decimal
        
        if not self.is_active:
            return False, "El cupón no está activo"
        
        if timezone.now() < self.valid_from:
            return False, "El cupón aún no es válido"
        
        if timezone.now() > self.valid_to:
            return False, "El cupón ha expirado"
        
        # Convertir cart_total a Decimal para comparar con min_purchase
        cart_total_decimal = Decimal(str(cart_total))
        if cart_total_decimal < self.min_purchase:
            return False, f"El monto mínimo de compra es S/ {self.min_purchase}"
        
        if self.usage_limit and self.used_count >= self.usage_limit:
            return False, "El cupón ha alcanzado su límite de uso"
        
        return True, "Cupón válido"

    def calculate_discount(self, total):
        """Calcula el descuento aplicado"""
        from decimal import Decimal
        
        # Convertir total a Decimal para operaciones consistentes
        total_decimal = Decimal(str(total))
        
        if self.discount_type == 'percentage':
            # Calcular descuento porcentual
            discount = total_decimal * (self.discount_value / Decimal('100'))
            # Aplicar descuento máximo si existe
            if self.max_discount:
                discount = min(discount, self.max_discount)
        else:
            # Descuento fijo
            discount = self.discount_value
        
        # IMPORTANTE: El descuento nunca puede exceder el total
        # Esto previene que el vendedor pierda dinero
        discount = min(discount, total_decimal)
        
        # Convertir a float para la respuesta JSON
        return float(discount)


class Review(models.Model):
    """Reseñas y calificaciones de productos"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='reviews'
    )
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='reviews'
    )
    rating = models.IntegerField(
        choices=[(i, i) for i in range(1, 6)],
        default=5
    )
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['product', 'user']  # Un usuario solo puede reseñar un producto una vez

    def __str__(self):
        return f"{self.user.username} - {self.product.name} - {self.rating}⭐"


class Wishlist(models.Model):
    """Lista de deseos/favoritos"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='wishlist'
    )
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='wishlist_items'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'product']  # Un producto solo puede estar una vez en la wishlist

    def __str__(self):
        return f"{self.user.username} - {self.product.name}"