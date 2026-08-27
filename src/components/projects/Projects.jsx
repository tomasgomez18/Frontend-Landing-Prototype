import { useState, useEffect, Suspense, lazy } from "react";
import { ChevronLeft } from "lucide-react";
import { HeroInfoCard, AnimatedCounter } from "../ui/HeroInfoCard";
import "./Projects.css";
import { getStatIcon } from "../../utils/icons";
import { projectsData } from "./projectsData";
import { projectViews } from "./projectViews";
import { ProjectCard, ComingSoonCard } from "./ProjectCard";

// Vista estándar (fallback para proyectos sin vista registrada)
const StandardProjectView = lazy(() => import("./StandardProjectView"));

const viewFallback = (
  <div style={{ minHeight: "100vh", backgroundColor: "#0f172a" }} />
);


const ProjectSpecificInfoCard = ({ stats }) => {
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

  // La vista de detalle se resuelve desde el registro (projectViews.js).
  // Cada proyecto tiene su propia vista según su themeClass.
  const ViewComponent = viewingProject
    ? projectViews[viewingProject.themeClass] || StandardProjectView
    : null;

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
      {ViewComponent ? (
        <Suspense fallback={viewFallback}>
          <ViewComponent project={viewingProject} onBack={handleBack} />
        </Suspense>
      ) : (
        <div className="projects-container">
          {viewingProject ? (
            <Suspense fallback={viewFallback}>
              <StandardProjectView
                project={viewingProject}
                onBack={handleBack}
              />
            </Suspense>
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
                    <ComingSoonCard key={project.id} project={project} />
                  ) : (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onView={handleViewProject}
                    />
                  ),
                )}
              </div>

              {/* NUEVOS PROYECTOS (Osadía + GS01): mitad de ancho,
                  mismo alto que el proyecto estrella */}
              {newProjects.length > 0 && (
                <div className="projects-grid half-grid">
                  {newProjects.map((project) =>
                    project.isComingSoon ? (
                      <ComingSoonCard key={project.id} project={project} />
                    ) : (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onView={handleViewProject}
                        variant="half"
                      />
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