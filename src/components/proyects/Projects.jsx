import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Store,
  Warehouse,
  Maximize,
  Home,
  Layers,
  MapPin,
  Car,
  BedDouble,
  Sprout,
  Sun,
  KeyRound,
  CircleDollarSign,
  Pickaxe,
  TreeDeciduous,
} from "lucide-react";
import { HeroInfoCard, AnimatedCounter } from "../hero/Hero";
import { motion } from "framer-motion";
import "./Projects.css";
import Plans from "../plans/Plans";
import Location from "../location/Location";
import Gs01View from "./Gs01View";
import "./GpsProject.css";
import { projectsData } from "./projectsData";


const ProjectSpecificInfoCard = ({ stats }) => {
  const getStatIcon = (iconName) => {
    switch (iconName) {
      case "Maximize":
        return <Maximize size={24} strokeWidth={1.5} />;
      case "Home":
        return <Home size={24} strokeWidth={1.5} />;
      case "Layers":
        return <Layers size={24} strokeWidth={1.5} />;
      case "MapPin":
        return <MapPin size={24} strokeWidth={1.5} />;
      case "Store":
        return <Store size={24} strokeWidth={1.5} />;
      case "Warehouse":
        return <Warehouse size={24} strokeWidth={1.5} />;
      case "Car":
        return <Car size={24} strokeWidth={1.5} />;
      case "BedDouble":
        return <BedDouble size={24} strokeWidth={1.5} />;
      case "Sprout":
        return <Sprout size={24} strokeWidth={1.5} />;
      case "Sun":
        return <Sun size={24} strokeWidth={1.5} />;
      case "KeyRound":
        return <KeyRound size={24} strokeWidth={1.5} />;
      case "CircleDollarSign":
        return <CircleDollarSign size={24} strokeWidth={1.5} />;
      case "Pickaxe":
        return <Pickaxe size={24} strokeWidth={1.5} />;
      case "TreeDeciduous":
        return <TreeDeciduous size={24} strokeWidth={1.5} />;
      default:
        return <Maximize size={24} strokeWidth={1.5} />;
    }
  };

  if (!stats || stats.length === 0) return null;

  return (
    <div className="hero-info-card">
      {stats.map((s, i) => (
        <div key={i} className="info-item">
          <div className="info-icon-wrapper">{getStatIcon(s.icon)}</div>
          <div
            className="info-text-wrapper"
            style={{ display: "flex", flexDirection: "column" }}
          >
            <span
              className="info-val"
              style={{
                fontSize: "1.15rem",
                fontWeight: "800",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "2px",
                lineHeight: 1.1,
              }}
            >
              {s.label}
            </span>
            <span
              className="info-lab"
              style={{
                fontSize: "0.85rem",
                fontWeight: "500",
                lineHeight: 1.1,
              }}
            >
              {s.value ? (
                s.value
              ) : (
                <AnimatedCounter
                  end={s.end || 0}
                  prefix={s.prefix || ""}
                  suffix={s.suffix || ""}
                  delay={1200}
                />
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- VISTA EXCLUSIVA PARA GPS (Diseño Industrial Brutalista) ---
const GpsCustomView = ({ project, onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [iframeContainer, setIframeContainer] = useState(null);
  const [showPlanoModal, setShowPlanoModal] = useState(false);
  const [showBgModal, setShowBgModal] = useState(false);

  useEffect(() => {
    // Buscamos el contenedor del mapa estático para inyectarle el iframe interactivo
    const timer = setTimeout(() => {
      const container = document.querySelector(
        ".gps-master-container .map-frame",
      );
      if (container) setIframeContainer(container);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const getBottomCardIcon = (iconName) => {
    switch (iconName) {
      case "Store":
        return <Store size={28} />;
      case "Warehouse":
        return <Warehouse size={28} />;
      case "Maximize":
        return <Maximize size={28} />;
      default: {
        // Si es el logo de Locales Comerciales, le aplicamos zoom para compensar el margen blanco de la foto
        const isLocales = iconName.includes("Logogps1");

        return (
          <img
            src={iconName}
            alt="icono"
            style={{
              width: "40px" /* Las hacemos apenas más grandes a todas */,
              height: "40px",
              objectFit: "contain",
              transform: isLocales
                ? "scale(1.4)"
                : "none" /* Zoom del 40% solo al primer logo */,
            }}
          />
        );
      }
    }
  };

  const nextSlide = () => {
    if (!project.carouselImages) return;
    setCurrentSlide((prev) =>
      prev === project.carouselImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    if (!project.carouselImages) return;
    setCurrentSlide((prev) =>
      prev === 0 ? project.carouselImages.length - 1 : prev - 1,
    );
  };
  return (
    <div className={`gps-master-container ${project.themeClass}`}>
      {/* Hero Section */}
      <div className="detail-hero-banner">
        <div className="detail-hero-image-wrapper">
          <img
            src={project.headerImage}
            alt={`Fondo de ${project.name}`}
            className="detail-hero-image"
          />
        </div>
        <div className="detail-hero-overlay"></div>
        <div className="detail-hero-content">
          <button className="back-btn" onClick={onBack}>
            ← Volver a Proyectos
          </button>
          <h2 className="detail-hero-title planos-title">
            <span>{project.name}</span>
          </h2>
          <p className="detail-hero-desc planos-description">
            {project.description}
          </p>

          {/* Botones de navegación (G, P, S) y Brochure */}
          <div className="detail-hero-tabs">
            {project.brochureUrl ? (
              <a
                href={project.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={
                  project.viewBrochureOnline ? undefined : "GpsBrochure.pdf"
                }
                className="btn-brochure detail-brochure-btn"
              >
                <FileText size={18} />{" "}
                {project.viewBrochureOnline
                  ? "Ver Brochure"
                  : "Descargar Brochure"}
              </a>
            ) : (
              <button
                className="btn-brochure detail-brochure-btn disabled"
                disabled
              >
                <FileText size={18} /> Brochure no disponible
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Galería (Reemplaza Características) */}
      {project.carouselImages && project.carouselImages.length > 0 && (
        <div className="project-detail-carousel">
          <button className="pd-nav-btn prev" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          <div className="pd-carousel-track">
            {project.carouselImages.map((img, index) => {
              let positionClass = "";
              const total = project.carouselImages.length;
              if (index === currentSlide) positionClass = "active";
              else if (
                index === (currentSlide === 0 ? total - 1 : currentSlide - 1)
              )
                positionClass = "prev";
              else if (
                index === (currentSlide === total - 1 ? 0 : currentSlide + 1)
              )
                positionClass = "next";

              return (
                <div
                  key={index}
                  className={`pd-slide ${positionClass}`}
                  onClick={() =>
                    positionClass !== "active" && setCurrentSlide(index)
                  }
                >
                  <img
                    src={img}
                    alt={`Galería ${project.name} ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
          <button className="pd-nav-btn next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      <div
        className="gps-etapas-row"
        style={{
          backgroundImage: project.etapasBg
            ? `url(${project.etapasBg})`
            : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="gps-etapas-overlay"></div>
        <div className="gps-etapas-left">
          <div
            className="gps-header-num"
            style={{
              padding: 0,
              marginBottom: "30px",
              borderBottomColor: "rgba(255, 255, 255, 0.31)",
            }}
          >
            <span
              style={{
                color: "var(--gps-red)",
                borderRight: "3px solid rgba(255,255,255,0.2)",
                paddingRight: "20px",
              }}
            >
              <img
                src={project.logo}
                alt="Logo GPS"
                style={{
                  height: "60px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </span>
            <h2 style={{ color: "#fff" }}>Etapas</h2>
          </div>
          {project.etapasDesc && (
            <motion.div
              className="gps-etapas-footer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p>{project.etapasDesc}</p>
              {project.planoModalImg && (
                <button
                  className="gps-etapas-btn"
                  onClick={() => setShowPlanoModal(true)}
                >
                  <Maximize size={18} /> Ver Detalle de Planta
                </button>
              )}
              {project.etapasBg && (
                <button
                  className="gps-etapas-btn mobile-only-bg-btn"
                  onClick={() => setShowBgModal(true)}
                >
                  <Maximize size={18} /> Ver plano etapas
                </button>
              )}
            </motion.div>
          )}
        </div>
        <div className="gps-etapas-right">
          <ul className="gps-etapas-list">
            {project.etapas?.map((e, index) => (
              <motion.li
                key={e.num}
                className="gps-etapa-item right-aligned"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                <div className="gps-etapa-label-group">
                  <div
                    className="gps-etapa-num"
                    style={{ backgroundColor: e.color }}
                  >
                    {e.num}
                  </div>
                  <span>{e.label}</span>
                </div>
                {e.icon && (
                  <img
                    src={e.icon}
                    alt="Icono Etapa"
                    className="gps-etapa-icon"
                  />
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Nueva Galería de Características */}
      <section className="gps-features-section">
        <motion.div
          className="gps-features-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {project.featuresGallery?.map((item, idx) => (
            <div key={idx} className="gps-feature-card">
              <div className="gps-feature-image">
                <img
                  src={item.image}
                  alt={item.text || `Feature ${idx + 1}`}
                  loading="lazy"
                />
              </div>
              <div className="gps-feature-text">
                <h4>{item.text}</h4>
                {item.desc && <p>{item.desc}</p>}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Nuevas 3 Cards Inferiores */}
      {project.bottomCards && (
        <section className="gps-bottom-cards-section">
          <div className="gps-bottom-cards-grid">
            {project.bottomCards.map((card, idx) => (
              <motion.div
                key={idx}
                className="gps-bottom-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: idx * 0.2,
                  duration: 0.6,
                  ease: "easeOut",
                }}
              >
                <div className="gps-bottom-card-inner">
                  {/* CARA FRONTAL */}
                  <div className="gps-bottom-card-front">
                    <img src={card.image} alt={card.title} loading="lazy" />
                    <div className="gps-bottom-card-overlay">
                      <h3 className="gps-bottom-card-title">
                        {card.icon && (
                          <span className="gps-bottom-card-icon">
                            {getBottomCardIcon(card.icon)}
                          </span>
                        )}
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  {/* CARA TRASERA (DORSO) */}
                  <div className="gps-bottom-card-back">
                    <img
                      src={card.image}
                      alt={`${card.title} fondo`}
                      loading="lazy"
                    />
                    <p>{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Mapa Location */}
      {project.mapData && (
        <div className="gps-location-wrapper-standard">
          <Location customData={project.mapData} isProjectView={true} />
          {iframeContainer &&
            createPortal(
              <iframe
                src={project.mapData.embedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  position: "absolute",
                  top: 0,
                  left: 0,
                  zIndex: 10,
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>,
              iframeContainer,
            )}
        </div>
      )}

      {/* Modal para visualizar el Plano GPS en pantalla completa */}
      {showPlanoModal &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setShowPlanoModal(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setShowPlanoModal(false)}
            >
              ×
            </button>
            <img
              src={project.planoModalImg}
              alt="Detalle de Planta GPS"
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}

      {/* Modal para visualizar el Fondo Industrial en celulares */}
      {showBgModal &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setShowBgModal(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setShowBgModal(false)}
            >
              ×
            </button>
            <img
              src={project.etapasBg}
              alt="Fondo Industrial"
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

export const Projects = ({ isViewingProject, onProjectView }) => {
  const [viewingProject, setViewingProject] = useState(null);
  const [showMobileBackBtn, setShowMobileBackBtn] = useState(false);

  // Sincronizar la vista con la prop (ajuste de estado durante el render)
  const [prevIsViewing, setPrevIsViewing] = useState(isViewingProject);
  if (isViewingProject !== prevIsViewing) {
    setPrevIsViewing(isViewingProject);
    if (isViewingProject === false) setViewingProject(null);
  }

  // Escuchamos el evento global de cierre (Solución infalible)
  useEffect(() => {
    const handleCloseProject = () => setViewingProject(null);
    window.addEventListener("closeProjectView", handleCloseProject);
    return () =>
      window.removeEventListener("closeProjectView", handleCloseProject);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (viewingProject) {
        const section = document.getElementById("proyecto");
        if (section) {
          const rect = section.getBoundingClientRect();
          // Muestra el botón cuando scrolleamos 300px hacia abajo del inicio del proyecto
          if (rect.top < -300) {
            setShowMobileBackBtn(true);
          } else {
            setShowMobileBackBtn(false);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [viewingProject]);

  useEffect(() => {
    if (viewingProject) {
      document.body.classList.add("project-open-mobile");
    } else {
      document.body.classList.remove("project-open-mobile");
    }
    return () => document.body.classList.remove("project-open-mobile");
  }, [viewingProject]);

  const handleViewProject = (project) => {
    setViewingProject(project);
    if (onProjectView) onProjectView(true);
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo("#proyecto", { offset: 0, immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }, 10);
  };

  const handleBack = () => {
    setViewingProject(null);
    if (onProjectView) onProjectView(false);
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo("#proyecto", { offset: -80, duration: 0.8 });
      } else {
        document
          .getElementById("proyecto")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }, 10);
  };

  // Separamos el proyecto estrella (GPS tiene el id: 4) de los demás
  const starProject = projectsData.find((p) => p.id === 4);
  const originalProjects = projectsData.filter((p) => p.id !== 4 && p.id < 5);
  const newProjects = projectsData.filter((p) => p.id > 4);

  return (
    <section
      id="proyecto"
      className={`projects-section ${viewingProject ? "is-viewing-details " + viewingProject.themeClass : ""}`}
      style={
        viewingProject?.themeClass === "theme-gps" ||
        viewingProject?.themeClass === "theme-gs01"
          ? { padding: 0 }
          : {}
      }
    >
      {viewingProject && (
        <button
          className={`mobile-floating-back-btn ${showMobileBackBtn ? "show-btn" : ""}`}
          onClick={handleBack}
          aria-label="Volver a Proyectos"
        >
          <ChevronLeft size={20} /> Volver a Proyectos
        </button>
      )}
      {viewingProject && (
        <div className="project-info-card-overlay">
          {viewingProject.heroStats ? (
            <ProjectSpecificInfoCard
              stats={viewingProject.heroStats}
              themeClass={viewingProject.themeClass}
            />
          ) : (
            <HeroInfoCard />
          )}
        </div>
      )}
      {viewingProject?.themeClass === "theme-gps" ? (
        <GpsCustomView project={viewingProject} onBack={handleBack} />
      ) : viewingProject?.themeClass === "theme-gs01" ? (
        <Gs01View project={viewingProject} onBack={handleBack} />
      ) : (
        <div className="projects-container">
          {viewingProject ? (
            <>
              <Plans
                data={viewingProject.planos}
                projectName={viewingProject.name}
                brochureUrl={viewingProject.brochureUrl}
                viewBrochureOnline={viewingProject.viewBrochureOnline}
                carouselImages={viewingProject.carouselImages}
                technicalSpecs={viewingProject.technicalSpecs}
                servicios={viewingProject.servicios}
                description={viewingProject.description}
                onBack={handleBack}
                headerImage={viewingProject.headerImage || viewingProject.image}
                hideHeroTabs={viewingProject.hideHeroTabs}
              />
              {viewingProject.mapData && (
                <Location
                  customData={viewingProject.mapData}
                  isProjectView={true}
                />
              )}
            </>
          ) : (
            <>
              <div className="projects-header">
                <h2 className="title">
                  Desarrollos <span>que marcan la diferencia</span>
                </h2>
              </div>

              {/* PROYECTO ESTRELLA (GPS) DE ANCHO COMPLETO */}
              {starProject && (
                <div className="star-project-wrapper">
                  {starProject.logo && (
                    <img
                      src={starProject.logo}
                      alt={`Logo ${starProject.name}`}
                      className="star-logo"
                    />
                  )}
                  <div className="star-project-image">
                    <img
                      src={starProject.headerImage || starProject.image}
                      alt={starProject.name}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="star-status">{starProject.status}</div>
                  </div>
                  <div className="star-project-content">
                    <h3>{starProject.name}</h3>

                    <p>{starProject.location}</p>
                    <button
                      className="card-btn star-btn"
                      onClick={() => handleViewProject(starProject)}
                    >
                      Ver Detalles
                    </button>
                  </div>
                </div>
              )}

              {/* GRILLA ESTÁTICA DE LOS DEMÁS PROYECTOS */}
              <div className="projects-grid">
                {originalProjects.map((project) =>
                  project.isComingSoon ? (
                    <div
                      key={project.id}
                      className="project-card coming-soon-card"
                    >
                      <h3 className="coming-soon-title">{project.name}</h3>
                      <div className="card-overlay coming-soon-overlay">
                        <div className="card-info">
                          <h3>{project.name}</h3>
                          <div className="coming-soon-badge">
                            Próximamente...
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={project.id}
                      className={`project-card ${project.themeClass || ""}`}
                    >
                      <div className="card-image">
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="card-status">{project.status}</div>
                      </div>
                      <div className="card-overlay">
                        <div className="card-info">
                          {project.logo && (
                            <img
                              src={project.logo}
                              alt={`Logo ${project.name}`}
                              className="card-logo"
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                          <h3>{project.name}</h3>
                          <p>{project.location}</p>
                          <button
                            className="card-btn"
                            onClick={() => handleViewProject(project)}
                          >
                            Ver Detalles
                          </button>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>

              {/* NUEVOS PROYECTOS (Osadía + GS01): mitad de ancho,
                  mismo alto que el proyecto estrella */}
              {newProjects.length > 0 && (
                <div className="projects-grid half-grid">
                  {newProjects.map((project) =>
                    project.isComingSoon ? (
                      <div
                        key={project.id}
                        className="project-card coming-soon-card"
                      >
                        <h3 className="coming-soon-title">{project.name}</h3>
                        <div className="card-overlay coming-soon-overlay">
                          <div className="card-info">
                            <h3>{project.name}</h3>
                            <div className="coming-soon-badge">
                              Próximamente...
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={project.id}
                        className={`project-card ${project.themeClass || ""}`}
                      >
                        {project.logo && (
                          <img
                            src={project.logo}
                            alt={`Logo ${project.name}`}
                            className="half-card-logo"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        <div className="card-image">
                          <img
                            src={project.image}
                            alt={project.name}
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="card-status">{project.status}</div>
                        </div>
                        <div className="card-overlay">
                          <div className="card-info half-card-info">
                            <h3>{project.name}</h3>
                            <p>{project.location}</p>
                            <button
                              className="card-btn star-btn"
                              onClick={() => handleViewProject(project)}
                            >
                              Ver Detalles
                            </button>
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
};
