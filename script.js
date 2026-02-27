import cuaderno1 from "../assets/img/productos/cuaderno_1.jpg";
document.addEventListener("DOMContentLoaded", () => {

  /* ==============================
     HEADER ANIMADO
  ============================== */
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (header) {
      header.classList.toggle("shrink", window.scrollY > 50);
    }
  });

  /* ==============================
     MENU HAMBURGUESA
  ============================== */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
  }

  /* ==============================
     PRODUCTOS LIBRERÍA
  ============================== */
  const products = [
    { id: 1, name: "Cuaderno A4 Rayado", price: 2500, category: "cuadernos",image: cuaderno1},
    { id: 2, name: "Cuaderno Universitario", price: 3200, category: "cuadernos" },
    { id: 3, name: "Anotador Floral", price: 1800, category: "anotadores" },
    { id: 4, name: "Libreta Pocket", price: 1500, category: "libretas" },
    { id: 5, name: "Taza Motivacional", price: 4000, category: "tazas" }
  ];

  const container = document.getElementById("productsContainer");

  function renderProducts(filter = "all") {
    if (!container) return;

    container.innerHTML = "";

    const filtered =
      filter === "all"
        ? products
        : products.filter(p => p.category === filter);

    filtered.forEach(product => {
      container.innerHTML += `
        <div class="card">
          <img src="https://via.placeholder.com/300x300" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>$${product.price}</p>
          <button class="add-cart" data-id="${product.id}">
            Agregar
          </button>
        </div>
      `;
    });

    observeCards();
  }

  /* ==============================
     FILTRO POR CATEGORÍA
  ============================== */
  document.addEventListener("click", (e) => {
    if (e.target.dataset.category) {
      renderProducts(e.target.dataset.category);
    }
  });

  /* ==============================
     ANIMACIÓN PRODUCTOS
  ============================== */
  function observeCards() {
    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    cards.forEach(card => observer.observe(card));
  }

  renderProducts(); // render inicial

  /* ==============================
   CARRITO MEJORADO
============================== */

const cartSidebar = document.getElementById("cartSidebar");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartIcon = document.querySelector(".cart");
const cartCount = document.getElementById("cart-count");
const closeCartBtn = document.getElementById("closeCart");
const clearCartBtn = document.getElementById("clearCart");

let cart = [];

// Abrir carrito
if (cartIcon) {
  cartIcon.addEventListener("click", () => {
    cartSidebar.classList.add("active");
  });
}

// Cerrar carrito
if (closeCartBtn) {
  closeCartBtn.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
  });
}

// Vaciar carrito
if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    updateCart();
  });
}

// Agregar producto
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-cart")) {
    const id = parseInt(e.target.dataset.id);
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    updateCart();
  }

  // SUMAR
  if (e.target.classList.contains("increase")) {
    const id = parseInt(e.target.dataset.id);
    const item = cart.find(p => p.id === id);
    item.quantity++;
    updateCart();
  }

  // RESTAR
  if (e.target.classList.contains("decrease")) {
    const id = parseInt(e.target.dataset.id);
    const item = cart.find(p => p.id === id);

    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(p => p.id !== id);
    }

    updateCart();
  }

  // ELIMINAR
  if (e.target.classList.contains("remove-item")) {
    const id = parseInt(e.target.dataset.id);
    cart = cart.filter(p => p.id !== id);
    updateCart();
  }
});

function updateCart() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>$${item.price} c/u</p>
        </div>

        <div class="cart-controls">
          <button class="decrease" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button class="increase" data-id="${item.id}">+</button>
        </div>

        <div class="cart-subtotal">
          $${item.price * item.quantity}
        </div>

        <button class="remove-item" data-id="${item.id}">
          ✕
        </button>
      </div>
    `;
  });

  if (cartTotal) cartTotal.textContent = total;
  if (cartCount) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }
}

  /* ==============================
     ENVIAR PEDIDO POR WHATSAPP
  ============================== */
  window.sendWhatsAppOrder = function () {
    if (cart.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    let message = "Hola! Quiero hacer el siguiente pedido:%0A";

    cart.forEach(item => {
      message += `- ${item.name} ($${item.price})%0A`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `%0ATotal: $${total}`;

    const phone = "5493794123456"; // ← CAMBIAR POR TU NÚMERO REAL
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  /* ==============================
     DARK MODE (Opcional)
  ============================== */
  const darkToggle = document.getElementById("darkModeToggle");

  if (darkToggle) {
    darkToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });
  }

});


/* ==============================
   SCROLL SUAVE
============================== */
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}