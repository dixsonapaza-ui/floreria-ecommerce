import "./Home.css";
import { useState, useEffect } from "react";
import { fetchCategories } from "../api";
import { useNavigate } from "react-router-dom";

export default function Home({
  products,
  search,
  setSearch,
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  addToCart,
  cartCount,
  isLogged,
  setIsLogged,
  loadCart,
}) {

  const [categories, setCategories] = useState([]);
  const [addedMsg, setAddedMsg] = useState(null);

  const navigate = useNavigate();

  // Cargar categorías
  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (err) {
      console.error("Error cargando categorías:", err);
    }
  };

  useEffect(() => {
    loadCategories();
    
    // Escuchar eventos de actualización del carrito
    const handleCartUpdate = () => {
      if (loadCart) {
        loadCart();
      }
    };
    
    window.addEventListener("cartUpdated", handleCartUpdate);
    
    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, [loadCart]);

  // Ir al carrito
  const goToCart = () => {
    navigate("/cart");
  };

  // Ir a detalles del producto
  const goToProductDetail = (productId) => {
    navigate(`/product/${productId}`);
  };

  // Scroll suave hacia los productos
  const scrollToProducts = () => {
    const productsSection = document.querySelector('.product-grid');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Mostrar mensaje de producto añadido
  const handleAdd = (product) => {
    if (!isLogged) {
      alert("Debes iniciar sesión para agregar al carrito.");
      navigate("/login");
      return;
    }

    addToCart(product);
    setAddedMsg(product.id);
    setTimeout(() => setAddedMsg(null), 1500);
  };

  // Cerrar sesión
  const handleLogout = async () => {
    try {
      // Importar la función de logout
      const { apiLogout } = await import("../api");
      await apiLogout();
      setIsLogged(false);
      // Limpiar carrito local
      if (loadCart) {
        // El carrito se limpiará automáticamente al recargar
      }
      navigate("/");
      alert("Sesión cerrada exitosamente");
    } catch (error) {
      // Aunque falle, eliminar tokens y cerrar sesión localmente
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      setIsLogged(false);
      navigate("/");
    }
  };

  return (
    <div className="home-container" style={{ paddingTop: '20px' }}>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Florería Eleganz</div>

        <ul className="nav-links">
          <li onClick={() => navigate("/")}>Inicio</li>
          <li onClick={() => navigate("/support")}>Soporte</li>

          {!isLogged ? (
            <>
              <li onClick={() => navigate("/login")}>Login</li>
              <li onClick={() => navigate("/register")}>Registro</li>
            </>
          ) : (
            <>
              <li
                onClick={handleLogout}
                className="logout-link"
              >
                Cerrar sesión
              </li>
              <li className="orders-link" onClick={() => navigate("/orders")}>
                📦 Mis Órdenes
              </li>
              <li className="profile-link" onClick={() => navigate("/profile")} title="Mi Perfil">
                👤 Perfil
              </li>
            </>
          )}

          <li className="cart" onClick={goToCart}>
            🛒 ({cartCount})
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <header className="hero">
        <h1>Especialistas en Plantas</h1>
        <p>Floristería online — Elegancia natural para tu hogar.</p>
        <button className="hero-btn" onClick={scrollToProducts}>
          Comprar Online
        </button>
      </header>

      {/* FILTROS */}
      <div className="filters">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Todas las categorías</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min S/."
          value={minPrice}
          onChange={(e) => {
            const value = e.target.value;
            // Permitir solo números positivos y decimales
            if (value === "" || (!isNaN(value) && parseFloat(value) >= 0)) {
              setMinPrice(value);
            }
          }}
          min="0"
          step="0.01"
          className="price-filter-input"
        />

        <input
          type="number"
          placeholder="Max S/."
          value={maxPrice}
          onChange={(e) => {
            const value = e.target.value;
            // Permitir solo números positivos y decimales
            if (value === "" || (!isNaN(value) && parseFloat(value) >= 0)) {
              setMaxPrice(value);
            }
          }}
          min="0"
          step="0.01"
          className="price-filter-input"
        />
        
        {/* Botón para limpiar filtros de precio */}
        {(minPrice || maxPrice) && (
          <button
            className="clear-price-filter-btn"
            onClick={() => {
              setMinPrice("");
              setMaxPrice("");
            }}
            title="Limpiar filtros de precio"
          >
            ✕ Limpiar
          </button>
        )}
      </div>

      {/* PRODUCTOS */}
      <div className="product-grid">
        {products.length === 0 ? (
          <p>No hay productos disponibles.</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <div 
                className="product-card-image"
                onClick={() => goToProductDetail(product.id)}
                style={{ cursor: "pointer" }}
              >
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                  />
                )}
              </div>

              <h3 
                onClick={() => goToProductDetail(product.id)}
                style={{ cursor: "pointer" }}
                className="product-title-link"
              >
                {product.name}
              </h3>
              <p>Categoría: {product.category?.name || "Sin categoría"}</p>
              <p className="price">Precio: S/ {product.price}</p>
              <p>Stock: {product.stock}</p>

              <div className="btn-group">

                <button
                  onClick={() => handleAdd(product)}
                  className="btn-cart"
                >
                  Añadir al carrito
                </button>

                <button
                  onClick={() => goToProductDetail(product.id)}
                  className="btn-buy"
                >
                  Ver Detalles
                </button>
              </div>

              {addedMsg === product.id && (
                <p className="added-msg">✔ Producto agregado</p>
              )}

            </div>
          ))
        )}
      </div>

    </div>
  );
}
