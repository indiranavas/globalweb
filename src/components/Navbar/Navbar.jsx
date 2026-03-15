// src/components/Navbar/Navbar.jsx
import React, { useState } from "react";
import Logo from "../../assets/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navbarRedes = [
    { id: 1, title: "Instagram", link: "https://www.instagram.com", icon: "bi bi-instagram" },
    { id: 2, title: "TikTok", link: "https://www.tiktok.com", icon: "bi bi-tiktok" },
  ];
  const navbarLinks = [
    { id: 1, title: "Inicio", link: "#home" },
    { id: 2, title: "Quienes Somos", link: "#about" },
    { id: 3, title: "Productos", link: "#products" },
    { id: 4, title: "Oferta Especial", link: "#special" },
    { id: 5, title: "Contáctenos", link: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <a href="/" aria-label="Inicio"><img src={Logo} alt="Logo" className="w-[90px]" /></a>
        </div>

        <button className="md:hidden text-gray-800 p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Abrir menú">
          <i className="bi bi-list text-3xl"></i>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {navbarLinks.map((item) => (
            <li key={item.id}><a href={item.link} className="text-gray-700 hover:text-[#073a9a] font-medium">{item.title}</a></li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          {navbarRedes.map((item) => (
            <a key={item.id} href={item.link} target="_blank" rel="noreferrer" className="text-2xl text-[#6B36FF] hover:scale-110 transition-transform">
              <i className={item.icon}></i>
            </a>
          ))}
        </div>
      </div>

      {/* mobile */}
      <div className={`md:hidden bg-white transition-[max-height,opacity] duration-300 overflow-hidden ${isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}>
        <ul className="flex flex-col py-4 px-4 gap-2">
          {navbarLinks.map((item) => (
            <li key={item.id}><a onClick={() => setIsOpen(false)} href={item.link} className="block py-3 text-gray-800 font-medium border-b">{item.title}</a></li>
          ))}
        </ul>
        <div className="flex justify-center gap-6 pb-4 pt-2">
          {navbarRedes.map((item) => <a key={item.id} href={item.link} className="text-2xl text-[#6B36FF]">{/* ícono */}<i className={item.icon}></i></a>)}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

