import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import "./Gallery.css";

/**
 * CONFIGURACIÓN DE IMÁGENES
 * Reemplaza este array con tus propias imágenes.
 * Cada objeto acepta:
 * - id: único (number|string)
 * - src: URL directa de la imagen (string)
 * - title: texto que aparece en overlay y lightbox
 * - size: "large" | "wide" | "small" (afecta ancho inicial en acordeón)
 * - logo: URL opcional de logo del proyecto
 * - logoClass: clase CSS extra para el logo (opcional)
 */
const galleryImages = [
  {
    id: 1,
    src: "https://via.placeholder.com/1200x800/0f3b62/ffffff?text=Imagen+1",
    title: "Proyecto Uno",
    size: "large",
    logo: "https://via.placeholder.com/120x45/ffffff/0f3b62?text=Logo",
  },
  {
    id: 2,
    src: "https://via.placeholder.com/1200x800/1a4a7a/ffffff?text=Imagen+2",
    title: "Proyecto Dos",
    size: "wide",
    logo: "https://via.placeholder.com/120x45/ffffff/1a4a7a?text=Logo",
  },
  {
    id: 3,
    src: "https://via.placeholder.com/1200x800/2563a0/ffffff?text=Imagen+3",
    title: "Proyecto Tres",
    size: "small",
    logo: "https://via.placeholder.com/120x45/ffffff/2563a0?text=Logo",
  },
  {
    id: 4,
    src: "https://via.placeholder.com/1200x800/3b82f6/ffffff?text=Imagen+4",
    title: "Proyecto Cuatro",
    size: "large",
    logo: "https://via.placeholder.com/120x45/ffffff/3b82f6?text=Logo",
  },
  {
    id: 5,
    src: "https://via.placeholder.com/1200x800/60a5fa/ffffff?text=Imagen+5",
    title: "Proyecto Cinco",
    size: "small",
    logo: "https://via.placeholder.com/120x45/ffffff/60a5fa?text=Logo",
  },
  {
    id: 6,
    src: "https://via.placeholder.com/1200x800/93c5fd/ffffff?text=Imagen+6",
    title: "Proyecto Seis",
    size: "wide",
    logo: "https://via.placeholder.com/120x45/ffffff/93c5fd?text=Logo",
  },
];

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const sectionRef = useRef(null);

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
    if (selectedImage || isHovered || !isSectionVisible) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [selectedImage, isHovered, isSectionVisible]);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("lightbox-active");
    } else {
      document.body.style.overflow = "unset";
      document.body.classList.remove("lightbox-active");
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.classList.remove("lightbox-active");
    };
  }, [selectedImage]);

  return (
    <section id="galeria" className="gallery-section">
      <div className="gallery-container" ref={sectionRef}>
        <div className="gallery-header">
          <h2 className="gallery-title">
            Descubre <span>Nuestros Espacios</span>
          </h2>
        </div>

        <div
          className="gallery-accordion"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {galleryImages.map((img, index) => (
            <div
              key={img.id}
              className={`gallery-accordion-item ${activeIndex === index ? "active" : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setSelectedImage(img)}
            >
              <img src={img.src} alt={img.title} loading="lazy" />
              <div className="gallery-overlay">
                {img.logo && (
                  <img
                    src={img.logo}
                    alt="Logo Proyecto"
                    className={`gallery-project-logo ${img.logoClass || ""}`}
                  />
                )}
                <div className="gallery-text-content">
                  <p>{img.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="lightbox">
            <button
              className="close-btn"
              onClick={() => setSelectedImage(null)}
              aria-label="Cerrar"
            >
              <X size={24} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="lightbox-main-img"
            />
            <p className="lightbox-caption">{selectedImage.title}</p>
            <img
              src="/img/molca1.png"
              alt="Watermark"
              className="lightbox-watermark"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
