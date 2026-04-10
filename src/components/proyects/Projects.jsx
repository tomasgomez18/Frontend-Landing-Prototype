import React, { useState } from 'react';
import './Projects.css';
import Plans from '../plans/Plans'; 
import Location from '../location/Location'; 
import CasasDelRioBrochure from '../../assets/pdf/MOLCA_Casas del Rio-Brochure Marzo.pdf';
import DuplexLibertadBrochure from '../../assets/pdf/MOLCA-Duplex Libertad-brochure.pdf';
import EdificioMitreBrochure from '../../assets/pdf/MOLCA_Mitre2695-Brochure.pdf';
import fotoCasasDelRio1 from '../../../public/img/EXT_0012.png';
import fotoDuplexLibertad from '../../../public/img/contrafrente.jpg';
import fotoEdificioMitre from '../../../public/img/FRENTE.jpg';
import livingDuplex from '../../../public/img/living.jpeg';
import fotoCasasDelRio2 from '../../../public/img/INT_0006.png';
import opcionA from '../../../public/img/DPTO_1_ESTAR.jpg'
import opcionB from '../../../public/img/DPTO_2_ESTAR.jpg'
import opcionC from '../../../public/img/DPTO4_Estar-Comedor.jpg'

const projectsData = [
  {
    id: 1,
    name: "Casas del Rio",
    location: "San Lorenzo, Salta",
    status: "Disponible",
    category: "Casas del Rio",
    image: fotoCasasDelRio1,
    brochureUrl: CasasDelRioBrochure,
    themeClass: "theme-casadelrio",
    planos: [
      { id: 101, tipo: "Casas del Rio", sup: "141,84m²", dormitorios: "2", baños: "2", img: fotoCasasDelRio2, detalle: "Casa con galería y asador." }
    ],
    mapData: {
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28990.58941913101!2d-65.4851!3d-24.7335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc4a6007e5e01%3A0x6a2333b28f8042eb!2sVilla%20San%20Lorenzo%2C%20Salta!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://maps.app.goo.gl/XZmZg2dbMKSggiFF7",
      points: [
        { name: "Río San Lorenzo", time: "2 min", icon: "Waves" },
        { name: "Quebrada de San Lorenzo", time: "5 min", icon: "Trees" },
        { name: "Paseo San Lorenzo", time: "3 min", icon: "ShoppingBag" },
        { name: "Centro Salta", time: "15 min", icon: "Clock" }
      ]
    }
  },
  {
    id: 2,
    name: "Duplex Libertad",
    location: "San Lorenzo, Salta",
    status: "Disponible",
    category: "Duplex Libertad",
    image: fotoDuplexLibertad,
    brochureUrl: DuplexLibertadBrochure,
    themeClass: "theme-duplex",
    planos: [
      { id: 201, tipo: "Duplex Libertad", sup: "87,37m²", dormitorios: "2", baños: "2", img: livingDuplex, detalle: "Dos plantas, cochera propia." }
    ],
    mapData: {
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://maps.app.goo.gl/UsiLAWKudGtk7sfaA",
      points: [
        { name: "Av. Aconquija", time: "1 min", icon: "MapPin" },
        { name: "Solar del Cerro", time: "3 min", icon: "ShoppingBag" },
        { name: "Colegios de Zona", time: "4 min", icon: "BookOpen" },
        { name: "Yerba Buena Shopping", time: "4 min", icon: "Coffee" }
      ]
    }
  },
  {
    id: 3,
    name: "Edificio Mitre",
    location: "San Lorenzo, Salta",
    status: "Disponible",
    category: "Edificio Mitre",
    image: fotoEdificioMitre,
    brochureUrl: EdificioMitreBrochure,
    themeClass: "theme-mitre",
    planos: [
      { id: 301, tipo: "1er Piso", sup: "86,25m²", dormitorios: "2", baños: "2", img: opcionA, detalle: "Con balcon 9.41m²" },
      { id: 401, tipo: "2do Piso", sup: "48,17m²", dormitorios: "1", baños: "1", img: opcionB, detalle: "Con terraza 47,15m²" },
      { id: 501, tipo: "3er, 4to, 5to y 6to Piso", sup: "48,17m²", dormitorios: "1", baños: "1", img: opcionC, detalle: "Con balcon 4,10m²" }
    ],
    mapData: {
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Salta+Centro",
      points: [
        { name: "Plaza 9 de Julio", time: "5 min", icon: "MapPin" },
        { name: "Zona Bancaria", time: "3 min", icon: "Clock" }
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
      <section className={`projects-section-details ${viewingProject.themeClass || ''}`}>
        <div className="projects-container">
          <button className="back-btn" onClick={() => setViewingProject(null)}>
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
            {['todos', 'Casas del Rio', 'Duplex Libertad', 'Edificio Mitre'].map((cat) => (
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