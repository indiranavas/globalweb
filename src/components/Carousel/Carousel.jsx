// src/components/Delivery/DeliverySection.jsx
import React from "react";
import LogosCarousel from "../LogoCarousel/LogoCarousel";

// importa imágenes reales desde src/assets
import scontia from "../../assets/scontiabank.jpeg";
import cencosud from "../../assets/cencosud.png";
import bancoChile from "../../assets/banco_de_chile.png";
import balanzas from "../../assets/balanzas_condor.jpg";
import bancoItau from "../../assets/banco_itau.png";

export default function Carousel() {
  const logos = [
    { src: scontia, alt: "Scontia" },
    { src: cencosud, alt: "Cencosud" },
    { src: bancoChile, alt: "Banco de Chile" },
    { src: balanzas, alt: "Balanzas Condor" },
    { src: bancoItau, alt: "Banco Itau" },
  ];

  return (
    <div style={{ padding: "40px 6% 80px", background: "#fff" }}>
      <LogosCarousel title="Nuestros Clientes" logos={logos} speed={18} />
    </div>
  );
}

