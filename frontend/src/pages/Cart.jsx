import "./Cart.css";
import { useNavigate } from "react-router-dom";

export default function Cart({ cart, updateQuantity, removeItem, loading }) {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/");
  };

  // Total del carrito
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="cart-container">
        <p>Cargando carrito...</p>
      </div>
    );
  }

  return (
    <div className="cart-container">

      {/* 🔙 BOTÓN PARA VOLVER AL INICIO */}
      <button className="back-btn" onClick={goHome}>
        ⬅ Volver al Inicio
      </button>

      <h2>🛒 Tu Carrito</h2>

      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div className="cart-items">

          {cart.map((item) => (
            <div className="cart-item" key={item.itemId || item.id}>
              <img
                src={item.image || "https://via.placeholder.com/80"}
                alt={item.name}
              />

              <div className="item-info">
                <h3>{item.name}</h3>
                <p>Precio: S/ {item.price}</p>

                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.itemId || item.id, item.quantity - 1)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => updateQuantity(item.itemId || item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.itemId || item.id)}
                >
                  Eliminar
                </button>
              </div>

              <div className="item-total">
                S/ {(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h3>Total: S/ {total.toFixed(2)}</h3>

            {/* 🔥 ENVIAR TODO EL CARRITO AL CHECKOUT */}
            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout", { state: { cart } })}
            >
              Proceder al pago
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

