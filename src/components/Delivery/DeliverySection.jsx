// DeliverySection.jsx
import React from "react";
import "./DeliverySection.css";
import imgDelivery from  "../../assets/delivery.png"
import imgTransporte from  "../../assets/transporte.png"
import imgContactanos from  "../../assets/contactanos.png"

export default function DeliverySection({
  title = "Compromiso de Entrega",
  text = "Nos comprometemos a realizar una entrega rápida y oportuna con despacho a todo Chile.",
  whatsappUrl = "https://wa.me/",
}) {
  return (
    <section className="delivery-section" aria-labelledby="delivery-title">
      <div className="delivery-inner">
        {/* Imagen (columna izquierda) */}
        <div className="delivery-image-wrap" role="img" aria-label="Repartidor entregando paquete">
          <img src={imgDelivery} alt="Repartidor entregando paquete" className="delivery-image" />
        </div> 

        {/* Contenido (columna derecha) */}
        <div className="delivery-content">
          <h2 id="delivery-title" className="delivery-title">{title}</h2>
          <p className="delivery-text">{text}</p>

          <div className="delivery-icon" aria-hidden="true">
            <img src={imgTransporte} alt="Repartidor entregando paquete" className="transporte-image" />
          </div>
        </div>
      </div>

      {/* Botón flotante WhatsApp */}
      <a
        href={whatsappUrl}
        className="delivery-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Contáctanos por WhatsApp"
      >
        
        <img src={imgContactanos} alt="Repartidor entregando paquete" className="contactenos-image" />
      </a>
    </section>
  );
}
