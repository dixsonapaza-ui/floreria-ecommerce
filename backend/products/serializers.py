from rest_framework import serializers
from .models import (
    Cart, CartItem, Product, Category, Order, OrderItem,
    Address, Coupon, Review, Wishlist
)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.IntegerField(read_only=True)

    class Meta:
        model = Review
        fields = ["id", "user", "user_id", "rating", "comment", "created_at", "updated_at"]
        read_only_fields = ["user", "user_id", "created_at", "updated_at"]


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    average_rating = serializers.SerializerMethodField()
    review_count = serializers.SerializerMethodField()
    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = "__all__"
        extra_kwargs = {
            'image': {'required': False, 'allow_null': True},
            'image_url': {'required': False, 'allow_null': True}
        }

    def get_average_rating(self, obj):
        reviews = obj.reviews.all()
        if reviews:
            return round(sum(r.rating for r in reviews) / len(reviews), 1)
        return 0

    def get_review_count(self, obj):
        return obj.reviews.count()
    
    def get_image(self, obj):
        """Retorna la URL de la imagen (archivo subido o URL externa)"""
        import os
        request = self.context.get('request')
        image_url = obj.get_image_url()
        
        # Si es una URL relativa de media, construir URL completa
        if image_url and image_url.startswith('/media/'):
            if request:
                return request.build_absolute_uri(image_url)
            else:
                # Si no hay request, usar la URL base del backend desde variables de entorno
                backend_url = os.getenv('BACKEND_URL', 'https://floreria-backend-npad.onrender.com')
                # Asegurar que sea HTTPS
                if backend_url.startswith('http://'):
                    backend_url = backend_url.replace('http://', 'https://')
                elif not backend_url.startswith('http'):
                    backend_url = f'https://{backend_url}'
                return f"{backend_url}{image_url}"
        
        return image_url

    def create(self, validated_data):
        category_id = validated_data.pop('category_id', None)
        if category_id:
            from .models import Category
            try:
                validated_data['category'] = Category.objects.get(id=category_id)
            except Category.DoesNotExist:
                pass
        return super().create(validated_data)

    def update(self, instance, validated_data):
        category_id = validated_data.pop('category_id', None)
        if category_id is not None:
            from .models import Category
            try:
                instance.category = Category.objects.get(id=category_id)
            except Category.DoesNotExist:
                instance.category = None
        return super().update(instance, validated_data)


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = CartItem
        fields = ["id", "product", "quantity"]


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    total = serializers.SerializerMethodField()

    class Meta:
        model = Cart
        fields = ["id", "items", "total", "created_at", "updated_at"]

    def get_total(self, obj):
        return sum(item.product.price * item.quantity for item in obj.items.all())


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = [
            "id", "full_name", "phone", "address_line1", "address_line2",
            "city", "state", "postal_code", "country", "is_default", "created_at"
        ]
        read_only_fields = ["user", "created_at"]


class CouponSerializer(serializers.ModelSerializer):
    is_valid = serializers.SerializerMethodField()

    class Meta:
        model = Coupon
        fields = [
            "id", "code", "discount_type", "discount_value", "min_purchase",
            "max_discount", "valid_from", "valid_to", "is_active", "is_valid"
        ]
        read_only_fields = ["is_valid"]

    def get_is_valid(self, obj):
        is_valid, message = obj.is_valid()
        return is_valid


class OrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = OrderItem
        fields = ["id", "product", "quantity", "price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    shipping_address = AddressSerializer(read_only=True)
    shipping_address_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    coupon = CouponSerializer(read_only=True)
    coupon_code = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_number", "subtotal", "discount", "total",
            "shipping_address", "shipping_address_id", "coupon", "coupon_code",
            "payment_method", "status", "created_at", "updated_at", "items"
        ]
        read_only_fields = ["order_number", "created_at", "updated_at", "subtotal", "discount", "total"]


class ReviewCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ["product", "rating", "comment"]

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class WishlistSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = Wishlist
        fields = ["id", "product", "created_at"]
        read_only_fields = ["user", "created_at"]
