.showcase-section {
  background-color: #0f172a;
  padding: 30px 0;
  overflow: hidden;
}

.showcase-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 40px;
}

.showcase-header {
  text-align: center;
  margin-bottom: 70px;
}

.showcase-tag {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: #94a3b8;
  margin-bottom: 20px;
}

.showcase-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -2px;
  color: #f1f5f9;
  line-height: 1.1;
}

.showcase-title span {
  background: linear-gradient(135deg, #ffffff, #3b6db4);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* --- Layout dos columnas --- */
.showcase-layout {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 60px;
  align-items: center;
  min-height: 540px;
}

/* =====================
   COLUMNA TEXTO
   ===================== */
.showcase-text-col {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 20px 0;
  z-index: 20;
}

/* Número decorativo enorme de fondo */
.showcase-index-bg {
  position: absolute;
  top: -30px;
  left: -20px;
  font-size: 18rem;
  font-weight: 900;
  letter-spacing: -10px;
  line-height: 1;
  color: rgba(255, 255, 255, 0.03);
  pointer-events: none;
  user-select: none;
  transition: color 0.4s ease;
}

/* Metadatos: categoría · año */
.showcase-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.showcase-meta-category {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: #3b6db4;
  font-weight: 700;
}

.showcase-meta-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #334155;
}

.showcase-meta-year {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: #475569;
  font-weight: 600;
}

/* Título grande */
.showcase-project-title {
  font-size: clamp(2.8rem, 5vw, 4.5rem);
  font-weight: 900;
  letter-spacing: -3px;
  line-height: 0.95;
  color: #f1f5f9;
  margin: 0 0 16px;
}

/* Ubicación */
.showcase-project-location {
  font-size: 0.95rem;
  color: #475569;
  letter-spacing: 0.5px;
  margin: 0 0 40px;
}

/* Barra de progreso */
.showcase-progress {
  width: 100%;
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
  margin-bottom: 24px;
  overflow: hidden;
}

.showcase-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b6db4, #ffffff);
  transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

/* Controles */
.showcase-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 20;
}

.showcase-nav-btns {
  display: flex;
  gap: 10px;
  position: relative;
  z-index: 20;
}

.showcase-counter {
  font-size: 0.875rem;
  color: #475569;
  letter-spacing: 1px;
}

.showcase-counter strong {
  color: #f1f5f9;
  font-weight: 700;
}

.showcase-nav-btns {
  display: flex;
  gap: 10px;
}

.showcase-nav-btn {
  all: unset;
  cursor: pointer;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 1rem;
  transition: all 0.25s ease;
}

.showcase-nav-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.3);
  color: #f1f5f9;
}

/* =====================
   COLUMNA DECK
   ===================== */
.showcase-deck-wrapper {
  position: relative;
  height: 500px;
  perspective: 1200px;
  transform-style: preserve-3d;
}

.showcase-deck-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: transform 0.75s cubic-bezier(0.25, 0.1, 0.25, 1),
              opacity 0.75s cubic-bezier(0.25, 0.1, 0.25, 1);
  will-change: transform;
}

.deck-card-image-wrapper {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  overflow: hidden;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.7);
  position: relative;
}

.showcase-deck-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 6s ease;
}

.showcase-deck-card.is-active img {
  transform: scale(1.04);
}

/* Shine sutil sobre la imagen activa */
.deck-card-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.04) 0%,
    transparent 50%,
    rgba(0, 0, 0, 0.2) 100%
  );
  border-radius: 20px;
  pointer-events: none;
}

/* =====================
   TICKER
   ===================== */
