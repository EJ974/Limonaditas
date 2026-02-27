import { useEffect, useRef, useState } from "react";

export default function Sugerencias() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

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
      className={`sugerencias ${visible ? "visible" : ""}`}
    >
      <div className="sugerencias-container">
        <h2>Envíanos tu sugerencia 💌</h2>
        <p className="sugerencias-sub">
          Queremos crecer junto a vos. Contanos qué producto te gustaría ver en Limonaditas.
        </p>

        <form
          action="https://formsubmit.co/limonaditasbynaty@gmail.com"
          method="POST"
          className="sugerencias-form"
        >
          <input
            type="text"
            name="nombre"
            placeholder="Tu nombre"
            required
          />

          <textarea
            name="mensaje"
            placeholder="¿Qué producto te gustaría ver?"
            required
          ></textarea>

          <button type="submit">Enviar sugerencia ✨</button>
        </form>
      </div>
    </section>
  );
}