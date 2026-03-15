import React from "react";
import { motion } from "framer-motion";
import "./AboutDiamond.css";
import Personaje from "../../assets/Fondo2.jpg"; // ajusta ruta si hace falta

const imgVariant = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45 } },
};

export default function AboutDiamond({ size = 320 }) {
  return (
    <motion.div
      className="diamond-root"
      initial="hidden"
      animate="visible"
      variants={imgVariant}
      style={{ width: size, height: size }}
    >
      <span className="green-frame" aria-hidden="true" />
      <div className="diamond">
        <img src={Personaje} alt="Producto" className="diamond-img" />
      </div>
      <span className="dotted-grid" aria-hidden="true" />
    </motion.div>
  );
}
