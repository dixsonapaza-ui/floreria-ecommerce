import axiosClient from "./api/axiosClient";

// ===========================
// 🔐 AUTENTICACIÓN
// ===========================
export async function apiLogin(username, password) {
  try {
    const response = await axiosClient.post("/auth/login/", {
      username,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function apiRegister(username, email, password) {
  try {
    const response = await axiosClient.post("/auth/register/", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function apiRefreshToken(refreshToken) {
  try {
    const response = await axiosClient.post("/auth/refresh/", {
      refresh: refreshToken,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function apiLogout() {
  try {
    // Con JWT, el logout es principalmente del lado del cliente
    // Eliminamos los tokens del localStorage
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    return { message: "Sesión cerrada exitosamente" };
  } catch (error) {
    // Aunque falle, eliminamos los tokens localmente
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    throw error.response?.data || error;
  }
}

export async function apiGetProfile() {
  try {
    const response = await axiosClient.get("/auth/profile/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 🌿 PRODUCTOS
// ===========================
export async function fetchProducts() {
  try {
    const response = await axiosClient.get("/products/products/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function fetchProduct(id) {
  try {
    const response = await axiosClient.get(`/products/products/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function getProduct(id) {
  try {
    const response = await axiosClient.get(`/products/products/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function purchaseProduct(id, quantity = 1) {
  try {
    const response = await axiosClient.post(`/products/products/${id}/purchase/`, {
      quantity,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 🏷 CATEGORÍAS
// ===========================
export async function fetchCategories() {
  try {
    const response = await axiosClient.get("/products/categories/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 🛒 CARRITO
// ===========================
export async function getCart() {
  try {
    const response = await axiosClient.get("/products/cart/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function createOrGetCart() {
  try {
    const response = await axiosClient.post("/products/cart/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function addToCart(productId, quantity = 1) {
  try {
    const response = await axiosClient.post("/products/cart/add/", {
      product_id: productId,
      quantity,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function updateCartItem(itemId, quantity) {
  try {
    const response = await axiosClient.put(`/products/cart/item/${itemId}/`, {
      quantity,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function removeCartItem(itemId) {
  try {
    const response = await axiosClient.delete(`/products/cart/item/${itemId}/delete/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function clearCart() {
  try {
    const response = await axiosClient.delete("/products/cart/clear/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 👤 PERFIL DE USUARIO
// ===========================
export async function updateProfile(data) {
  try {
    const response = await axiosClient.put("/auth/profile/", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function changePassword(oldPassword, newPassword) {
  try {
    const response = await axiosClient.post("/auth/change-password/", {
      old_password: oldPassword,
      new_password: newPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 📦 ÓRDENES
// ===========================
export async function createOrder(data) {
  try {
    const response = await axiosClient.post("/products/orders/create/", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function getOrders() {
  try {
    const response = await axiosClient.get("/products/orders/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function getOrder(orderId) {
  try {
    const response = await axiosClient.get(`/products/orders/${orderId}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 📍 DIRECCIONES
// ===========================
export async function getAddresses() {
  try {
    const response = await axiosClient.get("/products/addresses/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function createAddress(data) {
  try {
    const response = await axiosClient.post("/products/addresses/", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function updateAddress(addressId, data) {
  try {
    const response = await axiosClient.put(`/products/addresses/${addressId}/`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function deleteAddress(addressId) {
  try {
    const response = await axiosClient.delete(`/products/addresses/${addressId}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// 🎫 CUPONES
// ===========================
export async function validateCoupon(code, cartTotal) {
  try {
    const response = await axiosClient.post("/products/coupons/validate/", {
      code: code.trim().toUpperCase(),
      cart_total: cartTotal,
    });
    return response.data;
  } catch (error) {
    // El backend puede devolver errores 400/404 con valid: False en el cuerpo
    // Necesitamos capturar esos casos y devolverlos como respuesta válida
    if (error.response && error.response.data) {
      const errorData = error.response.data;
      // Si el backend devuelve {error: "...", valid: false}, devolverlo como respuesta
      if (errorData.valid === false || errorData.error) {
        return errorData;
      }
      // Si no, lanzar el error normalmente
      throw errorData;
    }
    throw error;
  }
}

export async function getCoupons() {
  try {
    const response = await axiosClient.get("/products/coupons/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// ⭐ RESEÑAS
// ===========================
export async function getProductReviews(productId) {
  try {
    const response = await axiosClient.get(`/products/products/${productId}/reviews/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function createReview(productId, rating, comment) {
  try {
    const response = await axiosClient.post(`/products/products/${productId}/reviews/create/`, {
      rating,
      comment,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function deleteReview(reviewId) {
  try {
    const response = await axiosClient.delete(`/products/reviews/${reviewId}/delete/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

// ===========================
// ❤️ WISHLIST
// ===========================
export async function getWishlist() {
  try {
    const response = await axiosClient.get("/products/wishlist/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function addToWishlist(productId) {
  try {
    const response = await axiosClient.post(`/products/wishlist/add/${productId}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function removeFromWishlist(productId) {
  try {
    const response = await axiosClient.delete(`/products/wishlist/remove/${productId}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}
