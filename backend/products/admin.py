from django.contrib import admin
from django.utils.safestring import mark_safe
from django.contrib import messages
from django.shortcuts import render
from django.http import HttpResponseRedirect
from django.contrib.admin import helpers
from .models import (
    Product, Category, Cart, CartItem, Order, OrderItem,
    Address, Coupon, Review, Wishlist
)


# ============================================
# ACCIONES PERSONALIZADAS
# ============================================

def assign_category_to_products(modeladmin, request, queryset):
    """Asigna una categoría a múltiples productos seleccionados"""
    if 'apply' in request.POST:
        category_id = request.POST.get('category')
        if category_id:
            try:
                category = Category.objects.get(id=category_id)
                count = queryset.update(category=category)
                modeladmin.message_user(
                    request,
                    f'Se asignó la categoría "{category.name}" a {count} producto(s) exitosamente.',
                    messages.SUCCESS
                )
            except Category.DoesNotExist:
                modeladmin.message_user(
                    request,
                    'La categoría seleccionada no existe.',
                    messages.ERROR
                )
        return HttpResponseRedirect(request.get_full_path())
    
    categories = Category.objects.all().order_by('name')
    return render(
        request,
        'admin/assign_category.html',
        {
            'products': queryset,
            'categories': categories,
            'title': 'Asignar categoría a productos seleccionados',
            'opts': modeladmin.model._meta,
            'action_checkbox_name': helpers.ACTION_CHECKBOX_NAME,
        }
    )
assign_category_to_products.short_description = "📁 Asignar categoría a productos seleccionados"


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['id', 'name']
    search_fields = ['name']
    list_display_links = ['name']
    # La acción "Eliminar múltiples objetos" está disponible por defecto


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'category', 'price', 'stock', 'image_preview']
    list_filter = ['category', 'stock']
    search_fields = ['name', 'description']
    list_editable = ['price', 'stock']
    list_display_links = ['name']
    readonly_fields = ['id', 'image_preview']
    actions = [assign_category_to_products]
    
    fieldsets = (
        ('Información Básica', {
            'fields': ('name', 'description', 'category', 'price', 'stock')
        }),
        ('Imagen del Producto', {
            'fields': ('image', 'image_url', 'image_preview'),
            'description': 'Puedes subir una imagen desde tu computadora O proporcionar una URL externa. Si subes una imagen, se usará en lugar de la URL.'
        }),
    )
    
    def image_preview(self, obj):
        """Muestra una vista previa de la imagen en el admin"""
        if obj.image:
            return mark_safe(f'<img src="{obj.image.url}" style="max-width: 150px; max-height: 150px; object-fit: cover; border-radius: 8px;" />')
        elif obj.image_url:
            return mark_safe(f'<img src="{obj.image_url}" style="max-width: 150px; max-height: 150px; object-fit: cover; border-radius: 8px;" />')
        return "Sin imagen"
    image_preview.short_description = "Vista Previa"


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'created_at', 'updated_at', 'item_count']
    list_filter = ['created_at']
    search_fields = ['user__username', 'user__email']
    readonly_fields = ['created_at', 'updated_at']
    # La acción "Eliminar múltiples objetos" está disponible por defecto
    
    def item_count(self, obj):
        return obj.items.count()
    item_count.short_description = 'Items'


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ['id', 'cart', 'product', 'quantity']
    list_filter = ['cart__user']
    search_fields = ['product__name', 'cart__user__username']
    # La acción "Eliminar múltiples objetos" está disponible por defecto


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['product', 'quantity', 'price']


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['order_number', 'user', 'total', 'status', 'created_at', 'payment_method']
    list_filter = ['status', 'payment_method', 'created_at']
    search_fields = ['order_number', 'user__username', 'user__email']
    readonly_fields = ['order_number', 'created_at', 'updated_at']
    inlines = [OrderItemInline]
    date_hierarchy = 'created_at'
    # La acción "Eliminar múltiples objetos" está disponible por defecto
    
    fieldsets = (
        ('Información de la Orden', {
            'fields': ('order_number', 'user', 'status', 'payment_method')
        }),
        ('Totales', {
            'fields': ('subtotal', 'discount', 'total')
        }),
        ('Envío y Descuentos', {
            'fields': ('shipping_address', 'coupon')
        }),
        ('Fechas', {
            'fields': ('created_at', 'updated_at')
        }),
    )


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['id', 'order', 'product', 'quantity', 'price', 'subtotal']
    list_filter = ['order__status']
    search_fields = ['order__order_number', 'product__name']
    readonly_fields = ['order', 'product', 'quantity', 'price']
    # La acción "Eliminar múltiples objetos" está disponible por defecto
    
    def subtotal(self, obj):
        return obj.quantity * obj.price
    subtotal.short_description = 'Subtotal'


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'full_name', 'city', 'state', 'is_default', 'created_at']
    list_filter = ['is_default', 'city', 'state', 'created_at']
    search_fields = ['user__username', 'full_name', 'city', 'state']
    readonly_fields = ['created_at']
    # La acción "Eliminar múltiples objetos" está disponible por defecto


@admin.register(Coupon)
class CouponAdmin(admin.ModelAdmin):
    list_display = ['code', 'discount_type', 'discount_value', 'is_active', 'valid_from', 'valid_to', 'used_count', 'usage_limit']
    list_filter = ['is_active', 'discount_type', 'valid_from', 'valid_to']
    search_fields = ['code']
    list_editable = ['is_active']
    readonly_fields = ['used_count']
    # La acción "Eliminar múltiples objetos" está disponible por defecto
    
    fieldsets = (
        ('Información del Cupón', {
            'fields': ('code', 'is_active')
        }),
        ('Descuento', {
            'fields': ('discount_type', 'discount_value', 'min_purchase', 'max_discount')
        }),
        ('Validez', {
            'fields': ('valid_from', 'valid_to')
        }),
        ('Límites', {
            'fields': ('usage_limit', 'used_count')
        }),
    )


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['id', 'product', 'user', 'rating', 'created_at']
    list_filter = ['rating', 'created_at']
    search_fields = ['product__name', 'user__username', 'comment']
    readonly_fields = ['created_at', 'updated_at']
    date_hierarchy = 'created_at'
    # La acción "Eliminar múltiples objetos" está disponible por defecto


@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'product', 'created_at']
    list_filter = ['created_at']
    search_fields = ['user__username', 'product__name']
    readonly_fields = ['created_at']
    # La acción "Eliminar múltiples objetos" está disponible por defecto
