import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProduct, getProductReviews, createReview, addToCart as apiAddToCart } from "../api";
import "./ProductDetail.css";

export default function ProductDetail({ isLogged, addToCart, loadCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false); // Resetear error de imagen al cambiar de producto
    loadProduct();
    loadReviews();
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await fetchProduct(id);
      setProduct(data);
      // Resetear error de imagen al cargar nuevo producto
      setImageError(false);
    } catch (error) {
      console.error("Error cargando producto:", error);
      alert("Error al cargar el producto");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const data = await getProductReviews(id);
      setReviews(data);
    } catch (error) {
      console.error("Error cargando reseñas:", error);
    }
  };

  const handleAddToCart = async () => {
    if (!isLogged) {
      alert("Debes iniciar sesión para agregar productos al carrito.");
      navigate("/login");
      return;
    }

    try {
      // Agregar la cantidad seleccionada al carrito
      for (let i = 0; i < quantity; i++) {
        await apiAddToCart(product.id, 1);
      }
      
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
      
      // Recargar el carrito en el componente padre para actualizar el contador
      if (loadCart) {
        await loadCart();
      }
      
      // También disparar evento para actualizar el contador en otros componentes
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.error("Error agregando al carrito:", error);
      const errorMessage = error.error || error.message || "Error al agregar producto al carrito";
      alert(errorMessage);
    }
  };

  const handleBuyNow = () => {
    if (!isLogged) {
      alert("Debes iniciar sesión para comprar.");
      navigate("/login");
      return;
    }

    // Ir directamente al checkout con el producto
    navigate("/checkout", {
      state: {
        product: {
          ...product,
          quantity: quantity
        }
      }
    });
  };

  const handleSubmitReview = async () => {
    if (!isLogged) {
      alert("Debes iniciar sesión para dejar una reseña.");
      navigate("/login");
      return;
    }

    try {
      await createReview(product.id, reviewRating, reviewComment);
      setReviewComment("");
      setReviewRating(5);
      loadReviews();
      alert("Reseña publicada exitosamente");
    } catch (error) {
      alert(error.error || "Error al publicar reseña");
    }
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="loading">Cargando producto...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container">
        <p>Producto no encontrado</p>
        <button onClick={() => navigate("/")}>Volver al inicio</button>
      </div>
    );
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="product-detail-container">
      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Volver al Inicio
      </button>

      <div className="product-detail-content">
        <div className="product-detail-image">
          {product.image && !imageError ? (
            <img 
              src={product.image} 
              alt={product.name}
              onError={(e) => {
                // Prevenir que el error se propague y mostrar placeholder
                e.target.style.display = 'none';
                setImageError(true);
              }}
              onLoad={() => {
                setImageError(false);
              }}
            />
          ) : null}
          {(!product.image || imageError) && (
            <div className="no-image">
              <span>🖼️</span>
              <p>Imagen no disponible</p>
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          
          {product.category && (
            <p className="product-category">Categoría: {product.category.name}</p>
          )}

          <div className="product-rating">
            <span className="rating-stars">
              {"⭐".repeat(Math.round(averageRating))}
            </span>
            <span className="rating-value">
              {averageRating} ({reviews.length} {reviews.length === 1 ? "reseña" : "reseñas"})
            </span>
          </div>

          <p className="product-price">S/ {parseFloat(product.price).toFixed(2)}</p>

          <p className="product-stock">
            {product.stock > 0 ? (
              <span className="in-stock">✓ En stock ({product.stock} disponibles)</span>
            ) : (
              <span className="out-of-stock">✗ Sin stock</span>
            )}
          </p>

          <div className="product-description">
            <h3>Descripción</h3>
            <p>{product.description}</p>
          </div>

          {product.stock > 0 && (
            <div className="product-actions">
              <div className="quantity-selector">
                <label>Cantidad:</label>
                <div className="quantity-controls">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => {
                      const val = Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1));
                      setQuantity(val);
                    }}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button
                  className="btn-add-cart"
                  onClick={handleAddToCart}
                  disabled={addedToCart}
                >
                  {addedToCart ? "✓ Agregado" : "🛒 Agregar al Carrito"}
                </button>
                <button
                  className="btn-buy-now"
                  onClick={handleBuyNow}
                >
                  Comprar Ahora
                </button>
              </div>

              {addedToCart && (
                <p className="added-message">✓ Producto agregado al carrito</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Reseñas */}
      <div className="product-reviews-section">
        <h2>Reseñas ({reviews.length})</h2>

        {isLogged && (
          <div className="review-form">
            <h3>Deja tu reseña</h3>
            <div className="rating-input">
              <label>Calificación:</label>
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(parseInt(e.target.value))}
              >
                <option value={5}>5 ⭐⭐⭐⭐⭐</option>
                <option value={4}>4 ⭐⭐⭐⭐</option>
                <option value={3}>3 ⭐⭐⭐</option>
                <option value={2}>2 ⭐⭐</option>
                <option value={1}>1 ⭐</option>
              </select>
            </div>
            <textarea
              placeholder="Escribe tu reseña aquí..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              rows="4"
            />
            <button onClick={handleSubmitReview}>Publicar Reseña</button>
          </div>
        )}

        {reviews.length === 0 ? (
          <p className="no-reviews">Aún no hay reseñas para este producto.</p>
        ) : (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review.id} className="review-item">
                <div className="review-header">
                  <span className="review-user">{review.user || "Usuario"}</span>
                  <span className="review-rating">{"⭐".repeat(review.rating)}</span>
                  <span className="review-date">
                    {new Date(review.created_at).toLocaleDateString("es-PE")}
                  </span>
                </div>
                {review.comment && (
                  <p className="review-comment">{review.comment}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

