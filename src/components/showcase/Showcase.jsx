import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getImageUrl } from "../../utils/cloudinary";
import "./Showcase.css";
import logo1 from '../../assets/clientes/1.png';
import logo2 from '../../assets/clientes/2.png';
import logo3 from '../../assets/clientes/3.png';
import logo4 from '../../assets/clientes/4.png';
import logo5 from '../../assets/clientes/5.png';
import logo6 from '../../assets/clientes/6.png';
import logo7 from '../../assets/clientes/7.png';
import logo8 from '../../assets/clientes/8.png';
import logo9 from '../../assets/clientes/9.png';
import logo10 from '../../assets/clientes/10.png';
import logo11 from '../../assets/clientes/11.png';
import logo12 from '../../assets/clientes/12.png';
import logo13 from '../../assets/clientes/13.png';
import logo14 from '../../assets/clientes/14.png';
import logo15 from '../../assets/clientes/15.png';
import logo16 from '../../assets/clientes/16.png';
import logo17 from '../../assets/clientes/17.png';
import logo18 from '../../assets/clientes/18.png';
import logo19 from '../../assets/clientes/19.png';
import logo20 from '../../assets/clientes/20.png';
import logo21 from '../../assets/clientes/21.png';
import logo22 from '../../assets/clientes/22.png';
import logo23 from '../../assets/clientes/23.png';
import logo24 from '../../assets/clientes/24.png';
import logo25 from '../../assets/clientes/25.png';
import logo26 from '../../assets/clientes/26.png';
import logo27 from '../../assets/clientes/27.png';
import logo28 from '../../assets/clientes/28.png';
import logo29 from '../../assets/clientes/29.png';
import logo30 from '../../assets/clientes/30.png';
import logo31 from '../../assets/clientes/31.png';
import logo32 from '../../assets/clientes/32.png';
import logo33 from '../../assets/clientes/33.png';
import logo34 from '../../assets/clientes/34.png';
import logo35 from '../../assets/clientes/35.png';

const projects = [
  {
    id: 1,
    title: "Jumbo",
    location: "Buenos Aires · Salta",
    category: "Supermercados",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776716571/IMG_4855_copia_1_kopdt6.jpg"),
  },
  {
    id: 2,
    title: "Aeropuerto Internacional",
    location: "Aeropuertos Argentina 2000, Salta",
    category: "Aeropuerto",
    info: "Remodelación",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717798/AEROPUERTO_-_6_syhzyl.jpg"),
  },
  {
    id: 3,
    title: "Banco Macro",
    location: "Salta · Suc. Pellegrini, Batalla de Salta · Jujuy Tilcara",
    category: "Banco",
    info: "Remodelación - Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717821/IMG_4783_copia_fncpvv.jpg"),
  },
  {
    id: 4,
    title: "UCASAL",
    location: "Universidad Católica de Salta",
    info: "Auditorio - Pileta olímpica - Laboratorio",
    category: "Universidad",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717842/WhatsApp_Image_2025-01-23_at_11.10.28_1_tyenbr.jpg"),
  },
  {
    id: 5,
    title: "YPF",
    location: "Combustibles del Norte · Las Lajitas, Salta",
    category: "Estación de Servicio",
    info: "Remodelación Total - Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717421/WhatsApp_Image_2024-06-28_at_15.46.50_2_r0adlw.jpg"),
  },
  {
    id: 6,
    title: "LMA Ganfeng Lithium",
    location: "Proyecto Mariana · Salar del Llullaillaco, Salta",
    category: "Minería de Litio y Energías Renovables",
    info: "Oficinas Modulares - Oficinas",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717761/20231205_104151_lb7r8a.jpg"),
  },
  {
    id: 7,
    title: "EASY Tucumán",
    location: "Cencosud · Tucumán",
    category: "Centro Comercial",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717399/mapa_ba_2_pnps5v.jpg"),
  },
  {
    id: 8,
    title: "Círculo Médico",
    location: "Salta",
    category: "Salud",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717886/WhatsApp_Image_2025-01-23_at_13.58.19_1_gfggtr.jpg"),
  },
  {
    id: 9,
    title: "Unión Industrial de Salta",
    location: "Sede Social - Salta",
    category: "Social",
    info: "Obra Nueva",
    img: getImageUrl("https://res.cloudinary.com/da1hje3a1/image/upload/v1776717761/20231205_104151_lb7r8a.jpg"),
  },
];

