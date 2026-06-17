import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getImageUrl } from "../../utils/cloudinary";
import "./Showcase.css";

const logoModules = import.meta.glob("../../assets/clientes/*.png", {
  eager: true,
});

const sortedLogos = Object.entries(logoModules)
  .sort(([pathA], [pathB]) => {
    const numA = parseInt(pathA.match(/(\d+)\.png$/)?.[1] || 0, 10);
    const numB = parseInt(pathB.match(/(\d+)\.png$/)?.[1] || 0, 10);
    return numA - numB;
  })
  .map(([, module]) => module.default);

const dummyClients = sortedLogos.map((logo) => ({ imgLogo: logo }));

const projects = [
  {
    id: 1,
    title: "Jumbo",
    location: "Salta - San Lorenzo",
    category: "Supermercados",
    info: "Obra Nueva",
    area: "2.200 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1776716571/IMG_4855_copia_1_kopdt6.jpg",
    ),
  },
  {
    id: 2,
    title: "Aeropuerto Internacional",
    location: "Aeropuertos Argentina 2000, Salta",
    category: "Aeropuerto",
    info: "Remodelación",
    area: "10.300 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994475/AEROP_wygalz.png",
    ),
  },
  {
    id: 3,
    title: "Banco Macro",
    location: "Salta - Suc. Batalla de Salta",
    category: "Banco",
    info: "Obra Nueva",
    area: "1.200 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994474/MACRO_rtpozs.png",
    ),
  },
  {
    id: 4,
    title: "UCASAL",
    location: "Salta",
    info: "Obra nueva Auditorio y Esc. de Música",
    category: "Universidad",
    area: "3.112 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994474/UCASAL_qswigs.png",
    ),
  },
  {
    id: 5,
    title: "YPF",
    location: "Las Lajitas, Salta",
    category: "Estación de Servicio",
    info: "Remodelación Total - Obra Nueva",
    area: "8.000 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994475/ypf_nsj1if.png",
    ),
  },
  {
    id: 6,
    title: "LMA Ganfeng Lithium",
    location: "Salta - Salar del Lullaillaco",
    category: "",
    info: "Edificio de Seguridad, Oficina de Topografía, Oficina de RRHH, Edificio de Camiones y Oficinas modulares.",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994473/LMA_Ganfeng_Lithium_dpycgx.png",
    ),
  },
  {
    id: 7,
    title: "VEA",
    location: "Salta - Ciudad Judicial",
    category: "Supermercado",
    info: "Obra Nueva",
    area: "6.500 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994474/vea_rqwbc0.png",
    ),
  },
  {
    id: 8,
    title: "Banco ICBC",
    location: "Salta - Suc. Centro",
    category: "Banco",
    info: "Remodelacion Total",
    area: "1.000 m²",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994473/ICBC_babwky.png",
    ),
  },
  {
    id: 9,
    title: "Petroandina Minería",
    location: "Salta - San Antonio de los Cobres",
    category: "Social",
    info: "Red Contra Incendio (RCI)",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994473/petroandiina_owekrz.png",
    ),
  },
  {
    id: 10,
    title: "Casa en Altos de San Lorenzo",
    location: "Villa San Lorenzo - Salta",
    category: "",
    info: "",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1780518953/Casa_Gerala.jpg_ktx07v.jpg",
    ),
  },
  {
    id: 11,
    title: "Casa en Cafayate",
    location: "",
    category: "",
    info: "",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1780518970/Casa_en_Cafayate.jpg_rswkmg.jpg",
    ),
  },
  {
    id: 12,
    title: "Consultorios Zeman-Bardeci",
    location: "",
    category: "",
    info: "",
    img: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1780518995/consultorios_Zeman-Bardeci__ywguas.png",
    ),
  },
];

export const Showcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const sectionRef = useRef(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isHovered || !isSectionVisible) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [isHovered, isSectionVisible, nextSlide]);

  return (
    <section
      id="showcase"
      className={`showcase-section${isSectionVisible ? " visible" : ""}`}
      ref={sectionRef}
    >
      <div className="showcase-container">
        {/* Carrusel Coverflow (Cartas 3D solapadas) */}
        <div
          className="coverflow-carousel-section"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="coverflow-header">
            <h2 className="coverflow-section-title">
              Obras que <span>hablan por sí solas</span>
            </h2>
          </div>

          <div className="coverflow-wrapper">
            <div className="coverflow-track">
              {(() => {
                const total = projects.length;
                return projects.map((project, index) => {
                  let position = "hidden";
                  if (index === currentIndex) position = "active";
                  else if (index === (currentIndex - 1 + total) % total)
                    position = "prev";
                  else if (index === (currentIndex + 1) % total)
                    position = "next";
                  else if (index === (currentIndex - 2 + total) % total)
                    position = "prev2";
                  else if (index === (currentIndex + 2) % total)
                    position = "next2";

                  const isSlideVisible = position !== "hidden";
                  return (
                    <div
                      key={project.id}
                      className={`coverflow-slide ${position}`}
                      onClick={() =>
                        position !== "active" && setCurrentIndex(index)
                      }
                      style={{
                        willChange: isSlideVisible
                          ? "transform, opacity, z-index"
                          : "auto",
                      }}
                    >
                      {isSlideVisible ? (
                        <>
                          <img
                            src={project.img}
                            alt={project.title}
                            loading={position === "active" ? "eager" : "lazy"}
                            fetchPriority={
                              position === "active" ? "high" : "auto"
                            }
                            decoding="async"
                          />
                          <div className="coverflow-text-overlay">
                            <span className="coverflow-meta">
                              {[project.category, project.info, project.area]
                                .filter(Boolean)
                                .join(" • ")}
                            </span>
                            <h3 className="coverflow-project-title">
                              {project.title}
                            </h3>
                            <p className="coverflow-location">
                              {project.location}
                            </p>
                          </div>
                        </>
                      ) : null}
                    </div>
                  );
                });
              })()}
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

        {/* Sección de Clientes */}
        <div className="clients-section-wrapper">
          <h2 className="clients-section-title">
            Clientes que <span>confían en nosotros</span>
          </h2>
          <div className="clients-grid">
            {dummyClients.map((client, i) => (
              <div key={i} className="client-card">
                <img
                  src={client.imgLogo}
                  alt={`Cliente ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
