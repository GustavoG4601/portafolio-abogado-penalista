import React from "react";

// ===== IMPORTS MUI ICONS CORRECTOS =====
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

export default function Home() {
  return (
    <>
      <style>{`
        .hero {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .video-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: -1;
          filter: brightness(0.45);
        }

        .overlay {
          position: relative;
          z-index: 2;
          text-align: center;
          color: #fff;
          padding: 20px;
          animation: fadeIn 1.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 0.8rem;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          margin-bottom: 2rem;
        }

        .cta {
          display: inline-block;
          background: #3a3a3a;
          padding: 12px 32px;
          color: #fff;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
          border: 1px solid #555;
        }

        .cta:hover {
          background: #5a5a5a;
          border-color: #c48a3a;
          color: #c48a3a;
        }

        /* Redes sociales */
        .social-bar {
          width: 100%;
          position: absolute;
          bottom: 20px;
          display: flex;
          justify-content: center;
          gap: 22px;
          z-index: 3;
        }

        .social-icon {
          width: 55px;
          height: 55px;
          background: #111;
          border: 1px solid #444;
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.3s ease;
          color: #b3b3b3;
          font-size: 28px;
        }

        .social-icon:hover {
          border-color: #c48a3a;
          color: #c48a3a;
          transform: translateY(-4px);
        }


        /* ========= SECCIONES DE INFORMACIÓN ========= */

        .info-section {
          width: 100%;
          padding: 110px 40px;
          background: #080808;
          display: flex;
          justify-content: center;
          animation: fadeIn 1.2s ease;
        }

        @media (max-width: 900px) {
  .info-section.reverse .info-content {
    flex-direction: column !important;
    flex-wrap: wrap !important;
  }
}


        .info-content {
          max-width: 1300px;
          display: flex;
          gap: 60px;
          align-items: center;
          flex-wrap: wrap;
        }

        .info-text {
          flex: 1;
          color: #e6e6e6;
        }

        .info-pretitle {
          color: #c48a3a;
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .info-title {
          font-size: 2.6rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 25px;
        }

        .info-paragraph {
          font-size: 1.15rem;
          opacity: 0.85;
          margin-bottom: 30px;
        }

        .info-photo {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .info-photo img {
          width: 100%;
          max-width: 500px;
          border-radius: 12px;
          border: 1px solid #333;
          filter: brightness(0.92);
          transition: 0.3s ease;
        }

        .info-photo img:hover {
          filter: brightness(1);
          transform: scale(1.02);
        }


        /* ========= PORTAFOLIO DE SERVICIOS ========= */

        .portfolio {
          width: 100%;
          padding: 100px 40px;
          background: #0a0a0a;
        }

        .portfolio-title {
          text-align: center;
          font-size: 2.8rem;
          color: #fff;
          margin-bottom: 60px;
          font-weight: 800;
        }

        .portfolio-grid {
          max-width: 1300px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
        }

        .portfolio-card {
          background: #111;
          padding: 40px;
          border-radius: 12px;
          border: 1px solid #333;
          transition: 0.3s ease;
        }

        .portfolio-card:hover {
          transform: translateY(-6px);
          border-color: #c48a3a;
        }

        .portfolio-card h3 {
          color: #c48a3a;
          margin-bottom: 10px;
          font-size: 1.2rem;
          font-weight: 700;
        }

        .portfolio-card h2 {
          color: #fff;
          margin-bottom: 20px;
          font-size: 1.8rem;
        }

        .portfolio-card .btn-service {
          display: inline-block;
          margin-top: 10px;
          padding: 10px 20px;
          border-radius: 8px;
          background: #222;
          border: 1px solid #444;
          color: #fff;
          text-decoration: none;
          transition: 0.3s ease;
        }

        .btn-service:hover {
          border-color: #c48a3a;
          color: #c48a3a;
        }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="hero">
        <video
          src="/video1.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="video-bg"
        />

        <div className="overlay">
          <h1 className="hero-title">Leonardo Arrieta</h1>
          <p className="hero-subtitle">
            Abogado penalista — Defensa penal, asesoría y representación.
          </p>
          <a className="cta" href="/services">Ver servicios</a>
        </div>

        {/* Redes sociales */}
        <div className="social-bar">
          <a href="#" className="social-icon"><FacebookIcon /></a>
          <a href="#" className="social-icon"><InstagramIcon /></a>
          <a href="#" className="social-icon"><ChatBubbleIcon /></a>
          <a href="#" className="social-icon"><TwitterIcon /></a>
          <a href="#" className="social-icon"><LinkedInIcon /></a>
          <a href="#" className="social-icon"><MusicNoteIcon /></a>
        </div>
      </section>

      {/* ================= SECCIÓN 1 ================= */}
      <section className="info-section">
        <div className="info-content">
          <div className="info-text">
            <h3 className="info-pretitle">NUESTRA EXPERIENCIA</h3>
            <h2 className="info-title">SOMOS EXPERTOS EN LO QUE HACEMOS</h2>
            <p className="info-paragraph">
              La firma de <strong>Leonardo Arrieta</strong> brinda asesoría integral en derecho penal.
              Representación, defensa y estrategia jurídica en todo el país.
            </p>
            <a href="/about" className="cta">Conozca más sobre nosotros</a>
          </div>

          <div className="info-photo">
            <img src="/leo.jpg" alt="Leonardo Arrieta" />
          </div>
        </div>
      </section>

      {/* ================= SECCIÓN 2 (invertida) ================= */}
      <section className="info-section reverse">
        <div className="info-content">

          <div className="info-photo">
            <img src="/abogados.png" alt="Leonardo Arrieta" />
          </div>

          <div className="info-text">
            <h3 className="info-pretitle">SIEMPRE A SU SERVICIO</h3>
            <h2 className="info-title">NOS ADAPTAMOS A SUS NECESIDADES</h2>
            <p className="info-paragraph">
              Nos caracteriza la rectitud, seriedad, responsabilidad y firmeza frente
              a cualquier abuso de poder.
            </p>
            <a href="/contact" className="cta">Contactar para una asesoría</a>
          </div>

        </div>
      </section>

      {/* ================= PORTAFOLIO ================= */}
      <section className="portfolio">
        <h2 className="portfolio-title">PORTAFOLIO DE SERVICIOS JURÍDICOS</h2>

        <div className="portfolio-grid">

          <div className="portfolio-card">
            <h3>CONSULTORÍA</h3>
            <h2>Asesoría Jurídica Penal</h2>
            <a href="/services" className="btn-service">Ver servicio</a>
          </div>

          <div className="portfolio-card">
            <h3>LITIGIO</h3>
            <h2>Litigio Estratégico Penal</h2>
            <a href="/services" className="btn-service">Ver servicio</a>
          </div>

          <div className="portfolio-card">
            <h3>DEFENSA</h3>
            <h2>Defensa Penal Integral</h2>
            <a href="/services" className="btn-service">Ver servicio</a>
          </div>

        </div>
      </section>

    </>
  );
}
