import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getImageUrl } from "../../utils/cloudinary";
import "./Showcase.css";

const logoModules = import.meta.glob("../../assets/clientes/*.png", {
  eager: true,
});
const logos = Object.values(logoModules).map((module) => module.default);

const dummyClients = logos.map((logo) => ({ imgLogo: logo }));

const projects = [
  {
    id: 1,
    title: "Jumbo",
    location: "Buenos Aires · Salta",
    category: "Supermercados",
    info: "Obra Nueva",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776716571/IMG_4855_copia_1_kopdt6.jpg",
    ),
  },
  {
    id: 2,
    title: "Aeropuerto Internacional",
    location: "Aeropuertos Argentina 2000, Salta",
    category: "Aeropuerto",
    info: "Remodelación",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717798/AEROPUERTO_-_6_syhzyl.jpg",
    ),
  },
  {
    id: 3,
    title: "Banco Macro",
    location: "Salta · Suc. Pellegrini, Batalla de Salta · Jujuy Tilcara",
    category: "Banco",
    info: "Remodelación - Obra Nueva",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717821/IMG_4783_copia_fncpvv.jpg",
    ),
  },
  {
    id: 4,
    title: "UCASAL",
    location: "Universidad Católica de Salta",
    info: "Auditorio - Pileta olímpica - Laboratorio",
    category: "Universidad",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717842/WhatsApp_Image_2025-01-23_at_11.10.28_1_tyenbr.jpg",
    ),
  },
  {
    id: 5,
    title: "YPF",
    location: "Combustibles del Norte · Las Lajitas, Salta",
    category: "Estación de Servicio",
    info: "Remodelación Total - Obra Nueva",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717421/WhatsApp_Image_2024-06-28_at_15.46.50_2_r0adlw.jpg",
    ),
  },
  {
    id: 6,
    title: "LMA Ganfeng Lithium",
    location: "Proyecto Mariana · Salar del Llullaillaco, Salta",
    category: "Minería de Litio y Energías Renovables",
    info: "Oficinas Modulares - Oficinas",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717761/20231205_104151_lb7r8a.jpg",
    ),
  },
  {
    id: 7,
    title: "VEA",
    location: "Salta - Ciudad Judicial",
    category: "Supermercado",
    info: "Obra Nueva",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717399/mapa_ba_2_pnps5v.jpg",
    ),
  },
  {
    id: 8,
    title: "Círculo Médico",
    location: "Salta",
    category: "Salud",
    info: "Obra Nueva",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717886/WhatsApp_Image_2025-01-23_at_13.58.19_1_gfggtr.jpg",
    ),
  },
  {
    id: 9,
    title: "Unión Industrial de Salta",
    location: "Sede Social - Salta",
    category: "Social",
    info: "Obra Nueva",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776717761/20231205_104151_lb7r8a.jpg",
    ),
  },
];

export const Showcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, []);

  // Autoplay que se detiene si el usuario pone el ratón encima
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  const currentProject = projects[currentIndex];

  return (
    <section id="showcase" className="showcase-section">
      <div className="showcase-container">
        {/* Carrusel Coverflow (Cartas 3D solapadas) */}
        <div
          className="coverflow-carousel-section"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="coverflow-header">
            <span className="coverflow-tag">Proyectos Terminados</span>
            <h2 className="coverflow-section-title">
              Obras que <span>hablan por sí solas</span>
            </h2>
          </div>

          <div className="coverflow-wrapper">
            <div className="coverflow-track">
              {projects.map((project, index) => {
                let position = "hidden";
                const total = projects.length;
                if (index === currentIndex) position = "active";
                else if (index === (currentIndex - 1 + total) % total)
                  position = "prev";
                else if (index === (currentIndex + 1) % total)
                  position = "next";
                else if (index === (currentIndex - 2 + total) % total)
                  position = "prev2";
                else if (index === (currentIndex + 2) % total)
                  position = "next2";

                return (
                  <div
                    key={project.id}
                    className={`coverflow-slide ${position}`}
                    onClick={() =>
                      position !== "active" && setCurrentIndex(index)
                    }
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      loading={position !== "hidden" ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <div className="coverflow-text-overlay">
                      <span className="coverflow-meta">
                        {project.category} • {project.info}
                      </span>
                      <h3 className="coverflow-project-title">
                        {project.title}
                      </h3>
                      <p className="coverflow-location">{project.location}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={prevSlide}
              className="coverflow-nav-btn prev"
              aria-label="Anterior"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={nextSlide}
              className="coverflow-nav-btn next"
              aria-label="Siguiente"
            >
              <ChevronRight size={28} />
            </button>

            <div className="coverflow-indicators">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  className={`coverflow-dot ${idx === currentIndex ? "active" : ""}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir al proyecto ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Cinta de logos */}
        <div className="clients-ticker-wrapper">
          <h2 className="clients-ticker-title">
            Clientes que <span>confían en nosotros</span>
          </h2>
          <div className="clients-ticker">
            {[...Array(2)].map((_, trackIndex) => (
              <div key={`track-${trackIndex}`} className="clients-ticker-track">
                {dummyClients.map((client, i) => (
                  <div key={`${trackIndex}-${i}`} className="client-logo">
                    <img
                      src={client.imgLogo}
                      alt={`Cliente ${i + 1}`}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
