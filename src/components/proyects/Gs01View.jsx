import { FileText, Store, Warehouse, Maximize } from "lucide-react";
import { motion } from "motion/react";
import Location from "../location/Location";
import Plans from "../plans/Plans";
import "./Gs01View.css";

// Vista propia de GS01. Copia independiente de la vista de GPS:
// se edita acá sin afectar a GPS y viceversa.
export const Gs01View = ({ project, onBack }) => {
  const getBottomCardIcon = (iconName) => {
    switch (iconName) {
      case "Store":
        return <Store size={28} />;
      case "Warehouse":
        return <Warehouse size={28} />;
      case "Maximize":
        return <Maximize size={28} />;
      default:
        return (
          <img
            src={iconName}
            alt="icono"
            style={{
              width: "40px",
              height: "40px",
              objectFit: "contain",
            }}
          />
        );
    }
  };

  return (
    <div className={`gs01-master-container ${project.themeClass}`}>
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

          {/* Botones de navegación y Brochure */}
          <div className="detail-hero-tabs">
            {project.brochureUrl ? (
              <a
                href={project.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={project.viewBrochureOnline ? undefined : "Gs01Brochure.pdf"}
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

      {/* SECCIÓN PLANOS Y ESPECIFICACIONES (mismo estilo que Osadía).
          El hero interno de Plans se oculta con CSS porque GS01 ya tiene el suyo.
          Los datos viven en `planos` dentro de gs01Data.js */}
      {project.planos && project.planos.length > 0 && (
        <div className="gs01-plans-embedded">
          <Plans
            data={project.planos}
            projectName={project.name}
            brochureUrl={project.brochureUrl}
            viewBrochureOnline={project.viewBrochureOnline}
            carouselImages={project.carouselImages}
            technicalSpecs={project.technicalSpecs}
            servicios={project.servicios}
            description={project.description}
            headerImage={project.headerImage}
          />
        </div>
      )}

      {/* Galería de Características: solo si hay datos */}
      {project.featuresGallery && project.featuresGallery.length > 0 && (
        <section className="gs01-features-section">
          <motion.div
            className="gs01-features-grid"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {project.featuresGallery?.map((item, idx) => (
              <div key={idx} className="gs01-feature-card">
                <div className="gs01-feature-image">
                  <img
                    src={item.image}
                    alt={item.text || `Feature ${idx + 1}`}
                    loading="lazy"
                  />
                </div>
                <div className="gs01-feature-text">
                  <h4>{item.text}</h4>
                  {item.desc && <p>{item.desc}</p>}
                </div>
              </div>
            ))}
          </motion.div>
        </section>
      )}

      {/* Cards Inferiores */}
      {project.bottomCards && (
        <section className="gs01-bottom-cards-section">
          <div className="gs01-bottom-cards-grid">
            {project.bottomCards.map((card, idx) => (
              <motion.div
                key={idx}
                className="gs01-bottom-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: idx * 0.2,
                  duration: 0.6,
                  ease: "easeOut",
                }}
              >
                <div className="gs01-bottom-card-inner">
                  {/* CARA FRONTAL */}
                  <div className="gs01-bottom-card-front">
                    <img src={card.image} alt={card.title} loading="lazy" />
                    <div className="gs01-bottom-card-overlay">
                      <h3 className="gs01-bottom-card-title">
                        {card.icon && (
                          <span className="gs01-bottom-card-icon">
                            {getBottomCardIcon(card.icon)}
                          </span>
                        )}
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  {/* CARA TRASERA (DORSO) */}
                  <div className="gs01-bottom-card-back">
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

      {/* Mapa Location: muestra la imagen estática de ubicación (sin iframe de Google Maps) */}
      {project.mapData && (
        <div className="gs01-location-wrapper-standard">
          <Location customData={project.mapData} isProjectView={true} />
        </div>
      )}
    </div>
  );
};

export default Gs01View;