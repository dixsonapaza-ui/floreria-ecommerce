import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders, getOrder } from "../api";
import "./Orders.css";

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.error("Error cargando órdenes:", err);
      setError("Error al cargar tus órdenes. Por favor, intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrder = async (orderId) => {
    try {
      const order = await getOrder(orderId);
      setSelectedOrder(order);
    } catch (err) {
      console.error("Error cargando orden:", err);
      alert("Error al cargar los detalles de la orden");
    }
  };

  const getStatusLabel = (status) => {
    const statusLabels = {
      pending: "Pendiente",
      processing: "Procesando",
      shipped: "Enviado",
      delivered: "Entregado",
      completed: "Completada",
      cancelled: "Cancelada",
    };
    return statusLabels[status] || status;
  };

  const getStatusClass = (status) => {
    const statusClasses = {
      pending: "status-pending",
      processing: "status-processing",
      shipped: "status-shipped",
      delivered: "status-delivered",
      completed: "status-completed",
      cancelled: "status-cancelled",
    };
    return statusClasses[status] || "";
  };

  if (loading) {
    return (
      <div className="orders-container">
        <div className="loading">Cargando tus órdenes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-container">
        <div className="error-message">{error}</div>
        <button className="retry-btn" onClick={loadOrders}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h1>📦 Mis Órdenes</h1>
        <button className="back-btn" onClick={() => navigate("/")}>
          ⬅ Volver al Inicio
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No tienes órdenes aún.</p>
          <button className="shop-btn" onClick={() => navigate("/")}>
            Ir a Comprar
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info-main">
                  <h3>Orden #{order.order_number}</h3>
                  <p className="order-date">
                    {new Date(order.created_at).toLocaleDateString("es-PE", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="order-info-side">
                  <span className={`status-badge ${getStatusClass(order.status)}`}>
                    {getStatusLabel(order.status)}
                  </span>
                  <p className="order-total">S/ {parseFloat(order.total).toFixed(2)}</p>
                </div>
              </div>

              {order.items && order.items.length > 0 && (
                <div className="order-items-preview">
                  <p className="items-count">
                    {order.items.length} {order.items.length === 1 ? "producto" : "productos"}
                  </p>
                  <div className="items-list">
                    {order.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="item-preview">
                        {item.product.image && (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="item-preview-img"
                          />
                        )}
                        <span className="item-preview-name">
                          {item.product.name} x{item.quantity}
                        </span>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <p className="more-items">+{order.items.length - 3} más</p>
                    )}
                  </div>
                </div>
              )}

              <div className="order-actions">
                <button
                  className="view-details-btn"
                  onClick={() => handleViewOrder(order.id)}
                >
                  Ver Detalles
                </button>
              </div>

              {selectedOrder && selectedOrder.id === order.id && (
                <div className="order-details">
                  <h4>Detalles de la Orden</h4>
                  
                  <div className="detail-section">
                    <h5>Información General</h5>
                    <p><strong>Número de orden:</strong> {order.order_number}</p>
                    <p><strong>Estado:</strong> <span className={getStatusClass(order.status)}>{getStatusLabel(order.status)}</span></p>
                    <p><strong>Fecha:</strong> {new Date(order.created_at).toLocaleString("es-PE")}</p>
                    <p><strong>Método de pago:</strong> {order.payment_method || "Tarjeta"}</p>
                  </div>

                  <div className="detail-section">
                    <h5>Resumen de Pago</h5>
                    <p><strong>Subtotal:</strong> S/ {parseFloat(order.subtotal).toFixed(2)}</p>
                    {order.discount > 0 && (
                      <p><strong>Descuento:</strong> -S/ {parseFloat(order.discount).toFixed(2)}</p>
                    )}
                    <p className="detail-total"><strong>Total:</strong> S/ {parseFloat(order.total).toFixed(2)}</p>
                  </div>

                  {order.shipping_address && (
                    <div className="detail-section">
                      <h5>Dirección de Envío</h5>
                      <p>{order.shipping_address.full_name}</p>
                      <p>{order.shipping_address.address_line1}</p>
                      {order.shipping_address.address_line2 && (
                        <p>{order.shipping_address.address_line2}</p>
                      )}
                      <p>
                        {order.shipping_address.city}, {order.shipping_address.state}{" "}
                        {order.shipping_address.postal_code}
                      </p>
                      <p>Tel: {order.shipping_address.phone}</p>
                    </div>
                  )}

                  {order.items && order.items.length > 0 && (
                    <div className="detail-section">
                      <h5>Productos</h5>
                      <div className="items-detail-list">
                        {order.items.map((item) => (
                          <div key={item.id} className="item-detail">
                            {item.product.image && (
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="item-detail-img"
                              />
                            )}
                            <div className="item-detail-info">
                              <h6>{item.product.name}</h6>
                              <p>Cantidad: {item.quantity}</p>
                              <p>Precio unitario: S/ {parseFloat(item.price).toFixed(2)}</p>
                              <p className="item-subtotal">
                                Subtotal: S/ {(parseFloat(item.price) * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    className="close-details-btn"
                    onClick={() => setSelectedOrder(null)}
                  >
                    Cerrar Detalles
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

