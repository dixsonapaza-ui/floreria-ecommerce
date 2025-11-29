import { useNavigate, useLocation } from "react-router-dom";
import "./Success.css";

export default function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="success-container">
      <h1>🌿 ¡Gracias por tu compra!</h1>
      <p>Tu pedido ha sido procesado correctamente.</p>

      {order && (
        <div className="order-info">
          <h2>Detalles de tu orden</h2>
          <p><strong>Número de orden:</strong> {order.order_number}</p>
          <p><strong>Total pagado:</strong> S/ {parseFloat(order.total).toFixed(2)}</p>
          <p><strong>Estado:</strong> {order.status}</p>
          <p><strong>Fecha:</strong> {new Date(order.created_at).toLocaleDateString()}</p>

          {order.items && order.items.length > 0 && (
            <div>
              <h3>Productos:</h3>
              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.product.name} - Cantidad: {item.quantity} - S/ {parseFloat(item.price).toFixed(2)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <p>Disfruta de tus plantas y vuelve cuando quieras 🌱💚</p>

      <div className="success-actions">
        <button className="success-btn" onClick={() => navigate("/orders")}>
          Ver mis órdenes
        </button>
        <button className="success-btn" onClick={() => navigate("/")}>
          Volver al Inicio
        </button>
      </div>
    </div>
  );
}
