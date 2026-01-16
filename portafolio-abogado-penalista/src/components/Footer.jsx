import React from "react";
import { Link } from "react-router-dom";
import fondo from "../../public/fondox.jpg"; 
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-bg {
          background-image: url(${fondo});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          padding: 60px 20px;
          position: relative;
        }

        .footer-overlay {
          background: rgba(0, 0, 0, 0.78);
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px;
          border-radius: 12px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 40px;
          backdrop-filter: blur(3px);
        }

        .footer-title {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .footer-links a {
          color: #ddd;
          text-decoration: none;
          transition: 0.2s;
        }

        .footer-links a:hover {
          color: #c6a46c;
        }

        .social-row {
          display: flex;
          gap: 14px;
          margin-top: 14px;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.3s;
        }

        .social-icon:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: translateY(-3px);
        }
      `}</style>

      <footer className="footer-bg">
        <div className="footer-overlay">

          {/* COLUMNA 1 */}
          <div>
            <h3 className="footer-title">Leonardo Arrieta</h3>
            <p style={{ color: "#ccc" }}>
              Abogado penalista. Defensa, asesoría y representación penal.
            </p>

            {/* Redes sociales */}
            <div className="social-row">
              <div className="social-icon"><Facebook size={20} color="#ccc" /></div>
              <div className="social-icon"><Instagram size={20} color="#ccc" /></div>
              <div className="social-icon"><Linkedin size={20} color="#ccc" /></div>
              <div className="social-icon"><Twitter size={20} color="#ccc" /></div>
            </div>
          </div>

          {/* COLUMNA 2 */}
          <div>
            <h4 className="footer-title">Enlaces</h4>
            <nav className="footer-links" style={{ lineHeight: "1.8" }}>
              <Link to="/">Inicio</Link><br />
              <Link to="/services">Servicios</Link><br />
              <Link to="/contact">Contacto</Link>
            </nav>
          </div>

          {/* COLUMNA 3 */}
          <div>
            <h4 className="footer-title">Contacto</h4>
            <p style={{ color: "#ccc" }}>Email: contacto@ejemplo.com</p>
            <p style={{ color: "#ccc" }}>Tel: +57 300 000 0000</p>
          </div>

        </div>
      </footer>
    </>
  );
}
