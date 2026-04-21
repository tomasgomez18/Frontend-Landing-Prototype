import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import {
  FileText,
  BedDouble,
  Bath,
  Square,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Settings,
  Grid as GridIcon,
  Droplets,
  Award,
  Sofa,
  Utensils,
  Flame,
  Sun,
  Car,
  SunSnow,
  FlameKindling,
  WashingMachine,
  Warehouse,
  Sprout,
} from "lucide-react";
import "./Plans.css";

// --- Componente: Carrusel Centrado (Cover Flow) ---
const ProjectCarousel = ({ images, isSold }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="project-detail-carousel">
      <button className="pd-nav-btn prev" onClick={handlePrev}>
        <ChevronLeft size={24} />
      </button>
      <div className="pd-carousel-track">
        {images.map((src, index) => {
          let position = "hidden";
          if (index === activeIndex) position = "active";
          else if (index === (activeIndex - 1 + images.length) % images.length)
            position = "prev";
          else if (index === (activeIndex + 1) % images.length)
            position = "next";

          return (
            <div
              key={index}
              className={`pd-slide ${position}`}
              onClick={() => setActiveIndex(index)}
            >
              <img src={src} alt={`Slide ${index}`} />
            </div>
          );
        })}
      </div>
      <button className="pd-nav-btn next" onClick={handleNext}>
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export const Plans = ({
  data,
  projectName,
  brochureUrl,
  carouselImages,
  technicalSpecs,
  description,
  onBack,
  headerImage,
}) => {
  const [selected, setSelected] = useState(
    data && data.length > 0 ? data[0] : null,
  );
  const [zoomedData, setZoomedData] = useState(null);

  const [imageIndex, setImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // --- Variantes para la animación del banner ---
  const heroContentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
    },
  };

  // Tarjetas editables por defecto
  const defaultSpecs = [
    {
      icon: "Settings",
      title: "Aislación Premium",
      desc: "Carpintería de aluminio de alta prestación con DVH.",
    },
    {
      icon: "Grid",
      title: "Pisos y Revestimientos",
      desc: "Porcelanato y cerámicos de primera calidad.",
    },
    {
      icon: "Droplets",
      title: "Mobiliario de Diseño",
      desc: "Muebles bajo mesada y placares en MDF.",
    },
  ];

  const getIcon = (name) => {
    switch (name) {
      case "Settings":
        return <Settings size={28} />;
      case "Grid":
        return <GridIcon size={28} />;
      case "Droplets":
        return <Droplets size={28} />;
      case "Award":
        return <Award size={28} />;
      default:
        return <Settings size={28} />;
    }
  };

  useEffect(() => {
    if (data && data.length > 0) {
      setSelected(data[0]);
    }
  }, [data]);

  if (!data || data.length === 0 || !selected) return null;

  // Determinar qué especificaciones e imágenes mostrar:
  // 1ro busca en la tipología, si no hay, busca en el proyecto general, si no, usa por defecto.
  const currentImages =
    selected.carouselImages && selected.carouselImages.length > 0
      ? selected.carouselImages
      : carouselImages && carouselImages.length > 0
        ? carouselImages
        : [selected.img];

  // --- Datos dinámicos según el piso (Planta Baja / Planta Alta) ---
  const currentFloorData =
    selected.floorData && selected.floorData[imageIndex]
      ? selected.floorData[imageIndex]
      : selected;
  const currentSpecs =
    currentFloorData.technicalSpecs ||
    selected.technicalSpecs ||
    technicalSpecs ||
    defaultSpecs;

  // --- Efecto para el carrusel automático de las vistas técnicas (Plantas) ---
  useEffect(() => {
    setImageIndex(0);
  }, [selected]);

  useEffect(() => {
    const planoImgs = selected.planoImages || [selected.img];
    if (isPaused || zoomedData || planoImgs.length <= 1) return;

    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % planoImgs.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, zoomedData, selected]);

  // --- Función para renderizar los iconos dinámicos de la distribución ---
  const getFeatureIcon = (name) => {
    switch (name) {
      case "Sofa":
        return <Sofa size={16} />;
      case "Utensils":
        return <Utensils size={16} />;
      case "BedDouble":
        return <BedDouble size={16} />;
      case "Bath":
        return <Bath size={16} />;
      case "Flame":
        return <Flame size={16} />;
      case "Droplets":
        return <Droplets size={16} />;
      case "Sun":
        return <Sun size={16} />;
      case "Car":
        return <Car size={16} />;
      case "SunSnow":
        return <SunSnow size={16} />;
      case "FlameKindling":
        return <FlameKindling size={16} />;
      case "WashingMachine":
        return <WashingMachine size={16} />;
      case "Warehouse":
        return <Warehouse size={16} />;
      case "Sprout":
        return <Sprout size={16} />;
      default:
        return null;
    }
  };

  // --- Función para hacer scroll automático hacia el visor ---
  const scrollToViewer = () => {
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo("#planos-viewer-section", {
          offset: -80,
          duration: 0.8,
        });
      } else {
        const element = document.getElementById("planos-viewer-section");
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    }, 50);
  };

  // --- Función para cambiar de pestaña y hacer scroll ---
  const handleTabClick = (u) => {
    setSelected(u);
    setIsDropdownOpen(false);
    scrollToViewer();
  };

  // --- Función para formatear el texto de la tipología (letra en círculo) ---
  const formatTipologia = (texto) => {
    if (!texto) return "";
    // Busca la palabra "Tipología" y separa lo que sigue (la letra)
    const match = texto.match(/^(tipolog[íi]a)\s+(.*)$/i);
    if (match) {
      return (
        <span style={{ display: "inline-flex", alignItems: "center" }}>
          TIPOLOGÍA{" "}
          <span className="letra-circulo">{match[2].toLowerCase()}</span>
        </span>
      );
    }
    return texto; // Si es otro texto (ej. "Planta Baja"), lo deja normal
  };

  return (
    <div className="planos-content-wrapper">
      <div className="detail-hero-banner">
        <div className="detail-hero-image-wrapper">
          <img
            src={headerImage}
            alt={`Fondo de ${projectName}`}
            className="detail-hero-image"
          />
        </div>
        <div className="detail-hero-overlay"></div>
        <motion.div
          className="detail-hero-content"
          variants={heroContentVariants}
          initial="hidden"
          animate="visible"
        >
          {onBack && (
            <motion.button
              variants={textVariants}
              className="back-btn"
              onClick={onBack}
            >
              ← Volver a Proyectos
            </motion.button>
          )}

          <motion.h2
            variants={textVariants}
            className="planos-title detail-hero-title"
          >
            <span>{projectName}</span>
          </motion.h2>
          {description && (
            <motion.p
              variants={textVariants}
              className="planos-description detail-hero-desc"
            >
              {description}
            </motion.p>
          )}

          <motion.div variants={textVariants} className="detail-hero-tabs">
            <div
              className="planos-tabs"
              style={{
                display: "flex",
                gap: "15px",
                flexWrap: "wrap",
                overflow: "visible",
              }}
            >
              {projectName === "Mitre 2695" ? (
                <>
                  {/* 1. Botones generales independientes (Ej: MITRE 2695) */}
                  {data
                    .filter((u) => !u.tipo.toLowerCase().includes("tipolog"))
                    .map((u) => (
                      <button
                        key={u.id}
                        className={`tab-btn detail-tab-btn ${selected.id === u.id ? "active" : ""}`}
                        onClick={() => handleTabClick(u)}
                      >
                        {formatTipologia(u.tipo)}
                      </button>
                    ))}

                  {/* 2. Dropdown exclusivo de Tipologías para Edificio Mitre */}
                  {data.filter((u) => u.tipo.toLowerCase().includes("tipolog"))
                    .length > 0 &&
                    (() => {
                      const dropdownTabs = data.filter((u) =>
                        u.tipo.toLowerCase().includes("tipolog"),
                      );
                      const isDropdownSelected = dropdownTabs.some(
                        (u) => u.id === selected.id,
                      );

                      return (
                        <div
                          className={`custom-dropdown-hover ${isDropdownOpen ? "is-open" : ""}`}
                          onMouseEnter={() => setIsDropdownOpen(true)}
                          onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                          <button
                            className={`tab-btn detail-tab-btn dropdown-selected-btn ${isDropdownSelected ? "active" : ""}`}
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          >
                            TIPOLOGÍAS
                            <ChevronDown
                              size={18}
                              style={{ transition: "transform 0.3s" }}
                              className="dropdown-arrow"
                            />
                          </button>

                          <div className="dropdown-options">
                            {dropdownTabs.map((u) => (
                              <button
                                key={u.id}
                                className={`tab-btn detail-tab-btn ${selected.id === u.id ? "active" : ""} ${u.vendida ? "is-sold" : "is-available"}`}
                                data-status={
                                  u.vendida ? "VENDIDA" : "DISPONIBLE"
                                }
                                onClick={() => handleTabClick(u)}
                              >
                                {formatTipologia(u.tipo)}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                </>
              ) : (
                /* Renderizado normal para Casas del Río, Dúplex Libertad, etc. */
                data.map((u) => (
                  <button
                    key={u.id}
                    className={`tab-btn detail-tab-btn ${selected.id === u.id ? "active" : ""} ${u.vendida ? "is-sold" : "is-available"}`}
                    data-status={u.vendida ? "VENDIDA" : "DISPONIBLE"}
                    onClick={() => handleTabClick(u)}
                  >
                    {formatTipologia(u.tipo)}
                  </button>
                ))
              )}
            </div>
            {brochureUrl ? (
              <a
                href={brochureUrl}
                download
                className="btn-brochure detail-brochure-btn"
              >
                <FileText size={18} /> Descargar Brochure
              </a>
            ) : (
              <button
                className="btn-brochure detail-brochure-btn disabled"
                disabled
              >
                <FileText size={18} /> Brochure no disponible
              </button>
            )}
          </motion.div>
        </motion.div>

        {/* Flecha animada apuntando hacia abajo */}
        <motion.div
          className="scroll-down-indicator"
          onClick={scrollToViewer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <ChevronDown size={36} />
        </motion.div>
      </div>

      <div id="planos-viewer-section" className="planos-viewer">
        {/* --- Marcas de agua gigantes, separadas y 100% ancho --- */}
        <div className="molca-scatter-bg">
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-1"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-2"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-3"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-4"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-5"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-6"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="planos-content"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2rem",
              position:
                "relative" /* Necesario para que la marca de agua quede contenida aquí */,
            }}
          >
            <ProjectCarousel images={currentImages} isSold={selected.vendida} />

            {/* === AQUÍ RENDERIZAREMOS EL NUEVO COMPONENTE === */}
            <div className="technical-view-main">
              {/* Botonera si hay múltiples plantas/vistas */}
              {selected.planoImages && selected.planoImages.length > 1 && (
                <div className="tech-tabs-container">
                  {selected.planoImages.map((_, idx) => {
                    // Nombra automáticamente Planta Baja, Planta Alta, Nivel 3...
                    const label =
                      idx === 0
                        ? "Planta Baja"
                        : idx === 1
                          ? "Planta Alta"
                          : `Nivel ${idx + 1}`;
                    return (
                      <button
                        key={idx}
                        onClick={() => setImageIndex(idx)}
                        className={`tech-tab-button ${imageIndex === idx ? "active" : ""}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                className="tech-viewport"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {/* Capa superpuesta (Izquierda): Especificaciones */}
                <div className="tech-specs-wrapper">
                  <div className="tech-specs-overlay">
                    <div
                      style={{
                        marginBottom: "12px",
                        borderBottom: "1px solid rgba(255,255,255,0.2)",
                        paddingBottom: "12px",
                      }}
                    >
                      <h3
                        style={{
                          color: "#ffffff",
                          fontSize: "1.4rem",
                          fontWeight: "800",
                          marginBottom: "5px",
                          letterSpacing: "-0.5px",
                        }}
                      >
                        {currentFloorData.subtitle ||
                          formatTipologia(selected.tipo)}
                      </h3>
                      {currentFloorData.sup && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            color: "#f8fafc",
                            fontSize: "0.95rem",
                            fontWeight: "600",
                            marginBottom: currentFloorData.detalle
                              ? "6px"
                              : "0",
                          }}
                        >
                          <Square size={16} />
                          <span>{currentFloorData.subtitle2}</span>
                          <span>{currentFloorData.sup} Totales</span>
                        </div>
                      )}
                      {currentFloorData.detalle && (
                        <p
                          style={{
                            color: "#e2e8f0",
                            fontSize: "0.9rem",
                            lineHeight: "1.5",
                            margin: 0,
                          }}
                        >
                          {currentFloorData.detalle}
                        </p>
                      )}
                    </div>

                    <div className="tech-info-grid">
                      <div className="tech-column">
                        <h5 className="tech-h5">Ambientes</h5>
                        {(() => {
                          let items = [];
                          // Agregamos las características de ambientes o el fallback
                          if (
                            currentFloorData.features &&
                            currentFloorData.features.length > 0
                          ) {
                            items = [...items, ...currentFloorData.features];
                          } else {
                            if (
                              currentFloorData.dormitorios &&
                              currentFloorData.dormitorios !== "-" &&
                              currentFloorData.dormitorios !== "0"
                            ) {
                              items.push({
                                text: `${currentFloorData.dormitorios} Dormitorios`,
                                icon: "BedDouble",
                              });
                            }
                            if (
                              currentFloorData.baños &&
                              currentFloorData.baños !== "-"
                            ) {
                              items.push({
                                text: `${currentFloorData.baños} Baños`,
                                icon: "Bath",
                              });
                            }
                          }
                          return (
                            <div
                              className={
                                items.length > 2 ? "tech-list-2col" : ""
                              }
                            >
                              {items.map((f, i) => {
                                const isObj = typeof f === "object";
                                const text = isObj ? f.text : f;
                                const icon =
                                  isObj && f.icon ? (
                                    getFeatureIcon(f.icon)
                                  ) : (
                                    <ChevronRight size={16} />
                                  );
                                return (
                                  <div key={i} className="tech-item">
                                    <span className="tech-icon-detail">
                                      {icon}
                                    </span>
                                    <span>{text}</span>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })()}
                      </div>
                      <div className="tech-column">
                        <h5 className="tech-h5">
                          {selected.rightTitle || "Calidad"}
                        </h5>
                        {(() => {
                          let list = [];
                          currentSpecs.forEach((spec) => {
                            if (spec.features)
                              list = [...list, ...spec.features];
                            else if (spec.desc) list.push(spec.desc);
                          });
                          return list.map((t, i) => (
                            <div key={i} className="tech-item">
                              <span className="tech-bullet">•</span>
                              <span>{t}</span>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Capa de fondo (Centro): Plano */}
                <div className="tech-plano-layer">
                  <div className="tech-plano-container">
                    <motion.img
                      key={`plano-${selected.id}-${imageIndex}`}
                      src={
                        selected.planoImages
                          ? selected.planoImages[imageIndex]
                          : selected.img
                      }
                      className="tech-plano-img clickable-img"
                      alt="Plano Técnico"
                      onClick={() =>
                        setZoomedData({
                          images: selected.planoImages || [selected.img],
                          index: imageIndex,
                        })
                      }
                      initial={{
                        opacity: 0,
                        filter:
                          "blur(8px) drop-shadow(0px 5px 15px rgba(0,0,0,0.1))",
                      }}
                      animate={{
                        opacity: 1,
                        filter:
                          "blur(0px) drop-shadow(0px 5px 15px rgba(0,0,0,0.1))",
                      }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                  </div>
                </div>

                {/* Capa superpuesta (Arriba): Axonometría */}
                <div className="tech-axo-wrapper">
                  <motion.div
                    key={`axo-${selected.id}-${imageIndex}`}
                    className="tech-axo-overlay"
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <img
                      src={
                        selected.axonometriaImages
                          ? selected.axonometriaImages[imageIndex]
                          : selected.img
                      }
                      alt="Vista Axonométrica"
                      className="clickable-img"
                      onClick={() =>
                        setZoomedData({
                          images: selected.axonometriaImages || [selected.img],
                          index: imageIndex,
                        })
                      }
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- Lightbox / Modal para ampliar imágenes --- */}
      <AnimatePresence>
        {zoomedData && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedData(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setZoomedData(null)}
            >
              ✕
            </button>

            {zoomedData.images.length > 1 && (
              <button
                className="lightbox-nav prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomedData({
                    ...zoomedData,
                    index:
                      (zoomedData.index - 1 + zoomedData.images.length) %
                      zoomedData.images.length,
                  });
                }}
              >
                <ChevronLeft size={40} />
              </button>
            )}

            <motion.img
              src={zoomedData.images[zoomedData.index]}
              alt="Ampliación"
              className="lightbox-image"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()} // Evita que se cierre al hacer clic en la foto
            />

            {zoomedData.images.length > 1 && (
              <button
                className="lightbox-nav next"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomedData({
                    ...zoomedData,
                    index: (zoomedData.index + 1) % zoomedData.images.length,
                  });
                }}
              >
                <ChevronRight size={40} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Plans;
