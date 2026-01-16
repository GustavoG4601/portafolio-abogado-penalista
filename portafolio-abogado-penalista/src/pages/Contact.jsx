import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import fondo from "../../public/fondox.jpg";

export default function Contact() {
  return (
    <>
      <style>{`
        .contact-section {
          min-height: 100vh;
          padding: 120px 20px 60px;
          background-image: url(${fondo});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .contact-box {
          background: rgba(0, 0, 0, 0.70);
          padding: 40px;
          border-radius: 12px;
          backdrop-filter: blur(4px);
          max-width: 700px;
          width: 100%;
          color: white;
          text-align: center;
          border: 1px solid rgba(255,255,255,0.15);
        }

        .contact-title {
          font-size: 2.6rem;
          font-weight: 800;
          margin-bottom: 20px;
        }

        .contact-description {
          font-size: 1.1rem;
          opacity: 0.8;
          margin-bottom: 35px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 12px 0;
          font-size: 1.15rem;
          justify-content: center;
        }

        .contact-icon {
          opacity: 0.9;
        }

        .divider {
          width: 80%;
          height: 1px;
          margin: 25px auto;
          background: rgba(255,255,255,0.2);
        }
      `}</style>

      <section className="contact-section">
        <div className="contact-box">
          <h2 className="contact-title">Contacto</h2>
          <p className="contact-description">
            Si necesitas defensa penal, asesoría o representación legal, estoy disponible para atenderte de manera inmediata.
          </p>

          <div className="contact-item">
            <Phone className="contact-icon" size={26} />
            <span>+57 300 000 0000</span>
          </div>

          <div className="contact-item">
            <Mail className="contact-icon" size={26} />
            <span>contacto@ejemplo.com</span>
          </div>

          <div className="contact-item">
            <MapPin className="contact-icon" size={26} />
            <span>Barranquilla, Colombia</span>
          </div>

          <div className="divider"></div>

          <p style={{ opacity: 0.7, fontSize: "0.95rem" }}>
            Atención 24/7 — Respuesta inmediata.
          </p>
        </div>
      </section>
    </>
  );
}
