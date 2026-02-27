import { useState } from "react";

export default function Header({ 
  openCart, 
  cartCount = 0,
  setSection 
}) {

  return (
    <header className="header">

      <img 
        src="/img/logo/logo.jpg" 
        alt="Logo" 
        className="logo"
        onClick={() => setSection("inicio")}
      />

      <nav className="nav-links">
        <button onClick={() => setSection("inicio")}>Inicio</button>
        <button onClick={() => setSection("catalogo")}>Catálogo</button>
        <button onClick={() => setSection("quienes")}>Quiénes Somos</button>
        <button onClick={() => setSection("sugerencias")}>Sugerencias</button>
      </nav>

      <button 
        className="cart-btn" 
        onClick={openCart}
      >
        🛒
        {cartCount > 0 && (
          <span className="cart-count">
            {cartCount}
          </span>
        )}
      </button>

    </header>
  );
}