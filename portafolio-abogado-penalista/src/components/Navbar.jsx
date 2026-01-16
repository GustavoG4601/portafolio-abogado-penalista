import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
        .navbar {
          width: 100%;
          background: black;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 40px;
          position: fixed;
          top: 0;
          z-index: 1000;
        }

        /* Tamaño original del logo en escritorio */
        .logo {
          width: 260px;
          height: auto;
        }

        /* MENU DESKTOP */
        .nav-links {
          display: flex;
          gap: 20px;
        }

        .nav-btn {
          border: 1px solid rgba(255, 255, 255, 0.55);
          padding: 8px 18px;
          border-radius: 6px;
          color: white;
          font-size: 16px;
          text-decoration: none;
          transition: 0.3s;
        }

        .nav-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.8);
        }

        /* HAMBURGER BUTTON */
        .hamburger {
          display: none;
          flex-direction: column;
          width: 28px;
          cursor: pointer;
          gap: 6px;
        }

        .hamburger span {
          height: 3px;
          background: white;
          border-radius: 4px;
        }

        /* MOBILE */
        @media (max-width: 768px) {

          /* Reducir solo en móvil */
          .logo {
            width: 150px;
          }

          .nav-links {
            position: absolute;
            top: 70px;
            right: 0;
            width: 100%;
            background: black;
            flex-direction: column;
            gap: 12px;
            padding: 20px 0;
            display: none;
          }

          .nav-links.open {
            display: flex;
          }

          .hamburger {
            display: flex;
          }
        }
      `}</style>

      <header className="navbar">
        <Link to="/">
          <img src="/fondo.png" alt="logo" className="logo" />
        </Link>

        {/* Botón hamburguesa */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Links */}
        <nav className={`nav-links ${open ? "open" : ""}`}>
          <Link to="/" className="nav-btn" onClick={() => setOpen(false)}>Inicio</Link>
          <Link to="/about" className="nav-btn" onClick={() => setOpen(false)}>Acerca</Link>
          <Link to="/services" className="nav-btn" onClick={() => setOpen(false)}>Servicios</Link>
          <Link to="/contact" className="nav-btn" onClick={() => setOpen(false)}>Contacto</Link>
        </nav>
      </header>
    </>
  );
}
