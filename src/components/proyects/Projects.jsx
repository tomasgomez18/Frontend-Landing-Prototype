import React, { useState } from 'react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    name: "Torre Skyview",
    location: "Barrio Norte, Tucumán",
    status: "En Obra",
    category: "residencial",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000"
  },
  {
    id: 2,
    name: "Residencias del Parque",
    location: "Yerba Buena",
    status: "Entrega Inmediata",
    category: "premium",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000"
  },
  {
    id: 3,
    name: "Oficinas Mitre",
    location: "Centro",
    status: "Pozo",
    category: "comercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000"
  }
];
export const Projects = () => {
  const [filter, setFilter] = useState('todos');
  const filteredProjects = filter === 'todos' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);
  return (
    <section id="proyecto" className="projects-section">
      <div className="projects-container">
        <div className="projects-header">
          <span className="subtitle">Portfolio</span>
          <h2 className="title">Desarrollos que <span>marcan la diferencia</span></h2>
          <div className="filter-group">
            {['todos', 'residencial', 'premium', 'comercial'].map((cat) => (
              <button 
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects