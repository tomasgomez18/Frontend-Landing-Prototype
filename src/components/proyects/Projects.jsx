import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import "./Projects.css";
import { projectsData } from "../../utils/projects";

export const Projects = () => {
  const [filter, setFilter] = useState("todos");
  const filteredProjects =
    filter === "todos"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="proyecto" className="projects-section">
        <div className="projects-container">
          <div className="projects-header">
            <span className="subtitle">Portfolio</span>
            <h2 className="title">
              Desarrollos que <span>marcan la diferencia</span>
            </h2>
            <div className="filter-group">
              {["todos", "residencial", "premium", "comercial"].map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${filter === cat ? "active" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="project-card"
                  onClick={() => openModal(project)}
                >
                  <div className="card-image">
                    <img src={project.image} alt={project.name} />
                    <div className="card-status">{project.status}</div>
                  </div>
                  <div className="card-overlay">
                    <div className="card-info">
                      <h3>{project.name}</h3>
                      <p>{project.location}</p>
                      <button className="card-btn">Ver Detalles</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Modal de Detalles del Proyecto */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="project-modal-backdrop"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="project-modal-content"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="project-modal-close"
              >
                <X size={24} />
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="project-modal-image"
              />

              <div className="project-modal-body">
                <span className="project-modal-status">
                  {selectedProject.status}
                </span>
                <h3 className="project-modal-title">{selectedProject.name}</h3>
                <p className="project-modal-location">
                  {selectedProject.location}
                </p>
                <p className="project-modal-desc">
                  Este proyecto es un desarrollo{" "}
                  <strong>{selectedProject.category}</strong> de categoría,
                  destacando por su ubicación estratégica en{" "}
                  {selectedProject.location}. Con su diseño moderno y altos
                  estándares de construcción, brinda la mejor experiencia para
                  sus usuarios y residentes.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