.clients-ticker-wrapper {
  margin-top: 80px;
  padding-top: 60px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.clients-ticker-title {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #94a3b8;
  margin-bottom: 50px;
}

.clients-ticker {
  display: flex;
  width: 100%;
  overflow: hidden;
  position: relative;
}

.clients-ticker::before,
.clients-ticker::after {
  content: "";
  position: absolute;
  top: 0;
  width: 150px;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.clients-ticker::before {
  left: 0;
  background: linear-gradient(to right, #0f172a, transparent);
}

.clients-ticker::after {
  right: 0;
  background: linear-gradient(to left, #0f172a, transparent);
}

.clients-ticker-track {
  display: flex;
  align-items: center;
  gap: 150px;
  padding-right: 150px;
  flex-shrink: 0;
  animation: scrollTicker 50s linear infinite;
}

.client-logo {
  height: 60px;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.client-logo img {
  height: 100%;
  width: auto;
  filter: grayscale(100%) opacity(40%);
  transition: filter 0.4s ease;
}

.client-logo:hover {
  transform: scale(1.1);
}

.client-logo:hover img {
  filter: grayscale(0%) opacity(100%);
}

@keyframes scrollTicker {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}

/* =====================
   RESPONSIVE
   ===================== */
@media (max-width: 1024px) {
  .showcase-layout {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .showcase-deck-wrapper {
    height: 400px;
  }
  .showcase-index-bg {
    font-size: 12rem;
  }
}

@media (max-width: 640px) {
  .showcase-section {
    padding: 70px 0;
  }
  .showcase-container {
    padding: 0 20px;
  }
  .showcase-deck-wrapper {
    height: 300px;
  }
  .showcase-project-title {
    font-size: 2.5rem;
  }
  .showcase-index-bg {
    font-size: 8rem;
  }
  .clients-ticker-wrapper {
    margin-top: 50px;
    padding-top: 40px;
  }
  .client-logo {
    height: 40px;
  }
}



import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getImageUrl } from "../../utils/cloudinary";
import "./Showcase.css";
import logo1 from '../../assets/clientes/1.png';
import logo2 from '../../assets/clientes/2.png';
import logo3 from '../../assets/clientes/3.png';
import logo4 from '../../assets/clientes/4.png';
import logo5 from '../../assets/clientes/5.png';
import logo6 from '../../assets/clientes/6.png';
import logo7 from '../../assets/clientes/7.png';
import logo8 from '../../assets/clientes/8.png';
import logo9 from '../../assets/clientes/9.png';
import logo10 from '../../assets/clientes/10.png';
import logo11 from '../../assets/clientes/11.png';
import logo12 from '../../assets/clientes/12.png';
import logo13 from '../../assets/clientes/13.png';
import logo14 from '../../assets/clientes/14.png';
import logo15 from '../../assets/clientes/15.png';
import logo16 from '../../assets/clientes/16.png';
import logo17 from '../../assets/clientes/17.png';
import logo18 from '../../assets/clientes/18.png';
import logo19 from '../../assets/clientes/19.png';
import logo20 from '../../assets/clientes/20.png';
import logo21 from '../../assets/clientes/21.png';
import logo22 from '../../assets/clientes/22.png';
import logo23 from '../../assets/clientes/23.png';
import logo24 from '../../assets/clientes/24.png';
import logo25 from '../../assets/clientes/25.png';
import logo26 from '../../assets/clientes/26.png';
import logo27 from '../../assets/clientes/27.png';
import logo28 from '../../assets/clientes/28.png';
import logo29 from '../../assets/clientes/29.png';
import logo30 from '../../assets/clientes/30.png';
import logo31 from '../../assets/clientes/31.png';
import logo32 from '../../assets/clientes/32.png';
import logo33 from '../../assets/clientes/33.png';
import logo34 from '../../assets/clientes/34.png';
import logo35 from '../../assets/clientes/35.png';


const projects = [
  {
    id: 1,
    title: "Jumbo",
    location: " Buenos Aires · Salta",
    category: "Supermercados",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776716571/IMG_4855_copia_1_kopdt6.jpg"),
  },
  {
    id: 2,
    title: "Aeropuerto Internacional",
    location: "Aeropuertos Argentina 2000, Salta",
    category: "Aeropuerto",
    info: "Remodelación",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717798/AEROPUERTO_-_6_syhzyl.jpg"),
  },
  {
    id: 3,
    title: "Banco Macro",
    location: "Salta · Suc. Pellegrini, Batalla de Salta · Jujuy Tilcara",
    category: "Banco",
    info: "Remodelacion - Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717821/IMG_4783_copia_fncpvv.jpg"),
  },
  {
    id: 4,
    title: "UCASAL",
    location: "Universidad Católica de Salta",
    info: "Auditorio - Pileta olimpica - Laboratorio",
    category: "Universidad",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717842/WhatsApp_Image_2025-01-23_at_11.10.28_1_tyenbr.jpg"),
  },
  {
    id: 5,
    title: "YPF",
    location: "Combustibles del Norte · Las Lajitas, Salta",
    category: "Estacion de Servicio",
    info: "remodelacion Total - Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717421/WhatsApp_Image_2024-06-28_at_15.46.50_2_r0adlw.jpg"),
  },
  {
    id: 6,
    title: "LMA Ganfeng Lithium",
    location: "Proyecto Mariana · Salar del Llullaillaco, Salta",
    category: "Minería de Litio y Energías Renovables",
    info: "Ofinicas Modulares - Oficinas",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717421/WhatsApp_Image_2024-06-28_at_15.46.50_2_r0adlw.jpg"),
  },
  {
    id: 7,
    title: "EASY Tucuman ",
    location: "Cencosud · Tucumán",
    category: "entro Comercial",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717399/mapa_ba_2_pnps5v.jpg"),
  },
  {
    id: 8,
    title: "Circulo Medico",
    location: "Salta",
    category: "Salud",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717886/WhatsApp_Image_2025-01-23_at_13.58.19_1_gfggtr.jpg"),
  },
  {
    id: 9,
    title: "Unión Industrial de Salta",
    location: "Sede social- Salta",
    category: "Social",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717761/20231205_104151_lb7r8a.jpg"),
  },
];

const dummyClients = [
{
  imgLogo: logo1,
},
{
  imgLogo: logo2,
},
{
  imgLogo: logo3,
},
{
  imgLogo: logo4,
},
{
  imgLogo: logo5,
},
{
  imgLogo: logo6,
},
{
  imgLogo: logo7,
},
{
  imgLogo: logo8,
},
{
  imgLogo: logo9,
},
{
  imgLogo: logo10,
},
{
  imgLogo: logo11,
},
{
  imgLogo: logo12,
},
{
  imgLogo: logo13,
},
{
  imgLogo: logo14,
},
{
  imgLogo: logo15,
},
{
  imgLogo: logo16,
},
{
  imgLogo: logo17,
},
{
  imgLogo: logo18,
},
{
  imgLogo: logo19,
},
{
  imgLogo: logo20,
},
{
  imgLogo: logo21,
},
{
  imgLogo: logo22,
},
{
  imgLogo: logo23,
},
{
  imgLogo: logo24,
},
{
  imgLogo: logo25,
},
{
  imgLogo: logo26,
},
{
  imgLogo: logo27,
},
{
  imgLogo: logo28,
},
{
  imgLogo: logo29,
},
{
  imgLogo: logo30,
},
{
  imgLogo: logo31,
},
{
  imgLogo: logo32,
},
{
  imgLogo: logo33,
},
{
  imgLogo: logo34,
},
{
  imgLogo: logo35,
},
];

export const Showcase = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = projects.length;
  const intervalRef = useRef(null);
  const currentRef = useRef(0);

  const startAutoplay = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      currentRef.current = (currentRef.current + 1) % total;
      setDirection(1);
      setCurrent(currentRef.current);
    }, 3000);
  }, [total]);

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, [startAutoplay]);

  const goTo = useCallback((index, dir = 1) => {
    const next = (index + total) % total;
    currentRef.current = next;
    setDirection(dir);
    setCurrent(next);
    startAutoplay();
  }, [total, startAutoplay]);

  const getCardStyles = (index) => {
    const offset = (index - current + total) % total;
    if (offset === 0) return { transform: "translate3d(0,0,0) scale(1) rotateY(0deg)", opacity: 1, zIndex: 10 };
    if (offset === total - 1) return { transform: "translate3d(-60%,-8%,80px) scale(1.04) rotateY(15deg)", opacity: 0, zIndex: 11 };
    return {
      transform: `translate3d(${offset * 22}px, ${offset * 18}px, ${-offset * 80}px) scale(${1 - offset * 0.06}) rotateY(${-offset * 4}deg)`,
      opacity: Math.max(0, 1 - offset * 0.25),
      zIndex: 10 - offset,
    };
  };

  const textVariants = {
    enter: (dir) => ({ y: dir > 0 ? 30 : -30, opacity: 0, filter: "blur(6px)" }),
    center: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } },
    exit: (dir) => ({ y: dir > 0 ? -30 : 30, opacity: 0, filter: "blur(6px)", transition: { duration: 0.3 } }),
  };

  const project = projects[current];

  return (
    <section id="showcase" className="showcase-section">
      <div className="showcase-container">
        <div className="showcase-header">
          <span className="showcase-tag">Proyectos Terminados</span>
          <h2 className="showcase-title">
            Obras que <span>hablan por sí solas</span>
          </h2>
        </div>

        <div className="showcase-layout">
          {/* — Columna izquierda: texto — */}
          <div className="showcase-text-col">

            {/* Número decorativo enorme */}
            <div className="showcase-index-bg">
              {String(current + 1).padStart(2, "0")}
            </div>

            {/* Metadatos */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                className="showcase-meta"
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <span className="showcase-meta-category">{project.category}</span>
                <span className="showcase-meta-dot" />
                <span className="showcase-meta-year">{project.info}</span>
              </motion.div>
            </AnimatePresence>

            {/* Título principal */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.h3
                key={`title-${current}`}
                className="showcase-project-title"
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {project.title}
              </motion.h3>
            </AnimatePresence>

            {/* Ubicación */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.p
                key={`loc-${current}`}
                className="showcase-project-location"
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {project.location}
              </motion.p>
            </AnimatePresence>

            {/* Barra de progreso */}
            <div className="showcase-progress">
              <div
                className="showcase-progress-fill"
                style={{ width: `${((current + 1) / total) * 100}%` }}
              />
            </div>

            {/* Contador + navegación */}
            <div className="showcase-controls">
              <span className="showcase-counter">
                <strong>{String(current + 1).padStart(2, "0")}</strong>
                <span> / {String(total).padStart(2, "0")}</span>
              </span>
              <div className="showcase-nav-btns">
                <button
                  className="showcase-nav-btn"
                  onClick={() => goTo(current - 1, -1)}
                  aria-label="Anterior"
                >
                  ←
                </button>
                <button
                  className="showcase-nav-btn"
                  onClick={() => goTo(current + 1, 1)}
                  aria-label="Siguiente"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* — Columna derecha: stack de cartas — */}
          <div className="showcase-deck-wrapper">
            {projects.map((p, index) => (
              <div
                key={p.id}
                className={`showcase-deck-card ${(index - current + total) % total === 0 ? "is-active" : ""}`}
                style={getCardStyles(index)}
              >
                <div className="deck-card-image-wrapper">
                  <img src={p.img} alt={p.title} loading="lazy" />
                  {(index - current + total) % total === 0 && (
                    <div className="deck-card-shine" />
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Cinta de logos */}
        <div className="clients-ticker-wrapper">
          <p className="clients-ticker-title">Clientes que confían en nosotros</p>
          <div className="clients-ticker">
            <div className="clients-ticker-track">
              {dummyClients.map((client, i) => (
              <div key={`a-${i}`} className="client-name" style={{ padding: "0 10px", display: "flex", alignItems: "center" }}>
                <img src={client.imgLogo} alt={`Cliente ${i + 1}`} style={{ height: "190px", width: "auto", objectFit: "contain" }} />
              </div>
              ))}
            </div>
            <div className="clients-ticker-track">
              {dummyClients.map((client, i) => (
              <div key={`b-${i}`} className="client-name" style={{ padding: "0 10px", display: "flex", alignItems: "center" }}>
                <img src={client.imgLogo} alt={`Cliente ${i + 1}`} style={{ height: "190px", width: "auto", objectFit: "contain" }} />
              </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
