import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getImageUrl } from "../../utils/cloudinary";
import "./Showcase.css";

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
  name: "CENCOSUD"
},
{
  name: "JUMBO"
},
{
  name: "VEA"
},
{
  name: "EASY"
},
{
  name: "YPF"
},
{
  name: "BANCO MACRO"
},
{
  name: "ICBC"
},
{
  name: "GANFENG LITHIUM"
},
{
  name: "TECPETROL"
},
{
  name: "TECHINT"
},
{
  name: "UCASAL"
},
{
  name: "SHERATON SALTA"
},
{
  name: "IRSA"
},
{
  name: "CIRCULO MEDICO"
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
                  {/* Overlay con gradiente solo en la activa */}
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
              <div key={`a-${i}`} className="client-name" style={{ padding: "0 40px", fontSize: "1.25rem", fontWeight: "bold", color: "#94a3b8", whiteSpace: "nowrap", letterSpacing: "2px" }}>
                {client.name}
                </div>
              ))}
            </div>
            <div className="clients-ticker-track">
              {dummyClients.map((client, i) => (
              <div key={`b-${i}`} className="client-name" style={{ padding: "0 40px", fontSize: "1.25rem", fontWeight: "bold", color: "#94a3b8", whiteSpace: "nowrap", letterSpacing: "2px" }}>
                {client.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