const dummyClients = [
{
  imgLogo: logo1,
},
{
  imgLogo: logo2,
},
{
  imgLogo: logo3,
},
{
  imgLogo: logo4,
},
{
  imgLogo: logo5,
},
{
  imgLogo: logo6,
},
{
  imgLogo: logo7,
},
{
  imgLogo: logo8,
},
{
  imgLogo: logo9,
},
{
  imgLogo: logo10,
},
{
  imgLogo: logo11,
},
{
  imgLogo: logo12,
},
{
  imgLogo: logo13,
},
{
  imgLogo: logo14,
},
{
  imgLogo: logo15,
},
{
  imgLogo: logo16,
},
{
  imgLogo: logo17,
},
{
  imgLogo: logo18,
},
{
  imgLogo: logo19,
},
{
  imgLogo: logo20,
},
{
  imgLogo: logo21,
},
{
  imgLogo: logo22,
},
{
  imgLogo: logo23,
},
{
  imgLogo: logo24,
},
{
  imgLogo: logo25,
},
{
  imgLogo: logo26,
},
{
  imgLogo: logo27,
},
{
  imgLogo: logo28,
},
{
  imgLogo: logo29,
},
{
  imgLogo: logo30,
},
{
  imgLogo: logo31,
},
{
  imgLogo: logo32,
},
{
  imgLogo: logo33,
},
{
  imgLogo: logo34,
},
{
  imgLogo: logo35,
},
];

export const Showcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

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
        <div className="coverflow-carousel-section" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
          <div className="coverflow-header">
            <span className="coverflow-tag">Proyectos Terminados</span>
            <h2 className="coverflow-section-title">Obras que <span>hablan por sí solas</span></h2>
          </div>

          <div className="coverflow-wrapper">
            <div className="coverflow-track">
              {projects.map((project, index) => {
                let position = "hidden";
                const total = projects.length;
                if (index === currentIndex) position = "active";
                else if (index === (currentIndex - 1 + total) % total) position = "prev";
                else if (index === (currentIndex + 1) % total) position = "next";
                else if (index === (currentIndex - 2 + total) % total) position = "prev2";
                else if (index === (currentIndex + 2) % total) position = "next2";

                return (
                  <div 
                    key={project.id} 
                    className={`coverflow-slide ${position}`}
                    onClick={() => position !== "active" && setCurrentIndex(index)}
                  >
                    <img src={project.img} alt={project.title} loading="lazy" decoding="async" />
                    <div className="coverflow-text-overlay">
                        <span className="coverflow-meta">{project.category} • {project.info}</span>
                        <h3 className="coverflow-project-title">{project.title}</h3>
                        <p className="coverflow-location">{project.location}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={prevSlide} className="coverflow-nav-btn prev" aria-label="Anterior"><ChevronLeft size={28} /></button>
            <button onClick={nextSlide} className="coverflow-nav-btn next" aria-label="Siguiente"><ChevronRight size={28} /></button>

            <div className="coverflow-indicators">
              {projects.map((_, idx) => (
                <button key={idx} className={`coverflow-dot ${idx === currentIndex ? "active" : ""}`} onClick={() => setCurrentIndex(idx)} aria-label={`Ir al proyecto ${idx + 1}`} />
              ))}
            </div>
            
          </div>
        </div>

        {/* Cinta de logos */}
        <div className="clients-ticker-wrapper">
          <p className="clients-ticker-title">Clientes que confían en nosotros</p>
          <div className="clients-ticker">
            {[...Array(2)].map((_, trackIndex) => (
              <div key={`track-${trackIndex}`} className="clients-ticker-track">
                {dummyClients.map((client, i) => (
                  <div key={`${trackIndex}-${i}`} className="client-logo">
                    <img src={client.imgLogo} alt={`Cliente ${i + 1}`} loading="lazy" decoding="async" />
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
