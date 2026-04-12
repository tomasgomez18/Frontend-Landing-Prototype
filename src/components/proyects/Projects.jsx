import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Projects.css";
import Plans from "../plans/Plans";
import Location from "../location/Location";
import CasasDelRioBrochure from "../../assets/pdf/MOLCA_Casas del Rio-Brochure Marzo.pdf";
import DuplexLibertadBrochure from "../../assets/pdf/MOLCA-Duplex Libertad-brochure.pdf";
import EdificioMitreBrochure from "../../assets/pdf/MOLCA_Mitre2695-Brochure.pdf";

import { getImageUrl } from "../../utils/cloudinary";

// --- LLAMADAS A CLOUDINARY ---
// Importamos las imágenes usando la función optimizadora.
// (Revisa que la ruta 'molca/...' coincida con las carpetas en tu Cloudinary)
const CR1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012097/CR1_ezdogc.png",
);
const CR2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012119/CR6_gl4gfo.png",
);
const CR3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012110/CR5_a4pelg.png",
);
const CR4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012103/CR3_mzwfey.png",
);
const CR5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012106/CR4_xiwqge.png",
);
const CR6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011051/CR9_vtwjkz.png",
);
const DL1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011955/DL1_pxrma1.png",
);
const DL2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011961/DL3_ujddvs.png",
);
const DL3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011967/DL5_xxeevb.png",
);
const DL4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011958/DL2_nhncaa.png",
);

const EM1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011810/FRENTE_teo0bk.jpg",
);
const EM2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011778/EM2_z6flsx.png",
);
const EM3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011780/EM3_yrf62r.png",
);
const EM4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011783/EM4_gdqohs.png",
);
const EM5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011775/EM1_u62hdp.png",
);

const LogoCR = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012162/LOGO1_bukdkc.png",
);
const LogoDL = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012000/LOGO1_ilahor.png",
);
const LogoEM = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011868/LOGO1_o7sjkz.png",
);

// const NP1 = getImageUrl("molca/NuevoProyecto/NP1.png");
// const LogoNP = getImageUrl("molca/NuevoProyecto/LOGO1.png");

