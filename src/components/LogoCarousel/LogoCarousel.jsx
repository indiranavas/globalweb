import React from "react";
import "./LogoCarousel.css";

/**
 * Props:
 *  - title: string
 *  - logos: [{src, alt}]
 *  - speed: seconds for a full loop (default 20)
 */
export default function LogosCarousel({
  title = "Nuestros Clientes",
  logos = [],
  speed = 20,
}) {
  const logosDuplicated = [...logos, ...logos]; // para loop continuo
  const animStyle = {
    animationDuration: `${speed}s`,
  };

  return (
    <section className="lc-section" aria-labelledby="lc-title">
      <div className="lc-inner">
        <h2 id="lc-title" className="lc-title">{title}</h2>
        <div className="lc-underline" aria-hidden="true" />
        <div className="lc-marquee-wrap" aria-label="Carrusel de logos">
          <div className="lc-marquee" style={animStyle}>
            {logosDuplicated.map((logo, idx) => (
              <div className="lc-item" key={idx}>
                <img src={logo.src} alt={logo.alt || `logo-${idx}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
