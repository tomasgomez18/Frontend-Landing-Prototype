// Tarjeta de proyecto de la grilla del home (variantes: "grid" y "half").
// La usa Projects.jsx para las dos grillas (proyectos originales y nuevos).
// Al pasar el mouse se precarga la vista del proyecto (prefetch).
import { prefetchView } from "./projectViews";

export const ProjectCard = ({ project, onView, variant = "grid" }) => {
  const isHalf = variant === "half";

  return (
    <div
      className={`project-card ${project.themeClass || ""}`}
      onMouseEnter={() => prefetchView(project.themeClass)}
      onFocus={() => prefetchView(project.themeClass)}
    >
      {isHalf && project.logo && (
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
        <div className={`card-info ${isHalf ? "half-card-info" : ""}`}>
          {!isHalf && project.logo && (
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
            className={`card-btn ${isHalf ? "star-btn" : ""}`}
            onClick={() => onView(project)}
          >
            Ver Detalles
          </button>
        </div>
      </div>
    </div>
  );
};

// Tarjeta de proyecto aún no lanzado (no clickeable)
export const ComingSoonCard = ({ project }) => {
  return (
    <div className="project-card coming-soon-card">
      <h3 className="coming-soon-title">{project.name}</h3>
      <div className="card-overlay coming-soon-overlay">
        <div className="card-info">
          <h3>{project.name}</h3>
          <div className="coming-soon-badge">Próximamente...</div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;