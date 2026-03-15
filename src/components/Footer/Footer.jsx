import React from "react";
import "./Footer.css";
import Logo from "../../assets/Logo.png"; // verifica que este archivo exista (path relativo)

export default function Footer({
  phone = "+56912345678",
  whatsappMessage = "Hola!%20Quisiera%20consultar%20sobre%20sus%20productos",
  instagram = "https://instagram.com/",
  facebook = "https://facebook.com/",
  correo = "contacto@empresa.cl",
}) {
  const phoneClean = phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneClean}?text=${whatsappMessage}`;

  return (
    <>
      <footer className="site-footer" role="contentinfo">
        <div className="footer-inner">
          <div className="footer-col footer-brand">
            <a href="/">
              <img src={Logo} alt="Logo" className="footer-logo" />
            </a>
            <h2 className="footer-title">Global Market</h2>
            <p className="footer-slogan">Diseño y fabricación de bolsas y envases industriales</p>
          </div>

          <div className="footer-col">
            <h3>Diseño y fabricación</h3>
            <ul className="footer-list">
              <li>Bolsas tipo camisetas</li>
              <li>Bolsas impresas</li>
              <li>Bolsas transparentes</li>
              <li>Bolsas para hielo</li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Ubicación y horario</h3>
            <address className="footer-address">
              Global Market SPA<br />
              America 600, San Miguel, Chile<br />
              <span>Lunes - Viernes: 09:00 - 18:00</span>
            </address>
          </div>

          <div className="footer-col">
            <h3>Nuestros Datos</h3>
            <div className="footer-contacts">
              <a href={`tel:${phone}`} className="footer-contact-link">📞 {phone}</a>
              <a href={`mailto:${correo}`} className="footer-contact-link">✉️ {correo}</a>
            </div>
            <div className="footer-socials">
              <a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a>
              <a href={facebook} target="_blank" rel="noreferrer" aria-label="Facebook">Facebook</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Global Market — Todos los derechos reservados</small>
        </div>
      </footer>

      <a
        className="whatsapp-float petrol"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <span className="whatsapp-circle" aria-hidden>
          <svg width="20" height="20" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path fill="#fff" d="M16 3C9.372 3 4 8.372 4 15c0 2.64.873 5.08 2.332 7.036L4 29l7.268-2.234A11.955 11.955 0 0 0 16 27c6.628 0 12-5.372 12-12S22.628 3 16 3zm6.006 16.957c-.274.767-1.62 1.464-2.224 1.555-.512.079-1.14.11-2.157-.07-2.843-.44-5.968-3.095-7.747-5.844-.687-1.047-.92-1.817-.92-2.599 0-.77.215-1.202.59-1.59.412-.426 1.013-.613 1.633-.613.296 0 .582.029.835.07.21.035.53.07.82.07.306 0 .577-.031.835-.09.266-.06.781-.27 1.02-.356.283-.104.51-.11.77-.03.272.083 1.03.56 1.43.8.3.184.497.375.744.656.245.283.21.59.13.86-.083.274-.38.932-.52 1.26-.135.33-.27.355-.497.595-.227.24-.49.53-.835.77-.33.23-.68.394-.99.6-.312.207-.59.41-.54.64.05.226.37.77.8 1.25.44.49 1.144 1.07 1.47 1.16.33.09 1.053-.04 1.628-.38.565-.335 2.003-1.35 2.332-1.67.33-.323.55-.58.68-.91.132-.33.132-.69-.142-1.458z" />
          </svg>
        </span>
        <span className="whatsapp-text">Contáctanos</span>
      </a>
    </>
  );
}
