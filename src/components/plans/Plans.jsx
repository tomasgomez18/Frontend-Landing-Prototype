import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  BedDouble,
  Bath,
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
  Armchair,
  Store,
  CloudSun,
  Coffee,
} from "lucide-react";
import "./Plans.css";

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

// --- Componente: Carrusel Centrado (Cover Flow) ---
const ProjectCarousel = ({ images, isSold, children }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCarouselVisible, setIsCarouselVisible] = useState(false);
  const carouselRef = useRef(null);

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsCarouselVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!images || images.length === 0 || !isCarouselVisible) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images, isCarouselVisible]);

  if (!images || images.length === 0) return null;

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="project-detail-carousel" ref={carouselRef}>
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
              <img
                src={src}
                alt={`Slide ${index}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          );
        })}
      </div>
      <button className="pd-nav-btn next" onClick={handleNext}>
        <ChevronRight size={24} />
      </button>
      {children}
    </div>
  );
};

export const Plans = ({
  data,
  projectName,
  brochureUrl,
  viewBrochureOnline,
  carouselImages,
  technicalSpecs,
  servicios,
  description,
  onBack,
  headerImage,
  hideHeroTabs,
}) => {
  const [selected, setSelected] = useState(
    data && data.length > 0 ? data[0] : null,
  );
  const [zoomedData, setZoomedData] = useState(null);

  const [imageIndex, setImageIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isBottomDropdownOpen, setIsBottomDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
      case "Armchair":
        return <Armchair size={16} />;
      case "Storefront":
        return <Store size={16} />;
      case "CloudSun":
        return <CloudSun size={16} />;
      case "Coffee":
        return <Coffee size={16} />;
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

  // --- Función para hacer scroll hacia las especificaciones (terminaciones) ---
  const scrollToSpecs = () => {
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo("#botonera-inferior", {
          offset: -25,
          duration: 0.8,
        });
      } else {
        const element = document.getElementById("botonera-inferior");
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    }, 50);
  };

  // --- Función para cambiar de pestaña y hacer scroll ---
  const handleTabClick = (u) => {
    setSelected(u);
    setIsDropdownOpen(false);
    setIsBottomDropdownOpen(false);
    scrollToSpecs();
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

  const renderTabs = (isBottom = false) => {
    // Si el proyecto tiene hideHeroTabs, no mostramos los botones de tipologías (solo el de brochure)
    if (hideHeroTabs) return null;
    const isDropOpen = isBottom ? isBottomDropdownOpen : isDropdownOpen;
    const setIsDropOpen = isBottom
      ? setIsBottomDropdownOpen
      : setIsDropdownOpen;

    return (
      <div
        className="planos-tabs"
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          overflow: "visible",
          justifyContent: isBottom ? "center" : "flex-start",
        }}
      >
        {projectName === "Mitre 2695" ||
        (projectName === "Casas del Río" && isBottom && isMobile) ? (
          <div
            className={`custom-dropdown-hover ${isDropOpen ? "is-open" : ""}`}
          >
            <button
              className="tab-btn detail-tab-btn dropdown-selected-btn active"
              onClick={() => setIsDropOpen(!isDropOpen)}
            >
              TIPOLOGÍAS
              <ChevronDown
                size={18}
                style={{ transition: "transform 0.3s" }}
                className="dropdown-arrow"
              />
            </button>

            <div className="dropdown-options">
              {data.map((u) => (
                <button
                  key={u.id}
                  className={`tab-btn detail-tab-btn ${selected.id === u.id ? "active" : ""} ${u.vendida ? "is-sold" : "is-available"}`}
                  data-status={u.vendida ? "VENDIDA" : "DISPONIBLE"}
                  onClick={() => handleTabClick(u)}
                >
                  {formatTipologia(u.tipo)}
                </button>
              ))}
            </div>
          </div>
        ) : (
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
    );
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
            {renderTabs(false)}
            {brochureUrl ? (
              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={
                  viewBrochureOnline ? undefined : `${projectName}-Brochure.pdf`
                }
                className="btn-brochure detail-brochure-btn"
              >
                <FileText size={18} />{" "}
                {viewBrochureOnline ? "Ver Brochure" : "Descargar Brochure"}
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
            initial={{ opacity: isMobile ? 1 : 0, x: isMobile ? 0 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: isMobile ? 1 : 0, x: isMobile ? 0 : -20 }}
            transition={{ duration: isMobile ? 0 : 0.4 }}
            className={`planos-content ${selected.tipo.toLowerCase().includes("tipolog") ? "is-tipologia" : "is-general"} ${selected.tipo
              .toLowerCase()
              .replace(/\s+/g, "-")
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")}`}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0",
              position:
                "relative" /* Necesario para que la marca de agua quede contenida aquí */,
            }}
          >
            <ProjectCarousel images={currentImages} isSold={selected.vendida}>
              {/* Contenedor de Botoneras (Tipologías) dentro del carrusel, en la parte inferior */}
              <div className="top-tabs-wrapper" id="botonera-inferior">
                {(projectName === "Mitre 2695" ||
                  projectName === "Casas del Río") &&
                  data.length > 1 && (
                    <div className="bottom-tabs-container">
                      {renderTabs(true)}
                    </div>
                  )}

                {/* Botonera de Plantas/Niveles (Subida al carrusel, excepto Tipología A) */}
                {selected.planoImages &&
                  selected.planoImages.length > 1 &&
                  selected.tipo !== "TIPOLOGÍA A" && (
                    <div className="bottom-tabs-container">
                      {selected.planoImages.map((_, idx) => {
                        const label =
                          selected.floorData &&
                          selected.floorData[idx] &&
                          selected.floorData[idx].tabLabel
                            ? selected.floorData[idx].tabLabel
                            : idx === 0
                              ? "Planta Baja"
                              : idx === 1
                                ? "Planta Alta"
                                : `Nivel ${idx + 1}`;
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              setImageIndex(idx);
                              scrollToSpecs();
                            }}
                            className={`tab-btn detail-tab-btn ${imageIndex === idx ? "active" : ""}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            </ProjectCarousel>

            {/* === NUEVA SECCIÓN DE ESPECIFICACIONES HORIZONTALES === */}
            <div
              id="especificaciones-section"
              className="typology-specs-section"
            >
              <div
                className={`typology-specs-container ${selected.hideServicios && selected.hideTerminaciones ? "centered-specs" : ""}`}
              >
                {/* Columna 1: Logo y Título */}
                <div className="typology-logo-col">
                  {selected.typologyLogo ? (
                    <img src={selected.typologyLogo} alt="Logo Tipología" />
                  ) : (
                    <div className="typology-logo-placeholder">
                      <span>Logo</span>
                      <span>Tipología</span>
                    </div>
                  )}
                  <h3 className="typ-title-logo">
                    {(() => {
                      const text = currentFloorData.subtitle || selected.tipo;
                      if (typeof text !== "string") return text;

                      let part1 = text;
                      let part2 = "";
                      const lowerText = text.toLowerCase();

                      if (lowerText.startsWith("casa de ")) {
                        part1 = text.substring(0, 7);
                        part2 = text.substring(8);
                      } else if (lowerText.startsWith("depto. de ")) {
                        part1 = text.substring(0, 6);
                        part2 = text.substring(10);
                      } else if (lowerText.startsWith("depto. ")) {
                        part1 = text.substring(0, 6);
                        part2 = text.substring(7);
                      } else if (lowerText.startsWith("dúplex ")) {
                        part1 = text.substring(0, 6);
                        part2 = text.substring(7);
                      } else if (lowerText.startsWith("general del ")) {
                        part1 = text.substring(0, 11);
                        part2 = text.substring(12);
                      } else if (lowerText === "1 dormitorio") {
                        part1 = "Depto.";
                        part2 = "1 Dormitorio";
                      } else if (lowerText.startsWith("planta ")) {
                        part1 = text.substring(0, 6);
                        part2 = text.substring(7);
                      }

                      if (!part2) {
                        return (
                          <span className="typ-title-bottom">{part1}</span>
                        );
                      }

                      return (
                        <>
                          <span className="typ-title-top">{part1}</span>
                          <span className="typ-title-bottom">{part2}</span>
                        </>
                      );
                    })()}
                  </h3>
                </div>

                <div className="typ-divider"></div>

                {/* Columna 2: Metros Cuadrados */}
                <div className="typology-sup-col">
                  {currentFloorData.sup && (
                    <div className="typ-sup-block">
                      <span className="typ-sup-val">
                        {currentFloorData.sup}
                      </span>
                      <span className="typ-sup-lbl">
                        {currentFloorData.supLabel || "Totales"}
                      </span>
                    </div>
                  )}
                  {currentFloorData.sup2 && (
                    <div className="typ-sup-block">
                      <span
                        className="typ-sup-val"
                        style={{ fontSize: "1.4rem" }}
                      >
                        {currentFloorData.sup2}
                      </span>
                      <span
                        className="typ-sup-lbl"
                        style={{ fontSize: "1rem", color: "#64748b" }}
                      >
                        {currentFloorData.sup2Label}
                      </span>
                    </div>
                  )}
                  {currentFloorData.detalle && (
                    <p className="typ-detalle">{currentFloorData.detalle}</p>
                  )}
                </div>

                {/* Columna 3: Ambientes */}
                {!selected.hideAmbientes && (
                  <>
                    <div className="typ-divider"></div>
                    <div className="typology-content-col">
                      <div className="typ-specs-group">
                        {!selected.hideLeftTitle && (
                          <h5 className="tech-h5">
                            {selected.leftTitle || "Ambientes"}
                          </h5>
                        )}
                        {(() => {
                          let items = [];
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
                            <div>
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
                    </div>
                  </>
                )}

                {/* Columna NUEVA: Servicios */}
                {servicios &&
                  servicios.length > 0 &&
                  !selected.hideServicios && (
                    <>
                      <div className="typ-divider"></div>
                      <div className="typology-content-col">
                        <div className="typ-specs-group">
                          <h5 className="tech-h5">Servicios</h5>
                          {servicios.map((s, i) => (
                            <div key={i} className="tech-item">
                              <span className="tech-bullet">•</span>
                              <span>{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                {/* Columna 4: Calidad */}
                {!selected.hideTerminaciones && (
                  <>
                    <div className="typ-divider"></div>
                    <div className="typology-content-col">
                      <div className="typ-specs-group">
                        <h5 className="tech-h5">
                          {selected.rightTitle || "Terminaciones"}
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
                  </>
                )}
              </div>
            </div>

            {/* === AQUÍ RENDERIZAREMOS EL NUEVO COMPONENTE === */}
            <div className="technical-view-main">
              <div className="tech-viewport">
                {/* Capa superpuesta (Izquierda): Ahora es una Foto (Card Azul) */}
                <div className="tech-specs-wrapper">
                  <div className="tech-specs-overlay">
                    <img
                      src={
                        selected.specsImages && selected.specsImages[imageIndex]
                          ? selected.specsImages[imageIndex]
                          : selected.specsImage || selected.img
                      }
                      alt="Especificaciones Visuales"
                      className="clickable-img"
                      loading="eager"
                      decoding="sync"
                      onClick={() =>
                        setZoomedData({
                          images: selected.specsImages || [
                            selected.specsImage || selected.img,
                          ],
                          index:
                            selected.specsImages &&
                            selected.specsImages[imageIndex]
                              ? imageIndex
                              : 0,
                        })
                      }
                    />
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
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                </div>

                {/* Capa superpuesta (Arriba): Axonometría */}
                <div className="tech-axo-wrapper">
                  <motion.div
                    key={`axo-${selected.id}-${imageIndex}`}
                    className="tech-axo-overlay"
                    initial={{
                      opacity: isMobile ? 1 : 0,
                      x: isMobile ? 0 : 60,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: isMobile ? 0 : 0.6,
                      delay: isMobile ? 0 : 0.2,
                    }}
                  >
                    <img
                      src={
                        selected.axonometriaImages
                          ? selected.axonometriaImages[imageIndex]
                          : selected.img
                      }
                      alt="Vista Axonométrica"
                      className="clickable-img"
                      loading="eager"
                      decoding="sync"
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

              {/* Botonera de Plantas/Niveles para TIPOLOGÍA A (Debajo del visor) */}
              {selected.planoImages &&
                selected.planoImages.length > 1 &&
                selected.tipo === "TIPOLOGÍA A" && (
                  <div className="tech-tabs-container">
                    {selected.planoImages.map((_, idx) => {
                      const label =
                        selected.floorData &&
                        selected.floorData[idx] &&
                        selected.floorData[idx].tabLabel
                          ? selected.floorData[idx].tabLabel
                          : idx === 0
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
