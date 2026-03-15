import React from "react";
import "./ProductsSection.css"; // pequeño CSS complementario
// reemplaza estas importaciones por tus imágenes
import imgBolsas from "../../assets/bolsas-150x150.png";
import imgLaminas from "../../assets/Fondo.jpeg";
import imgTransparentes from "../../assets/1-Bolsas-de-Vacio-150x150.jpg";
import imgMangas from "../../assets/3-Mangaseditadas-1-150x150.jpg";

const PRODUCTS = [
  {
    id: 1,
    title: "Bolsas",
    text: "Bolsas de alta o baja densidad, especiales para hielo, bolsas bancarias y otros.",
    img: imgBolsas,
  },
  {
    id: 2,
    title: "Láminas",
    text: "Láminas plásticas, comúnmente usadas en exportaciones frutíferas.",
    img: imgLaminas,
  },
  {
    id: 3,
    title: "Bolsas Transparentes",
    text: "Para hielo, uso industrial, minero y todo tipo de necesidades.",
    img: imgTransparentes,
  },
  {
    id: 4,
    title: "Mangas",
    text: "Mangas para diferentes tipos de uso.",
    img: imgMangas,
  },
];

export default function ProductsSection() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl md:text-4xl font-semibold text-[#1f2a4a] mb-4">
          Nuestros Productos
        </h3>
        <div className="w-20 h-1 bg-green-600 mb-8 rounded-sm" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
          {PRODUCTS.map((p) => (
            <article key={p.id} className="flex flex-col items-center text-center">
              {/* círculo gris grande */}
              <div className="relative rounded-full bg-gray-200 w-44 h-44 md:w-56 md:h-56 flex items-center justify-center shadow-sm overflow-hidden group">
                {/* imagen cuadrada centrada */}
                <div className="square-frame w-28 h-28 md:w-36 md:h-36 bg-white flex items-center justify-center overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="object-cover w-full h-full transform transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* opcional: icono o decoracion a ambos lados (si quieres) */}
                {/* <span className="absolute left-2 -ml-2 text-2xl text-blue-500">…</span> */}
              </div>

              <h4 className="mt-6 font-semibold text-[#0f2b66]">{p.title}</h4>
              <p className="mt-3 text-sm md:text-base text-gray-600 max-w-xs">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