const projectsData = [
  {
    id: 1,
    name: "Casas del Río",
    location: "San Lorenzo, Salta",
    status: "Disponible",
    category: "Casas del Rio",
    image: CR1,
    logo: LogoCR,
    brochureUrl: CasasDelRioBrochure,
    themeClass: "theme-casadelrio",
    carouselImages: [CR2, CR3, CR4, CR5, CR6],
    planos: [
      {
        id: 101,
        tipo: "Casas del Rio",
        sup: "141,84m²",
        dormitorios: "2",
        baños: "2",
        img: CR2,
        detalle: "Casa con galería y asador.",
      },
    ],
    mapData: {
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28990.58941913101!2d-65.4851!3d-24.7335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc4a6007e5e01%3A0x6a2333b28f8042eb!2sVilla%20San%20Lorenzo%2C%20Salta!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://maps.app.goo.gl/XZmZg2dbMKSggiFF7",
      points: [
        { name: "Río San Lorenzo", time: "2 min", icon: "Waves" },
        { name: "Quebrada de San Lorenzo", time: "5 min", icon: "Trees" },
        { name: "Paseo San Lorenzo", time: "3 min", icon: "ShoppingBag" },
        { name: "Centro Salta", time: "15 min", icon: "Clock" },
      ],
    },
  },
  {
    id: 2,
    name: "Duplex Libertad",
    location: "San Lorenzo, Salta",
    status: "Disponible",
    category: "Duplex Libertad",
    image: DL1,
    logo: LogoDL,
    brochureUrl: DuplexLibertadBrochure,
    themeClass: "theme-duplex",
    carouselImages: [DL2, DL3, DL4, DL1],
    planos: [
      {
        id: 201,
        tipo: "Duplex Libertad",
        sup: "87,37m²",
        dormitorios: "2",
        baños: "2",
        img: DL2,
        detalle: "Dos plantas, cochera propia.",
      },
    ],
    mapData: {
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://maps.app.goo.gl/UsiLAWKudGtk7sfaA",
      points: [
        { name: "Av. Aconquija", time: "1 min", icon: "MapPin" },
        { name: "Solar del Cerro", time: "3 min", icon: "ShoppingBag" },
        { name: "Colegios de Zona", time: "4 min", icon: "BookOpen" },
        { name: "Yerba Buena Shopping", time: "4 min", icon: "Coffee" },
      ],
    },
  },
  {
    id: 3,
    name: "Edificio Mitre",
    location: "San Lorenzo, Salta",
    status: "Disponible",
    category: "Edificio Mitre",
    image: EM1,
    logo: LogoEM,
    brochureUrl: EdificioMitreBrochure,
    themeClass: "theme-mitre",
    carouselImages: [EM2, EM5, EM4, EM3],
    planos: [
      {
        id: 301,
        tipo: "1er Piso",
        sup: "86,25m²",
        dormitorios: "2",
        baños: "2",
        img: EM1,
        detalle: "Con balcon 9.41m²",
      },
      {
        id: 401,
        tipo: "2do Piso",
        sup: "48,17m²",
        dormitorios: "1",
        baños: "1",
        img: EM2,
        detalle: "Con terraza 47,15m²",
      },
      {
        id: 501,
        tipo: "3er, 4to, 5to y 6to Piso",
        sup: "48,17m²",
        dormitorios: "1",
        baños: "1",
        img: EM3,
        detalle: "Con balcon 4,10m²",
      },
    ],
    mapData: {
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Salta+Centro",
      points: [
        { name: "Plaza 9 de Julio", time: "5 min", icon: "MapPin" },
        { name: "Zona Bancaria", time: "3 min", icon: "Clock" },
      ],
    },
  },
  {
    id: 4,
    name: "Nuevo Proyecto", // Cambiar por el nombre real
    location: "Ubicación a definir",
    status: "Próximamente",
    category: "Nuevo Proyecto",
    // TEMPORAL: Usamos las imágenes de Mitre para que no tire error.
    // Cuando las tengas, cambialas por las variables NP1, LogoNP, etc.
    image: EM1,
    logo: LogoEM,
    brochureUrl: null, // Aquí puedes importar el PDF cuando lo tengas
    themeClass: "theme-nuevo", // Define los colores en el CSS
    carouselImages: [EM1, EM2, EM3],
    planos: [
      {
        id: 401,
        tipo: "Planta Tipo",
        sup: "0m²",
        dormitorios: "0",
        baños: "0",
        img: EM1,
        detalle: "Detalles del nuevo desarrollo próximamente...",
      },
    ],
    mapData: {
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18...", // Reemplazar con el mapa real
      linkUrl: "https://www.google.com/maps",
      points: [{ name: "Punto de interés 1", time: "5 min", icon: "MapPin" }],
    },
  },
];

export const Projects = ({ isViewingProject, onProjectView }) => {
  const [viewingProject, setViewingProject] = useState(null);
  const carouselRef = useRef(null);

  useEffect(() => {
    if (isViewingProject === false) {
      setViewingProject(null);
    }
  }, [isViewingProject]);

  // Escuchamos el evento global de cierre (Solución infalible)
  useEffect(() => {
    const handleCloseProject = () => setViewingProject(null);
    window.addEventListener("closeProjectView", handleCloseProject);
    return () =>
      window.removeEventListener("closeProjectView", handleCloseProject);
  }, []);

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

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 430; // 400px de la tarjeta + 30px del espacio (gap)
      carouselRef.current.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="proyecto"
      className={`projects-section ${viewingProject ? "is-viewing-details " + viewingProject.themeClass : ""}`}
    >
      <div className="projects-container">
        {viewingProject ? (
          <>
            <button className="back-btn" onClick={handleBack}>
              ← Volver a Proyectos
            </button>
            <Plans
              data={viewingProject.planos}
              projectName={viewingProject.name}
              brochureUrl={viewingProject.brochureUrl}
              carouselImages={viewingProject.carouselImages}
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
              <span className="subtitle">Portfolio</span>
              <h2 className="title">
                Desarrollos que <span>marcan la diferencia</span>
              </h2>
            </div>
            <div className="projects-carousel-wrapper">
              <button
                className="carousel-nav-btn prev"
                onClick={() => scrollCarousel(-1)}
              >
                <ChevronLeft size={24} />
              </button>
              <div className="projects-grid" ref={carouselRef}>
                {projectsData.map((project) => (
                  <div key={project.id} className="project-card">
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
                ))}
              </div>
              <button
                className="carousel-nav-btn next"
                onClick={() => scrollCarousel(1)}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;
