import React from "react";
import FloatingLeaves from "./components/FloatingLeaves";
import "./Layout.css";

export default function Layout({ children }) {
  return (
    <div className="app-layout">
      <FloatingLeaves />
      {children}
    </div>
  );
}
