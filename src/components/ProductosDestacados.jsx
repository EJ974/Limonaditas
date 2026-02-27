import { useEffect, useRef, useState } from "react";
import products from "../data/products";

export default function ProductosDestacados() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Solo mostramos 4 productos destacados
  const destacados = products.slice(0, 4);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`destacados ${visible ? "visible" : ""}`}
    >
      <h2>✨ Productos Destacados ✨</h2>

      <div className="destacados-grid">
        {destacados.map((product) => (
          <div key={product.id} className="destacado-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>

      <a href="products" className="btn-ver">
        Ver catálogo completo
      </a>
    </section>
  );
}