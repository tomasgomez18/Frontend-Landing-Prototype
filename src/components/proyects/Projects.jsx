import React, { useState } from 'react';
import './Projects.css';
import Plans from '../plans/Plans'; 
import Location from '../location/Location'; 
import CasasDelRio from '../../assets/pdf/MOLCA_Casas del Rio-Brochure Marzo.pdf';
import DuplexLibertad from '../../assets/pdf/MOLCA-Duplex Libertad-brochure.pdf';

const projectsData = [
  {
    id: 1,
    name: "Casas del Rio",
    location: "San Lorenzo, Salta",
    status: "Entrega Inmediata",
    category: "Casas del Rio",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000",
    brochureUrl: CasasDelRio,
    planos: [
      { id: 101, tipo: "Unidad A", sup: "120m²", ambientes: "3", baños: "2", img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1000", detalle: "Casa con galería y asador." }
    ],
    mapData: {
      embedUrl:"https://maps.app.goo.gl/XZmZg2dbMKSggiFF7",
      points: [
        { name: "Río San Lorenzo", time: "2 min", icon: "MapPin" },
        { name: "Quebrada", time: "5 min", icon: "Car" },
        { name: "Centro Salta", time: "15 min", icon: "Clock" }
      ]
    }
  },
  {
    id: 2,
    name: "Duplex Libertad",
    location: "San Lorenzo, Salta",
    status: "Entrega Inmediata",
    category: "Duplex Libertad",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000",
    brochureUrl: DuplexLibertad,
    planos: [
      { id: 201, tipo: "Duplex Tipo A", sup: "95m²", ambientes: "3", baños: "2", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000", detalle: "Dos plantas, cochera propia." }
    ],
    mapData: {
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      points: [
        { name: "Av. Principal", time: "1 min", icon: "MapPin" },
        { name: "Colegio San Lorenzo", time: "4 min", icon: "Car" },
        { name: "Centro Comercial", time: "3 min", icon: "Clock" }
      ]
    }
  }
];

export const Projects = () => {
  const [filter, setFilter] = useState('todos');
  const [viewingProject, setViewingProject] = useState(null); 

  const filteredProjects = filter === 'todos' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  if (viewingProject) {
    return (
      <section className="projects-section">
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
            brochureUrl={viewingProject.brochureUrl}
          />
          {viewingProject.mapData && (
            <Location 
              customData={viewingProject.mapData} 
              isProjectView={true} 
            />
          )}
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
                  <button className="card-btn" onClick={() => setViewingProject(project)}>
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