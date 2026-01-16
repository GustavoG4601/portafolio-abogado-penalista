import React from "react";

export default function Services() {
  return (
    <>
      <style>{`
        .services-hero {
          width: 100%;
          min-height: 60vh;
          background-image: url('/fondox.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 80px 20px;
          position: relative;
        }

        .services-hero::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.55);
        }

        .services-hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          max-width: 800px;
          animation: fadeIn 1.5s ease;
        }

        .services-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 15px;
        }

        .services-subtitle {
          font-size: 1.4rem;
          opacity: 0.9;
        }

        /* ================== SECCIONES DE SERVICIOS ================== */

        .service-section {
          width: 100%;
          padding: 80px 40px;
        }

        .service-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 60px;
        }

        .service-section.reverse .service-content {
          flex-direction: row-reverse;
        }

        .service-text {
          flex: 1;
          color: #fff;
        }

        .service-pretitle {
          color: #c48a3a;
          font-size: 1rem;
          font-weight: 600;
        }

        .service-title {
          font-size: 2.3rem;
          font-weight: 800;
          margin: 10px 0 15px;
        }

        .service-description {
          font-size: 1.2rem;
          line-height: 1.7;
        }

        /* Foto */
        .service-photo {
          flex: 1;
          max-width: 450px;
          height: 330px;
          background: #111;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #444;
        }

        .service-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .service-content {
            flex-direction: column;
            text-align: center;
          }

          .service-section.reverse .service-content {
            flex-direction: column;
          }

          .service-photo {
            width: 100%;
            height: 280px;
          }

          .service-title {
            font-size: 1.8rem;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
          .service-section {
  width: 100%;
  padding: 80px 40px;
  background-image: url('/fondox.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.service-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.65);
  z-index: 1;
}

.service-content {
  position: relative;
  z-index: 2; 
}


      `}</style>

      {/* ======================= HERO ======================= */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1 className="services-title">Servicios Jurídicos</h1>
          <p className="services-subtitle">
            Defensa penal – asesoría – estrategia jurídica profesional.
          </p>
        </div>
      </section>

      {/* ======================= SERVICIO 1 ======================= */}
      <section className="service-section">
        <div className="service-content">
          <div className="service-text">
            <p className="service-pretitle">DEFENSA PENAL</p>
            <h2 className="service-title">Defensa Penal Integral</h2>
            <p className="service-description">
              Acompañamiento completo en cualquier etapa del proceso penal:
              indagación, imputación, juicio y ejecución de penas.
              Estrategias sólidas, preparación rigurosa y representación firme.
            </p>
          </div>

          <div className="service-photo">
            {/* ESPACIO PARA FOTO — usa /serv1.jpg o la que quieras */}
            <img src="/defensa.jpg" alt="Defensa penal" />
          </div>
        </div>
      </section>

      {/* ======================= SERVICIO 2 ======================= */}
      <section className="service-section reverse">
        <div className="service-content">

          <div className="service-text">
            <p className="service-pretitle">ASESORÍAS</p>
            <h2 className="service-title">Asesoría en Procesos Penales</h2>
            <p className="service-description">
              Orientación jurídica clara, revisión de casos, análisis
              estratégico y preparación para audiencias. Ideal para evitar errores.
            </p>
          </div>

          <div className="service-photo">
            <img src="/asesoria.jpg" alt="Asesorías" />
          </div>

        </div>
      </section>

      {/* ======================= SERVICIO 3 ======================= */}
      <section className="service-section">
        <div className="service-content">

          <div className="service-text">
            <p className="service-pretitle">RECURSOS Y ACCIONES</p>
            <h2 className="service-title">Apelaciones, Tutelas y Revisiones</h2>
            <p className="service-description">
              Interposición y sustentación técnica de recursos y acciones
              constitucionales para proteger tus derechos.
            </p>
          </div>

          <div className="service-photo">
            <img src="/recursos.avif" alt="Acciones legales" />
          </div>

        </div>
      </section>

      {/* ======================= SERVICIO 4 ======================= */}
      <section className="service-section reverse">
        <div className="service-content">

          <div className="service-text">
            <p className="service-pretitle">NEGOCIACIONES</p>
            <h2 className="service-title">Preacuerdos y Negociación Penal</h2>
            <p className="service-description">
              Construimos acuerdos favorables con la Fiscalía,
              asegurando resultados estratégicos y beneficios significativos.
            </p>
          </div>

          <div className="service-photo">
            <img src="/negociacion.webp" alt="Negociación penal" />
          </div>

        </div>
      </section>

    </>
  );
}
