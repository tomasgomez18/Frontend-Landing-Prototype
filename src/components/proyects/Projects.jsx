import React, { useState } from 'react';
import './Projects.css';
import Plans from '../plans/Plans'; 

const projectsData = [
  {
    id: 1,
    name: "Casas del Rio",
    location: "San Lorenzo, Salta",
    status: "Entrega Inmediata",
    category: "Casas del Rio",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000",
    planos: [
      { id: 101, tipo: "1 Dormitorio Sky", sup: "54m²", ambientes: "2", baños: "1", img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1000", detalle: "Vista al frente, terminaciones premium." },
      { id: 102, tipo: "2 Dormitorios Sky", sup: "85m²", ambientes: "3", baños: "2", img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1000", detalle: "Piso alto con balcón terraza." }
    ]
  },
  {
    id: 2,
    name: "Duplex Libertad",
    location: "San Lorenzo, Salta",
    status: "Entrega Inmediata",
    category: "Duplex Libertad",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000",
    planos: [
      { id: 201, tipo: "Suite Luxury", sup: "120m²", ambientes: "4", baños: "3", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000", detalle: "Exclusividad total frente al parque." }
    ]
  },
  {
    id: 3,
    name: "Residencias del Parque",
    location: "Yerba Buena",
    status: "Entrega Inmediata",
    category: "comercial",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000",
    planos: [
      { id: 201, tipo: "Suite Luxury", sup: "120m²", ambientes: "4", baños: "3", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000", detalle: "Exclusividad total frente al parque." }
    ]
  },
  {
    id: 4,
    name: "Residencias del Parque",
    location: "Yerba Buena",
    status: "Entrega Inmediata",
    category: "industrial",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000",
    planos: [
      { id: 201, tipo: "Suite Luxury", sup: "120m²", ambientes: "4", baños: "3", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000", detalle: "Exclusividad total frente al parque." }
    ]
  }
];

export const Projects = () => {
  const [filter, setFilter] = useState('todos');
  const [viewingProject, setViewingProject] = useState(null); 

  const filteredProjects = filter === 'todos' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  if (viewingProject) {
    const isCasaDelRio = viewingProject.id === 1;
    const isDuplex = viewingProject.id === 2;
    return (
      <section className={`projects-section ${isCasaDelRio ? 'theme-casadelrio' : ''} ${isDuplex ? 'theme-duplex' : ''}`}>
        <div className="projects-container">
          <button 
            className="back-btn" 
            onClick={() => setViewingProject(null)}
            style={{ marginBottom: '2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: 'inherit', fontWeight: 'bold' }}
          >
            ← Volver a Proyectos
          </button>
          <Plans 
            data={viewingProject.planos} 
            projectName={viewingProject.name} 
          />
        </div>
      </section>
    );
  }

  return (
    <section id="proyecto" className="projects-section">
      <div className="projects-container">
        <div className="projects-header">
          <span className="subtitle">Portfolio</span>
          <h2 className="title">Desarrollos que <span>marcan la diferencia</span></h2>
          <div className="filter-group">
            {['todos', 'Casas del Rio', 'Duplex Libertad', 'comercial', 'industrial'].map((cat) => (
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
        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: filter === 'todos' ? 'repeat(4, 1fr)' : '1fr', gap: '1.5rem' }}>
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
                  <button 
                    className="card-btn" 
                    onClick={() => setViewingProject(project)}
                  >
                    Ver Detalles
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;