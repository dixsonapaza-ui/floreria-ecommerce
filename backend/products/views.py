from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework import generics

from .models import (
    Product, Cart, CartItem, Category, Order, OrderItem,
    Address, Coupon, Review, Wishlist
)
from .serializers import (
    ProductSerializer,
    CartSerializer,
    CartItemSerializer,
    CategorySerializer,
    OrderSerializer,
    OrderItemSerializer,
    AddressSerializer,
    CouponSerializer,
    ReviewSerializer,
    ReviewCreateSerializer,
    WishlistSerializer
)

# -----------------------------------------------
# CATEGORIES
# -----------------------------------------------
class CategoryListView(APIView):
    permission_classes = [AllowAny]  # Cualquiera puede ver categorías
    
    def get(self, request):
        categories = Category.objects.all()
        return Response(CategorySerializer(categories, many=True).data)

    def post(self, request):
        # Verificar si es admin
        if not request.user.is_staff:
            return Response({"error": "No tienes permisos para crear categorías"}, status=403)
        serializer = CategorySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


# -----------------------------------------------
# PRODUCTS
# -----------------------------------------------
class ProductListCreateView(APIView):
    permission_classes = [AllowAny]  # Cualquiera puede ver productos
    
    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True, context={'request': request})
        return Response(serializer.data)

    def post(self, request):
        # Verificar si es admin
        if not request.user.is_staff:
            return Response({"error": "No tienes permisos para crear productos"}, status=403)
        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class ProductDetailView(APIView):
    permission_classes = [AllowAny]  # Cualquiera puede ver detalles
    
    def get(self, request, id):
        try:
            product = Product.objects.get(id=id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)

        serializer = ProductSerializer(product, context={'request': request})
        return Response(serializer.data)

    def put(self, request, id):
        # Verificar si es admin
        if not request.user.is_staff:
            return Response({"error": "No tienes permisos para actualizar productos"}, status=403)
        try:
            product = Product.objects.get(id=id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)

        serializer = ProductSerializer(product, data=request.data, partial=True, context={'request': request})

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    def delete(self, request, id):
        # Verificar si es admin
        if not request.user.is_staff:
            return Response({"error": "No tienes permisos para eliminar productos"}, status=403)
        try:
            product = Product.objects.get(id=id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)

        product.delete()
        return Response({"message": "Producto eliminado"}, status=200)


class PurchaseProductView(APIView):
    permission_classes = [IsAuthenticated]  # Requiere autenticación para comprar
    
    def post(self, request, id):
        try:
            product = Product.objects.get(id=id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)

        quantity = int(request.data.get("quantity", 1))
        
        if product.stock < quantity:
            return Response({"error": "No hay stock suficiente"}, status=400)

        product.stock -= quantity
        product.save()

        return Response({
            "message": "Compra realizada",
            "quantity": quantity,
            "remaining_stock": product.stock
        }, status=200)


# -----------------------------------------------
# CART
# -----------------------------------------------
class CartView(APIView):
    permission_classes = [IsAuthenticated]  # Requiere autenticación
    
    def get(self, request):
        """Obtiene el carrito del usuario actual"""
        cart = Cart.get_or_create_cart(request.user)
        return Response(CartSerializer(cart).data)
    
    def post(self, request):
        """Crea o obtiene el carrito del usuario actual"""
        cart = Cart.get_or_create_cart(request.user)
        return Response({
            "message": "Carrito obtenido/creado",
            "cart_id": cart.id,
            "cart": CartSerializer(cart).data
        }, status=200)


class AddToCartView(APIView):
    permission_classes = [IsAuthenticated]  # Requiere autenticación
    
    def post(self, request):
        """Agrega un producto al carrito del usuario actual"""
        product_id = request.data.get("product_id")
        quantity = int(request.data.get("quantity", 1))

        if not product_id:
            return Response({"error": "product_id es requerido"}, status=400)

        try:
            cart = Cart.get_or_create_cart(request.user)
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)
        except Exception as e:
            return Response({"error": str(e)}, status=400)

        # Validar stock
        if product.stock < quantity:
            return Response({"error": "Stock insuficiente"}, status=400)

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            defaults={"quantity": quantity}
        )

        if not created:
            new_quantity = item.quantity + quantity
            if product.stock < new_quantity:
                return Response({"error": "Stock insuficiente para la cantidad solicitada"}, status=400)
            item.quantity = new_quantity

        item.save()

        return Response({
            "message": "Producto agregado al carrito",
            "item": CartItemSerializer(item).data,
            "cart": CartSerializer(cart).data
        }, status=200)


