// HeroVideo.jsx
import React from "react";
import "./HeroVideo.css";

/**
 * Props:
 * - videoId: id del video de YouTube (ej: "Lcw13GK43ak")
 * - poster: url imagen fallback/poster
 * - title, subtitle, buttonText, buttonHref
 */
export default function HeroVideo({
  videoId = "Lcw13GK43ak",
  poster = "/poster-del-video.jpg",
  title = "GlobalMarket, expertos en fabricación de bolsas, láminas y envases industriales.",
  subtitle = " Adaptados a cada uso, diseñados para tu negocio.",
  buttonText = "Catálogo",
  buttonHref = "#catalogo",
}) {
  // url para loop autoplay muted (YouTube embed params)
  const embed = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1&loop=1&playlist=${videoId}&iv_load_policy=3&playsinline=1`;

  return (
    <section className="hero-video" aria-label="Hero video">
      <div className="hero-video__media">
        {/* iframe youtube como background (autoplay muted loop). */}
        <iframe
          className="hero-video__iframe"
          src={embed}
          title="Video de fondo"
          frameBorder="0"
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
        ></iframe>

      </div>

      {/* Overlay de contenido — en desktop: dos columnas (texto | botón) */}
      <div className="hero-video__overlay">
        <div className="hero-video__card">
          <p className="hero-video__text">{title}</p>
        </div>

        <div className="hero-video__cta">
          <a className="btn-hero" href={buttonHref}>
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}
