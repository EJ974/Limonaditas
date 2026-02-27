import { useState } from "react";
import products from "./data/products";
import Products from "./components/Products";
import Header from "./components/Header";
import Inicio from "./components/Inicio";
import Footer from "./components/Footer";
import ProductosDestacados from "./components/ProductosDestacados";
import QuienesSomos from "./components/QuienesSomos";
import Sugerencias from "./components/Sugerencias";

export default function App() {

  // ===============================
  // 🔹 NAVEGACIÓN
  // ===============================
  const [section, setSection] = useState("inicio");

  // ===============================
  // 🔹 FILTROS CATÁLOGO
  // ===============================
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedSub, setSelectedSub] = useState("Todas");

  // ===============================
  // 🛒 CARRITO
  // ===============================
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ===============================
  // 📲 WHATSAPP
  // ===============================
  const handleWhatsApp = () => {
    if (cart.length === 0) return;

    const telefono = "5493794774418";

    let mensaje = `✨ *¡Hola Limonaditas!* 🍋✨\n\n`;
    mensaje += `Quiero realizar el siguiente pedido:\n\n`;

    cart.forEach((item) => {
      mensaje += `🛍️ *${item.name}*\n`;
      mensaje += `   Cantidad: ${item.quantity}\n`;
      mensaje += `   Subtotal: $${item.price * item.quantity}\n\n`;
    });

    mensaje += `──────────────────\n`;
    mensaje += `💰 *TOTAL: $${total}*\n`;
    mensaje += `──────────────────\n\n`;
    mensaje += `📦 ¿Me confirman disponibilidad?\n`;
    mensaje += `Muchas gracias 💖`;

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");

    setCart([]);
    closeCart();
  };

  // ===============================
  // 📂 FILTROS
  // ===============================
  const subCategories = {
    Papelería: ["Cuaderno", "Agenda", "Agenda Especial", "Anotador"],
    Impresiones: ["Papel común", "Vinilo", "Fotográfico", "Otros"],
    Sublimaciones: ["Remera", "Taza", "Plato", "Gorra"],
    Especiales: ["Pines", "DTF"],
  };

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "Todas" ||
      product.category === selectedCategory;

    const matchSub =
      selectedSub === "Todas" ||
      product.subCategory === selectedSub;

    return matchCategory && matchSub;
  });

  return (
    <>
      <Header
        cartCount={cart.length}
        openCart={openCart}
        setSection={setSection}
      />

      {/* ===============================
          🔥 SECCIONES
      =============================== */}

      {section === "inicio" && (
        <>
          <Inicio />
        </>
      )}

      {section === "catalogo" && (
        <>
          <div className="main-filters">
            {["Todas", "Papelería", "Impresiones", "Sublimaciones", "Especiales"].map(
              (cat) => (
                <button
                  key={cat}
                  className={selectedCategory === cat ? "active-filter" : ""}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedSub("Todas");
                  }}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {selectedCategory !== "Todas" && (
            <div className="sub-filters">
              <button onClick={() => setSelectedSub("Todas")}>
                Ver todos
              </button>

              {subCategories[selectedCategory]?.map((sub) => (
                <button key={sub} onClick={() => setSelectedSub(sub)}>
                  {sub}
                </button>
              ))}
            </div>
          )}

          <Products products={filteredProducts} addToCart={addToCart} />
        </>
      )}

      {section === "quienes" && <QuienesSomos />}

      {section === "sugerencias" && <Sugerencias />}

      {/* ===============================
          🛒 CARRITO
      =============================== */}

      <div
        className={`overlay ${isCartOpen ? "active" : ""}`}
        onClick={closeCart}
      ></div>

      <div className={`cart-panel ${isCartOpen ? "open" : ""}`}>
        <h2>Tu Pedido</h2>

        {cart.length === 0 ? (
          <p>El carrito está vacío</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <p>{item.name}</p>
                <small>${item.price} c/u</small>
              </div>

              <div className="qty-controls">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <p>${item.price * item.quantity}</p>
            </div>
          ))
        )}

        <h3>Total: ${total}</h3>

        <button className="close-btn" onClick={closeCart}>
          Cerrar
        </button>

        {cart.length > 0 && (
          <button className="btn-comprar" onClick={handleWhatsApp}>
            Realizar compra
          </button>
        )}
      </div>
      <Footer />
    </>
  );
}