import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav style={styles.nav}>
      <button style={styles.btn}>Inicio</button>
      <button style={styles.btn}>Login</button>

      <div style={styles.cart}>
        🛒 Carrito ({cartCount})
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    gap: "20px",
    padding: "10px",
    background: "#eee",
    alignItems: "center",
  },
  btn: {
    padding: "8px 12px",
    cursor: "pointer",
  },
  cart: {
    marginLeft: "auto",
    fontWeight: "bold",
  },
};

export default Navbar;
