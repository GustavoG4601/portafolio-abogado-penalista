import React from 'react';
import leo from '../../public/leo.jpg'; // asegúrate que la ruta sea correcta

export default function About() {
  return (
    <>
      <style>{`
        .about-section {
          background: linear-gradient(135deg, #0d0d0d, #2b2b2b);
          color: #fff;
          padding: 140px 20px 80px; /* MÁS ESPACIO ARRIBA */
          min-height: 100vh;
        }

        .about-container {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        /* FOTO */
        .profile-photo {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #fff;
          margin-bottom: 25px;
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.15);
        }

        .about-container h2 {
          font-size: 2.8rem;
          margin-bottom: 20px;
          font-weight: 700;
        }

        .about-container p {
          font-size: 1.2rem;
          line-height: 1.7;
          opacity: 0.9;
        }

        .about-blocks {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-around;
          margin-top: 40px;
          gap: 30px;
        }

        .block {
          background: rgba(255, 255, 255, 0.06);
          padding: 25px;
          border-radius: 12px;
          flex: 1;
          min-width: 260px;
          max-width: 280px;
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .block h3 {
          font-size: 1.6rem;
          margin-bottom: 10px;
          font-weight: 600;
        }

        .block p {
          font-size: 1rem;
          line-height: 1.5;
          opacity: 0.9;
        }
      `}</style>

      <section className="about-section">
        <div className="about-container">

          {/* FOTO DEL ABOGADO */}
          <img src={leo} alt="Leonardo Arrieta" className="profile-photo" />

          <h2>Sobre mí</h2>

          <p>
            Soy Leonardo Arrieta, abogado penalista con experiencia en defensa penal,
            asesoría estratégica y representación. Mi compromiso es brindar un acompañamiento
            legal firme, humano y profesional.
          </p>

          <div className="about-blocks">
            <div className="block">
              <h3>Misión</h3>
              <p>
                Proteger los derechos de mis clientes con integridad, compromiso y estrategia,
                garantizando una defensa justa y efectiva en cada proceso penal.
              </p>
            </div>

            <div className="block">
              <h3>Valores</h3>
              <p>
                Justicia, transparencia y empatía. Trabajo cercano con cada cliente para
                comprender su situación y construir soluciones legales sólidas.
              </p>
            </div>

            <div className="block">
              <h3>Experiencia</h3>
              <p>
                Años de práctica en litigios penales, recursos, audiencias y procedimientos
                complejos. Formación continua en derecho penal y procesal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
