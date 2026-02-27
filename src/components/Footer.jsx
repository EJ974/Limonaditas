import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <p className="footer-copy">
          © {new Date().getFullYear()} Limonaditas. Todos los derechos reservados.
        </p>

        <div className="footer-social">

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
          >
            <FaInstagram className="icon" />
            Instagram
          </a>

          <a
            href="https://wa.me/5493794774418"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
          >
            <FaWhatsapp className="icon" />
            WhatsApp
          </a>

        </div>
      </div>
    </footer>
  );
}