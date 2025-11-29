import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  fetchProducts,
  getCart,
  addToCart as apiAddToCart,
  updateCartItem,
  removeCartItem,
  apiGetProfile,
} from "./api";

import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import Orders from "./pages/Orders";
import ProductDetail from "./pages/ProductDetail";
import Support from "./pages/Support";
import Profile from "./pages/Profile";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Layout from "./Layout";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // ⭐ FILTROS
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [cart, setCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  // ⭐ ESTADO DE LOGIN
  const [isLogged, setIsLogged] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Cargar productos desde Django
  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error cargando productos:", error);
    }
  };

  // Validar token y cargar perfil
  const validateAuth = async () => {
    const token = localStorage.getItem("access");
    if (!token) {
      setIsLogged(false);
      setAuthLoading(false);
      return;
    }

    try {
      await apiGetProfile();
      setIsLogged(true);
      // Si está autenticado, cargar el carrito
      await loadCart();
    } catch (error) {
      // Token inválido o expirado
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      setIsLogged(false);
    } finally {
      setAuthLoading(false);
    }
  };

  // Cargar carrito desde el backend
  const loadCart = async () => {
    if (!isLogged) return;

    setCartLoading(true);
    try {
      const cartData = await getCart();
      // Convertir items del backend al formato esperado por el frontend
      const cartItems = cartData.items?.map((item) => ({
        id: item.product.id,
        itemId: item.id, // ID del CartItem para actualizar/eliminar
        name: item.product.name,
        price: parseFloat(item.product.price),
        image: item.product.image,
        quantity: item.quantity,
        product: item.product, // Mantener toda la info del producto
      })) || [];
      setCart(cartItems);
    } catch (error) {
      console.error("Error cargando carrito:", error);
      setCart([]);
    } finally {
      setCartLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    validateAuth();
  }, []);

  // Recargar carrito cuando cambie el estado de login
  useEffect(() => {
    if (isLogged) {
      loadCart();
    } else {
      setCart([]);
    }
  }, [isLogged]);

  // Agregar al carrito (sincronizado con backend)
  const addToCart = async (product) => {
    if (!isLogged) {
      alert("Debes iniciar sesión para agregar productos al carrito.");
      return;
    }

    try {
      await apiAddToCart(product.id, 1);
      // Recargar el carrito desde el backend
      await loadCart();
      return true;
    } catch (error) {
      console.error("Error agregando al carrito:", error);
      alert(error.message || "Error al agregar producto al carrito");
      return false;
    }
  };

  // Actualizar cantidad (sincronizado con backend)
  const updateQuantity = async (itemId, qty) => {
    if (!isLogged) return;

    if (qty <= 0) {
      await removeItem(itemId);
      return;
    }

    try {
      await updateCartItem(itemId, qty);
      await loadCart();
    } catch (error) {
      console.error("Error actualizando cantidad:", error);
      alert(error.message || "Error al actualizar cantidad");
    }
  };

  // Eliminar del carrito (sincronizado con backend)
  const removeItem = async (itemId) => {
    if (!isLogged) return;

    try {
      await removeCartItem(itemId);
      await loadCart();
    } catch (error) {
      console.error("Error eliminando item:", error);
      alert(error.message || "Error al eliminar producto");
    }
  };

  // ⭐ FILTRO COMPLETO
  const filteredProducts = products.filter((p) => {
    // Filtro por nombre
    const matchName = p.name.toLowerCase().includes(search.toLowerCase());
    
    // Filtro por categoría
    const matchCategory = category ? p.category?.id == category : true;

    // Filtro por precio - Optimizado
    let matchPrice = true;
    
    // Convertir precio del producto a número (maneja strings y números)
    const productPrice = parseFloat(p.price);
    
    // Validar que el precio sea un número válido
    if (isNaN(productPrice)) {
      matchPrice = false;
    } else {
      // Si hay precio mínimo, validar
      if (minPrice && minPrice.trim() !== "") {
        const min = parseFloat(minPrice);
        if (!isNaN(min) && min >= 0) {
          if (productPrice < min) {
            matchPrice = false;
          }
        }
      }
      
      // Si hay precio máximo, validar
      if (maxPrice && maxPrice.trim() !== "") {
        const max = parseFloat(maxPrice);
        if (!isNaN(max) && max >= 0) {
          if (productPrice > max) {
            matchPrice = false;
          }
        }
      }
    }

    return matchName && matchCategory && matchPrice;
  });

  // Componente para proteger rutas
  const ProtectedRoute = ({ children }) => {
    if (authLoading) {
      return <div>Cargando...</div>;
    }
    return isLogged ? children : <Navigate to="/login" />;
  };

  // Calcular cantidad total de items en el carrito
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <Layout>
        <WhatsAppButton />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={filteredProducts}
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                addToCart={addToCart}
                cartCount={cartCount}
                isLogged={isLogged}
                setIsLogged={setIsLogged}
                loadCart={loadCart}
              />
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/success"
            element={
              <ProtectedRoute>
                <Success />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/product/:id"
            element={
              <ProductDetail
                isLogged={isLogged}
                addToCart={addToCart}
                loadCart={loadCart}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart
                  cart={cart}
                  updateQuantity={updateQuantity}
                  removeItem={removeItem}
                  isLogged={isLogged}
                  loading={cartLoading}
                />
              </ProtectedRoute>
            }
          />

          {/* RUTA DE SOPORTE */}
          <Route path="/support" element={<Support />} />

          {/* RUTAS DE AUTENTICACIÓN */}
          <Route
            path="/login"
            element={
              isLogged ? (
                <Navigate to="/" />
              ) : (
                <Login setIsLogged={setIsLogged} />
              )
            }
          />
          <Route
            path="/register"
            element={
              isLogged ? <Navigate to="/" /> : <Register />
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
