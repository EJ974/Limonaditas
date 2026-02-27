import { useEffect, useRef, useState } from "react";

export default function QuienesSomos() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`quienes ${visible ? "show" : ""}`}
    >
      <div className="quienes-content">

        {/* IMAGEN ANIMADA */}
        <div className="quienes-img-container">
          <img
            src="/img/quienes/logo.jpg" 
            alt="Limonaditas"
            className="quienes-img"
          />
        </div>

        <h2>Quiénes Somos</h2>

        <p>
          Limonaditas nació con la idea de crear productos únicos,
          personalizados y hechos con amor. Creemos que cada detalle
          tiene el poder de transmitir emociones, por eso trabajamos
          con dedicación para ofrecer diseños que reflejen tu estilo
          y tu esencia.

          Nos apasiona la creatividad, el diseño y la posibilidad
          de transformar una idea en algo tangible y especial.
          Cada producto que realizamos está pensado para sorprender,
          acompañar momentos importantes y dejar una huella en quien lo recibe.

          Más que una marca, somos un espacio donde la imaginación,
          el color y la inspiración se unen para crear experiencias
          memorables en cada entrega.
        </p>

      </div>
    </section>
  );
}