class UpdateCartItemView(APIView):
    permission_classes = [IsAuthenticated]  # Requiere autenticación
    
    def put(self, request, item_id):
        """Actualiza la cantidad de un item en el carrito del usuario"""
        quantity = int(request.data.get("quantity", 1))

        try:
            item = CartItem.objects.get(id=item_id, cart__user=request.user)
        except CartItem.DoesNotExist:
            return Response({"error": "Item no encontrado o no pertenece a tu carrito"}, status=404)

        if quantity <= 0:
            item.delete()
            return Response({"message": "Item eliminado"}, status=200)

        # Validar stock
        if item.product.stock < quantity:
            return Response({"error": "Stock insuficiente"}, status=400)

        item.quantity = quantity
        item.save()

        return Response({
            "message": "Cantidad actualizada",
            "item": CartItemSerializer(item).data
        }, status=200)


class RemoveCartItemView(APIView):
    permission_classes = [IsAuthenticated]  # Requiere autenticación
    
    def delete(self, request, item_id):
        """Elimina un item del carrito del usuario"""
        try:
            item = CartItem.objects.get(id=item_id, cart__user=request.user)
        except CartItem.DoesNotExist:
            return Response({"error": "Item no encontrado o no pertenece a tu carrito"}, status=404)

        item.delete()
        return Response({"message": "Item eliminado"}, status=200)


class ClearCartView(APIView):
    permission_classes = [IsAuthenticated]  # Requiere autenticación
    
    def delete(self, request):
        """Limpia todos los items del carrito del usuario"""
        try:
            cart = Cart.objects.get(user=request.user)
        except Cart.DoesNotExist:
            return Response({"error": "Carrito no encontrado"}, status=404)

        cart.items.all().delete()
        return Response({"message": "Carrito vacío"}, status=200)


# -----------------------------------------------
# ORDERS
# -----------------------------------------------
class CreateOrderView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        """Crea una orden desde el carrito del usuario"""
        try:
            cart = Cart.objects.get(user=request.user)
        except Cart.DoesNotExist:
            return Response({"error": "Carrito no encontrado"}, status=404)

        if not cart.items.exists():
            return Response({"error": "El carrito está vacío"}, status=400)

        # Calcular subtotal
        from decimal import Decimal
        subtotal = sum(item.product.price * item.quantity for item in cart.items.all())
        # Asegurar que subtotal sea Decimal
        if not isinstance(subtotal, Decimal):
            subtotal = Decimal(str(subtotal))
        
        # Aplicar cupón si existe
        discount = 0
        coupon = None
        coupon_code = request.data.get("coupon_code", "").strip()
        if coupon_code:
            # Buscar cupón (case-insensitive)
            try:
                coupon = Coupon.objects.get(code__iexact=coupon_code)
                is_valid, message = coupon.is_valid(user=request.user, cart_total=subtotal)
                if is_valid:
                    discount = coupon.calculate_discount(float(subtotal))
                    # Convertir a Decimal y asegurar que el descuento no exceda el subtotal
                    discount = Decimal(str(discount))
                    discount = min(discount, subtotal)
                    coupon.used_count += 1
                    coupon.save()
                else:
                    return Response({"error": message}, status=400)
            except Coupon.DoesNotExist:
                return Response({"error": f"Cupón '{coupon_code}' no encontrado"}, status=404)
            except Coupon.MultipleObjectsReturned:
                # Si hay múltiples cupones (no debería pasar), tomar el primero
                coupon = Coupon.objects.filter(code__iexact=coupon_code).first()
                is_valid, message = coupon.is_valid(user=request.user, cart_total=subtotal)
                if is_valid:
                    discount = coupon.calculate_discount(float(subtotal))
                    # Convertir a Decimal y asegurar que el descuento no exceda el subtotal
                    discount = Decimal(str(discount))
                    discount = min(discount, subtotal)
                    coupon.used_count += 1
                    coupon.save()
                else:
                    return Response({"error": message}, status=400)

        # Calcular total asegurando que nunca sea negativo
        total = max(0, subtotal - discount)

        # Obtener dirección de envío
        address_id = request.data.get("shipping_address_id")
        shipping_address = None
        if address_id:
            try:
                shipping_address = Address.objects.get(id=address_id, user=request.user)
            except Address.DoesNotExist:
                return Response({"error": "Dirección no encontrada"}, status=404)
        else:
            return Response({"error": "Se requiere una dirección de envío"}, status=400)

        # Crear orden
        try:
            order = Order.objects.create(
                user=request.user,
                subtotal=subtotal,
                discount=discount,
                total=total,
                shipping_address=shipping_address,
                coupon=coupon,
                payment_method=request.data.get("payment_method", "card"),
                status="pending"
            )
        except Exception as e:
            return Response({"error": f"Error al crear la orden: {str(e)}"}, status=500)

        # Crear items de la orden
        for cart_item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                quantity=cart_item.quantity,
                price=cart_item.product.price
            )
            # Reducir stock
            cart_item.product.stock -= cart_item.quantity
            cart_item.product.save()

        # Limpiar carrito
        cart.items.all().delete()

        return Response({
            "message": "Orden creada exitosamente",
            "order": OrderSerializer(order).data
        }, status=201)


