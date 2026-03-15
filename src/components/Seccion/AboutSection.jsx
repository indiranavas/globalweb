import React from "react";
import { motion } from "framer-motion";
import "./AboutSection.css";
import AboutDiamond from "./AboutDiamond";


export default function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Texto - columna izquierda */}
          <div className="md:col-span-6 lg:col-span-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#24305a] mb-3 leading-tight">
              Somos una compañía líder en <br />
              envases de polietileno
            </h2>

            <div className="w-20 h-1 bg-green-600 mb-4 rounded-sm"></div>

            <div className="p-6 md:p-8 text-[#333] rounded-sm bg-white/80">
              <p className="text-sm md:text-base leading-relaxed">
                Somos una compañía reconocida desde el 2009, por su calidad y servicio en el mercado de packaging
                mediante la fabricación de envases polietileno. Manufacturamos principalmente bolsas, mangas y
                láminas de diferentes tamaños y espesores para usos industriales y comerciales. Todos nuestros
                productos son reciclables y se ajustan a los requerimientos de nuestros clientes, en cuanto a medidas,
                transparencia u opacidad, colores e imágenes impresas. Además contamos con una línea de envases
                compostables.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="#about"
                className="inline-block bg-green-600 text-white px-5 py-2 rounded-md shadow-md hover:brightness-95 transition"
              >
                Leer más
              </a>
            </div>
          </div>

          <div className="hidden md:block md:col-span-1 lg:col-span-1" />

          {/* Rombito - columna derecha */}
          <div className="md:col-span-5 lg:col-span-6 flex justify-center md:justify-end">
            <div className="rel-ctr">
              <motion.div
                className="flex justify-center md:justify-end"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <AboutDiamond size={360} />
              </motion.div>

              <div className="hidden md:block dotted-grid" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
