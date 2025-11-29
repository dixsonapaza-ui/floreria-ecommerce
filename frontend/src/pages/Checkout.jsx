import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCart, createOrder, getAddresses, createAddress, validateCoupon, addToCart as apiAddToCart } from "../api";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState(null);
  const [directProduct, setDirectProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [couponInfo, setCouponInfo] = useState(null); // Información del cupón aplicado

  // Formulario de nueva dirección
  const [newAddress, setNewAddress] = useState({
    full_name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "Perú",
    is_default: false,
  });

  // Datos de tarjeta
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expDate: "",
    cvv: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const addressesData = await getAddresses();
      setAddresses(addressesData);

      // Seleccionar dirección por defecto
      const defaultAddress = addressesData.find((addr) => addr.is_default);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id);
      } else if (addressesData.length > 0) {
        setSelectedAddressId(addressesData[0].id);
      }

      // Si hay un producto directo, no cargar el carrito (se mostrará el producto directo)
      if (directProduct) {
        setLoading(false);
        return;
      }

      // Si no hay producto directo, cargar el carrito normal
      const cartData = await getCart();
      setCart(cartData);
    } catch (error) {
      console.error("Error cargando datos:", error);
      alert("Error al cargar datos del checkout");
      navigate("/cart");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("Ingresa un código de cupón");
      return;
    }

    // Limpiar errores previos
    setCouponError("");

    try {
      const subtotal = calculateSubtotal();
      const result = await validateCoupon(couponCode, subtotal);

      if (result.valid) {
        // Cupón válido
        const discount = parseFloat(result.discount || 0);
        // Asegurar que el descuento no exceda el subtotal
        const finalDiscount = Math.min(discount, subtotal);
        
        console.log("✅ Cupón válido! Descuento:", finalDiscount);
        setCouponDiscount(finalDiscount);
        setCouponApplied(true);
        setCouponError("");
        // Guardar información del cupón para mostrarla
        setCouponInfo({
          code: couponCode.toUpperCase(),
          discount_type: result.coupon?.discount_type || 'fixed',
          discount_value: result.coupon?.discount_value || 0,
          max_discount: result.coupon?.max_discount || null,
          applied_discount: finalDiscount
        });
      } else {
        setCouponError(result.error || "Cupón inválido");
        setCouponDiscount(0);
        setCouponApplied(false);
        setCouponInfo(null);
      }
    } catch (error) {
      console.error("Error validando cupón:", error);
      // El backend puede devolver errores 400/404 con valid: False en el cuerpo
      const errorData = error.response?.data || error;
      
      // Si el error tiene la estructura {error: "...", valid: false}, tratarlo como respuesta válida
      if (errorData.valid === false || errorData.error) {
        setCouponError(errorData.error || "Cupón inválido");
        setCouponDiscount(0);
        setCouponApplied(false);
        setCouponInfo(null);
      } else {
        // Error de red u otro error inesperado
        const errorMessage = errorData.error || errorData.message || "Error al validar cupón";
        setCouponError(errorMessage);
        setCouponDiscount(0);
        setCouponApplied(false);
        setCouponInfo(null);
      }
    }
  };

  const handleSaveAddress = async () => {
    try {
      const address = await createAddress(newAddress);
      setAddresses([...addresses, address]);
      setSelectedAddressId(address.id);
      setShowNewAddress(false);
      setNewAddress({
        full_name: "",
        phone: "",
        address_line1: "",
        address_line2: "",
        city: "",
        state: "",
        postal_code: "",
        country: "Perú",
        is_default: false,
      });
    } catch (error) {
      alert(error.error || "Error al guardar dirección");
    }
  };

  const calculateSubtotal = () => {
    // Si hay producto directo, calcular desde ahí
    if (directProduct) {
      return parseFloat(directProduct.price) * directProduct.quantity;
    }
    
    // Si no, calcular desde el carrito
    if (!cart || !cart.items) return 0;
    return cart.items.reduce(
      (sum, item) => sum + parseFloat(item.product.price) * item.quantity,
      0
    );
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    // Asegurar que el descuento no exceda el subtotal
    const finalDiscount = Math.min(couponDiscount, subtotal);
    const total = subtotal - finalDiscount;
    // El total nunca puede ser negativo
    return Math.max(0, total);
  };

  const validateForm = () => {
    // Validar que el descuento no exceda el subtotal
    const subtotal = calculateSubtotal();
    if (couponApplied && couponDiscount >= subtotal) {
      alert("No se puede realizar la compra: El descuento del cupón excede el subtotal. Por favor, quita el cupón o agrega más productos.");
      return false;
    }

    if (!selectedAddressId && !showNewAddress) {
      alert("Selecciona o crea una dirección de envío");
      return false;
    }

    if (showNewAddress) {
      if (!newAddress.full_name || !newAddress.phone || !newAddress.address_line1 || !newAddress.city || !newAddress.state || !newAddress.postal_code) {
        alert("Completa todos los campos de la dirección");
        return false;
      }
    }

    if (cardData.cardNumber.length < 12) {
      alert("Número de tarjeta inválido");
      return false;
    }
    if (cardData.cardName.trim().length < 3) {
      alert("Nombre inválido");
      return false;
    }
    if (!/^\d{2}\/\d{2}$/.test(cardData.expDate)) {
      alert("MM/YY inválido");
      return false;
    }
    if (cardData.cvv.length < 3 || cardData.cvv.length > 4) {
      alert("CVV inválido");
      return false;
    }

    return true;
  };

  // Verificar si el cupón es inválido (descuento >= subtotal)
  const isCouponInvalid = () => {
    const subtotal = calculateSubtotal();
    return couponApplied && couponDiscount >= subtotal;
  };

  const handlePay = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Si hay producto directo, agregarlo al carrito primero
      if (directProduct) {
        try {
          for (let i = 0; i < directProduct.quantity; i++) {
            await apiAddToCart(directProduct.id, 1);
          }
          // Recargar el carrito después de agregar
          const cartData = await getCart();
          setCart(cartData);
          setDirectProduct(null); // Limpiar producto directo
        } catch (error) {
          alert(error.error || "Error al agregar producto al carrito");
          setLoading(false);
          return;
        }
      }

      let addressId = selectedAddressId;

      // Si hay nueva dirección, guardarla primero
      if (showNewAddress) {
        const address = await createAddress(newAddress);
        addressId = address.id;
      }

      // Crear orden
      const orderData = {
        shipping_address_id: addressId,
        coupon_code: couponApplied ? couponCode.trim().toUpperCase() : "",
        payment_method: "card",
      };

      const order = await createOrder(orderData);

      navigate("/success", {
        state: {
          order: order.order,
          total: calculateTotal(),
        },
      });
    } catch (error) {
      console.error("Error completo:", error);
      console.error("Error response:", error.response);
      console.error("Error data:", error.response?.data);
      const errorMessage = error.error || error.response?.data?.error || error.message || "Error al procesar la compra";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="checkout-container">Cargando...</div>;
  }

  // Si no hay producto directo ni carrito con items, mostrar mensaje
  if (!directProduct && (!cart || !cart.items || cart.items.length === 0)) {
    return (
      <div className="checkout-container">
        <p>Tu carrito está vacío</p>
        <button onClick={() => navigate("/")}>Volver al inicio</button>
      </div>
    );
  }

  const subtotal = calculateSubtotal();
  const total = calculateTotal();

  return (
    <div className="checkout-container">
      <h2>💳 Finalizar Compra</h2>

      {/* PRODUCTOS */}
      <div className="checkout-section">
        <h3>Productos</h3>
        {directProduct ? (
          // Mostrar producto directo
          <div className="checkout-product">
            <img
              src={directProduct.image || "https://via.placeholder.com/120"}
              alt={directProduct.name}
            />
            <div className="info">
              <h3>{directProduct.name}</h3>
              <p>Precio unitario: S/ {directProduct.price}</p>
              <p>Cantidad: {directProduct.quantity}</p>
              <p>Subtotal: S/ {(parseFloat(directProduct.price) * directProduct.quantity).toFixed(2)}</p>
            </div>
          </div>
        ) : (
          // Mostrar items del carrito
          cart.items.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img
                src={item.product.image || "https://via.placeholder.com/120"}
                alt={item.product.name}
              />
              <div className="info">
                <h3>{item.product.name}</h3>
                <p>Precio unitario: S/ {item.product.price}</p>
                <p>Cantidad: {item.quantity}</p>
                <p>Subtotal: S/ {(parseFloat(item.product.price) * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* RESUMEN */}
      <div className="checkout-section">
        <h3>Resumen</h3>
        <p>Subtotal: S/ {subtotal.toFixed(2)}</p>
        {couponApplied && couponInfo && (
          <div className="coupon-applied-info">
            <p className="discount-text">
              Descuento (Cupón: {couponInfo.code}): -S/ {couponDiscount.toFixed(2)}
            </p>
            <p className="coupon-details">
              {couponInfo.discount_type === 'percentage' 
                ? `Descuento del ${couponInfo.discount_value}%`
                : `Descuento fijo de S/ ${couponInfo.discount_value}`
              }
              {couponInfo.max_discount && couponInfo.discount_type === 'percentage' && (
                <span> (Máximo: S/ {parseFloat(couponInfo.max_discount).toFixed(2)})</span>
              )}
            </p>
            {couponDiscount >= subtotal && (
              <p className="coupon-warning">
                ⚠️ El descuento no puede exceder el subtotal. Descuento aplicado: S/ {subtotal.toFixed(2)}
                <br />
                <strong>No se puede realizar la compra con este cupón. Quita el cupón o agrega más productos.</strong>
              </p>
            )}
          </div>
        )}
        <h3>Total: S/ {total.toFixed(2)}</h3>
      </div>

      {/* CUPÓN */}
      <div className="checkout-section">
        <h3>Cupón de descuento</h3>
        <div className="coupon-box">
          <input
            type="text"
            placeholder="Ingresa código de cupón"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            disabled={couponApplied}
          />
          {!couponApplied ? (
            <button onClick={handleApplyCoupon}>Aplicar</button>
          ) : (
            <button onClick={() => {
              setCouponApplied(false);
              setCouponDiscount(0);
              setCouponCode("");
              setCouponError("");
              setCouponInfo(null);
            }}>Quitar</button>
          )}
        </div>
        {couponError && <p className="error-text">{couponError}</p>}
        {couponApplied && couponDiscount > 0 && (
          <p className="success-text">
            ✓ Cupón aplicado: Descuento de S/ {couponDiscount.toFixed(2)}
          </p>
        )}
      </div>

      {/* DIRECCIONES */}
      <div className="checkout-section">
        <h3>Dirección de envío</h3>
        {addresses.length > 0 && !showNewAddress && (
          <div>
            {addresses.map((address) => (
              <div
                key={address.id}
                className={`address-item ${selectedAddressId === address.id ? 'selected' : ''}`}
                onClick={() => setSelectedAddressId(address.id)}
              >
                <p><strong>{address.full_name}</strong></p>
                <p>{address.address_line1}</p>
                {address.address_line2 && <p>{address.address_line2}</p>}
                <p>{address.city}, {address.state} {address.postal_code}</p>
                <p>Tel: {address.phone}</p>
                {address.is_default && <p className="default-address">⭐ Dirección por defecto</p>}
              </div>
            ))}
          </div>
        )}

        {!showNewAddress && (
          <button onClick={() => setShowNewAddress(true)}>
            + Agregar nueva dirección
          </button>
        )}

        {showNewAddress && (
          <div className="new-address-form">
            <h4>Nueva dirección</h4>
            <input
              type="text"
              placeholder="Nombre completo"
              value={newAddress.full_name}
              onChange={(e) => setNewAddress({ ...newAddress, full_name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Teléfono"
              value={newAddress.phone}
              onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
            />
            <input
              type="text"
              placeholder="Dirección línea 1"
              value={newAddress.address_line1}
              onChange={(e) => setNewAddress({ ...newAddress, address_line1: e.target.value })}
            />
            <input
              type="text"
              placeholder="Dirección línea 2 (opcional)"
              value={newAddress.address_line2}
              onChange={(e) => setNewAddress({ ...newAddress, address_line2: e.target.value })}
            />
            <input
              type="text"
              placeholder="Ciudad"
              value={newAddress.city}
              onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
            />
            <input
              type="text"
              placeholder="Estado/Provincia"
              value={newAddress.state}
              onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
            />
            <input
              type="text"
              placeholder="Código postal"
              value={newAddress.postal_code}
              onChange={(e) => setNewAddress({ ...newAddress, postal_code: e.target.value })}
            />
            <label>
              <input
                type="checkbox"
                checked={newAddress.is_default}
                onChange={(e) => setNewAddress({ ...newAddress, is_default: e.target.checked })}
              />
              Marcar como dirección por defecto
            </label>
            <div>
              <button onClick={handleSaveAddress}>Guardar dirección</button>
              <button onClick={() => setShowNewAddress(false)}>Cancelar</button>
            </div>
          </div>
        )}
      </div>

      {/* TARJETA */}
      <div className="checkout-section">
        <h3>Datos de tarjeta</h3>
        <input
          type="text"
          placeholder="Número de tarjeta"
          value={cardData.cardNumber}
          onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
        />
        <input
          type="text"
          placeholder="Nombre en la tarjeta"
          value={cardData.cardName}
          onChange={(e) => setCardData({ ...cardData, cardName: e.target.value })}
        />
        <input
          type="text"
          placeholder="MM/YY"
          value={cardData.expDate}
          onChange={(e) => setCardData({ ...cardData, expDate: e.target.value })}
        />
        <input
          type="text"
          placeholder="CVV"
          value={cardData.cvv}
          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
        />
      </div>

      {/* BOTONES */}
      <div className="checkout-actions">
        <button 
          className="pay-btn" 
          onClick={handlePay} 
          disabled={loading || isCouponInvalid()}
          title={isCouponInvalid() ? "No se puede pagar: El descuento del cupón excede el subtotal. Quita el cupón o agrega más productos." : ""}
        >
          {loading ? "Procesando..." : `Pagar S/ ${total.toFixed(2)}`}
        </button>
        {isCouponInvalid() && (
          <p className="payment-blocked-message">
            ⚠️ No se puede realizar el pago: El descuento del cupón excede el subtotal. Por favor, quita el cupón o agrega más productos al carrito.
          </p>
        )}
        <button className="back-btn" onClick={() => navigate("/cart")}>
          ⬅ Volver al carrito
        </button>
      </div>
    </div>
  );
}
