import React from "react";
import Fondo from "../../assets/banner.jpg";
import Personaje from "../../assets/Personaje.png";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative w-full h-screen md:h-[85vh] flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${Fondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        
      }}
    >
      {/* overlay oscuro para contraste (importante para texto blanco) */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,15,40,0.45) 0%, rgba(6,15,40,0.55) 100%)",
        }}
      />

      <div className="absolute inset-0 pointer-events-none mix-blend-multiply" />

      <div className="container mx-auto relative z-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-6">
          {/* LEFT: tarjeta con texto */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center"
          >
            <div
              className="w-full max-w-2xl rounded-sm md:rounded-md p-8 md:p-12"
           
            >
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4 drop-shadow-[0_8px_18px_rgba(0,0,0,0.55)]">
                Soluciones Globales en
                <br />
                <span className="block">Polímeros y Empaques</span>
              </h1>

              <p className="text-white/85 mb-8 max-w-xl">
                Somos fabricantes y distribuidores de productos plásticos
                industriales — entregas a medida y calidad garantizada.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="inline-block px-5 py-3 rounded-full bg-[#063a9a] text-white font-medium shadow hover:scale-[1.02] transition-transform duration-150"
                >
                  Más información
                </a>

                <a
                  href="#catalogs"
                  className="inline-block px-5 py-3 rounded-full bg-white text-[#063a9a] font-medium shadow-sm hover:bg-gray-50 transition-colors duration-150"
                >
                  Catálogos →
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: franja (slice) de la imagen */}
    
        </div>
      </div>

 
    </section>
  );
}
