import { useEffect } from "react";

export default function Products({ products = [], addToCart }) {

  useEffect(() => {
    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();

  }, [products]); // 🔥 IMPORTANTE: ahora depende de products

  return (
    <div className="products">
      {products.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "40px" }}>
          No hay productos en esta categoría
        </p>
      ) : (
        products.map((product) => (
          <div className="card" key={product.id}>
            <img 
              src={product.image} 
              alt={product.name} 
            />

            <h3>{product.name}</h3>
            <p>${product.price}</p>

            <button 
              className="add-cart"
              onClick={() => addToCart && addToCart(product)}
            >
              Agregar
            </button>
          </div>
        ))
      )}
    </div>
  );
}