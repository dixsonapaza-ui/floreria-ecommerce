from django.urls import path
from .views import (
    ProductListCreateView,
    ProductDetailView,
    PurchaseProductView,
    CartView,
    AddToCartView,
    UpdateCartItemView,
    RemoveCartItemView,
    ClearCartView,
    CategoryListView,
    CreateOrderView,
    OrderListView,
    OrderDetailView,
    AddressListView,
    AddressDetailView,
    CouponValidateView,
    CouponListView,
    ReviewListView,
    ReviewCreateView,
    ReviewDeleteView,
    WishlistListView,
    WishlistAddView,
    WishlistRemoveView,
)

urlpatterns = [
    # CATEGORIES
    path('categories/', CategoryListView.as_view()),

    # PRODUCTS
    path('products/', ProductListCreateView.as_view()),
    path('products/<int:id>/', ProductDetailView.as_view()),
    path('products/<int:id>/purchase/', PurchaseProductView.as_view()),

    # CART (requiere autenticación)
    path('cart/', CartView.as_view()),                         # GET: obtener carrito, POST: crear/obtener
    path('cart/add/', AddToCartView.as_view()),                 # POST: agregar producto (product_id en body)
    path('cart/item/<int:item_id>/', UpdateCartItemView.as_view()),  # PUT: actualizar cantidad
    path('cart/item/<int:item_id>/delete/', RemoveCartItemView.as_view()),  # DELETE: eliminar item
    path('cart/clear/', ClearCartView.as_view()),             # DELETE: limpiar carrito

    # ORDERS (requiere autenticación)
    path('orders/', OrderListView.as_view()),                   # GET: listar órdenes
    path('orders/create/', CreateOrderView.as_view()),         # POST: crear orden
    path('orders/<int:order_id>/', OrderDetailView.as_view()), # GET: detalle de orden

    # ADDRESSES (requiere autenticación)
    path('addresses/', AddressListView.as_view()),              # GET: listar, POST: crear
    path('addresses/<int:address_id>/', AddressDetailView.as_view()),  # GET, PUT, DELETE

    # COUPONS
    path('coupons/', CouponListView.as_view()),                # GET: listar cupones activos
    path('coupons/validate/', CouponValidateView.as_view()),    # POST: validar cupón

    # REVIEWS
    path('products/<int:product_id>/reviews/', ReviewListView.as_view()),  # GET: listar reseñas
    path('products/<int:product_id>/reviews/create/', ReviewCreateView.as_view()),  # POST: crear reseña
    path('reviews/<int:review_id>/delete/', ReviewDeleteView.as_view()),  # DELETE: eliminar reseña

    # WISHLIST (requiere autenticación)
    path('wishlist/', WishlistListView.as_view()),             # GET: listar favoritos
    path('wishlist/add/<int:product_id>/', WishlistAddView.as_view()),  # POST: agregar a favoritos
    path('wishlist/remove/<int:product_id>/', WishlistRemoveView.as_view()),  # DELETE: eliminar de favoritos
]