class OrderListView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        """Lista todas las órdenes del usuario"""
        orders = Order.objects.filter(user=request.user).order_by('-created_at')
        return Response(OrderSerializer(orders, many=True).data)


class OrderDetailView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request, order_id):
        """Obtiene el detalle de una orden"""
        try:
            order = Order.objects.get(id=order_id, user=request.user)
        except Order.DoesNotExist:
            return Response({"error": "Orden no encontrada"}, status=404)
        
        return Response(OrderSerializer(order).data)


# -----------------------------------------------
# ADDRESSES
# -----------------------------------------------
class AddressListView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        """Lista todas las direcciones del usuario"""
        addresses = Address.objects.filter(user=request.user).order_by('-is_default', '-created_at')
        return Response(AddressSerializer(addresses, many=True).data)
    
    def post(self, request):
        """Crea una nueva dirección"""
        serializer = AddressSerializer(data=request.data)
        if serializer.is_valid():
            # Si se marca como default, quitar default de otras direcciones
            if serializer.validated_data.get('is_default'):
                Address.objects.filter(user=request.user, is_default=True).update(is_default=False)
            
            serializer.save(user=request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class AddressDetailView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request, address_id):
        """Obtiene una dirección específica"""
        try:
            address = Address.objects.get(id=address_id, user=request.user)
        except Address.DoesNotExist:
            return Response({"error": "Dirección no encontrada"}, status=404)
        return Response(AddressSerializer(address).data)
    
    def put(self, request, address_id):
        """Actualiza una dirección"""
        try:
            address = Address.objects.get(id=address_id, user=request.user)
        except Address.DoesNotExist:
            return Response({"error": "Dirección no encontrada"}, status=404)
        
        serializer = AddressSerializer(address, data=request.data, partial=True)
        if serializer.is_valid():
            # Si se marca como default, quitar default de otras direcciones
            if serializer.validated_data.get('is_default'):
                Address.objects.filter(user=request.user, is_default=True).exclude(id=address_id).update(is_default=False)
            
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    
    def delete(self, request, address_id):
        """Elimina una dirección"""
        try:
            address = Address.objects.get(id=address_id, user=request.user)
        except Address.DoesNotExist:
            return Response({"error": "Dirección no encontrada"}, status=404)
        
        address.delete()
        return Response({"message": "Dirección eliminada"}, status=200)


# -----------------------------------------------
# COUPONS
# -----------------------------------------------
class CouponValidateView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        """Valida un cupón y calcula el descuento"""
        code = request.data.get("code", "").strip().upper()
        cart_total = float(request.data.get("cart_total", 0))
        
        if not code:
            return Response({"error": "El código del cupón no puede estar vacío", "valid": False}, status=400)
        
        # Buscar cupón (case-insensitive)
        try:
            coupon = Coupon.objects.get(code__iexact=code)
        except Coupon.DoesNotExist:
            return Response({"error": f"Cupón '{code}' no encontrado", "valid": False}, status=404)
        except Coupon.MultipleObjectsReturned:
            # Si hay múltiples cupones (no debería pasar), tomar el primero
            coupon = Coupon.objects.filter(code__iexact=code).first()
        
        is_valid, message = coupon.is_valid(user=request.user, cart_total=cart_total)
        
        if not is_valid:
            return Response({"error": message, "valid": False}, status=400)
        
        discount = coupon.calculate_discount(cart_total)
        
        # Asegurar que el descuento no exceda el total (doble validación)
        discount = min(discount, cart_total)
        total_after_discount = max(0, cart_total - discount)
        
        return Response({
            "valid": True,
            "coupon": CouponSerializer(coupon).data,
            "discount": discount,  # Ya es float desde calculate_discount
            "total_after_discount": total_after_discount,
            "discount_reason": f"{'Porcentaje' if coupon.discount_type == 'percentage' else 'Fijo'}: {coupon.discount_value}{'%' if coupon.discount_type == 'percentage' else ' S/'}"
        })


class CouponListView(APIView):
    permission_classes = [AllowAny]  # Cualquiera puede ver cupones activos
    
    def get(self, request):
        """Lista cupones activos"""
        from django.utils import timezone
        coupons = Coupon.objects.filter(
            is_active=True,
            valid_from__lte=timezone.now(),
            valid_to__gte=timezone.now()
        )
        return Response(CouponSerializer(coupons, many=True).data)


# -----------------------------------------------
# REVIEWS
# -----------------------------------------------
class ReviewListView(APIView):
    permission_classes = [AllowAny]
    
    def get(self, request, product_id):
        """Lista reseñas de un producto"""
        reviews = Review.objects.filter(product_id=product_id).order_by('-created_at')
        return Response(ReviewSerializer(reviews, many=True).data)


class ReviewCreateView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, product_id):
        """Crea una reseña para un producto"""
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)
        
        # Verificar si ya existe una reseña
        review, created = Review.objects.get_or_create(
            product=product,
            user=request.user,
            defaults={
                'rating': request.data.get('rating', 5),
                'comment': request.data.get('comment', '')
            }
        )
        
        if not created:
            # Actualizar reseña existente
            review.rating = request.data.get('rating', review.rating)
            review.comment = request.data.get('comment', review.comment)
            review.save()
        
        return Response(ReviewSerializer(review).data, status=201 if created else 200)


class ReviewDeleteView(APIView):
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, review_id):
        """Elimina una reseña"""
        try:
            review = Review.objects.get(id=review_id, user=request.user)
        except Review.DoesNotExist:
            return Response({"error": "Reseña no encontrada"}, status=404)
        
        review.delete()
        return Response({"message": "Reseña eliminada"}, status=200)


# -----------------------------------------------
# WISHLIST
# -----------------------------------------------
class WishlistListView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        """Lista los productos en la wishlist del usuario"""
        wishlist_items = Wishlist.objects.filter(user=request.user).order_by('-created_at')
        return Response(WishlistSerializer(wishlist_items, many=True).data)


class WishlistAddView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, product_id):
        """Agrega un producto a la wishlist"""
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Producto no encontrado"}, status=404)
        
        wishlist_item, created = Wishlist.objects.get_or_create(
            user=request.user,
            product=product
        )
        
        if created:
            return Response({
                "message": "Producto agregado a favoritos",
                "item": WishlistSerializer(wishlist_item).data
            }, status=201)
        else:
            return Response({
                "message": "El producto ya está en favoritos",
                "item": WishlistSerializer(wishlist_item).data
            }, status=200)


class WishlistRemoveView(APIView):
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, product_id):
        """Elimina un producto de la wishlist"""
        try:
            wishlist_item = Wishlist.objects.get(user=request.user, product_id=product_id)
        except Wishlist.DoesNotExist:
            return Response({"error": "Producto no está en favoritos"}, status=404)
        
        wishlist_item.delete()
        return Response({"message": "Producto eliminado de favoritos"}, status=200)
