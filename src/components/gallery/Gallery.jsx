import React, { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "./Gallery.css";
import { getImageUrl } from "../../utils/cloudinary";

// --- ARMA TU GALERÍA AQUÍ ---
// Ahora las imágenes vienen optimizadas directamente desde Cloudinary
// size puede ser: "large", "wide" o "small" para hacer el estilo revista.
const galleryImages = [
  {
    id: 1,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011686/EM5_sbohsd.jpg",
    ),
    title: "Edificio Mitre",
    size: "large",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011874/LOGO3_uxscee.png",
    ),
  },
  {
    id: 2,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011298/CR8_qagyii.webp",
    ),
    title: "Casas del Río",
    size: "wide",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012173/LOGO4_cvwbtm.png",
    ),
  },
  {
    id: 3,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011484/DL5_lz0xql.png",
    ),
    title: "Duplex Libertad",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012009/LOGO4_ncjsoc.png",
    ),
  },
  {
    id: 4,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012106/CR4_xiwqge.png",
    ),
    title: "Casas del Río",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012173/LOGO4_cvwbtm.png",
    ),
  },
  // --- Agregamos más imágenes para que el carrusel tenga contenido ---
  {
    id: 5,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011553/EM2_insew0.png",
    ),
    title: "Edificio Mitre",
    size: "large",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011874/LOGO3_uxscee.png",
    ),
  },
  {
    id: 6,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011707/EM6_xoi1rr.jpg",
    ),
    title: "Edificio Mitre",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011874/LOGO3_uxscee.png",
    ),
  },
  {
    id: 7,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011372/CR7_yg9gua.png",
    ),
    title: "Casas del Río",
    size: "wide",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012173/LOGO4_cvwbtm.png",
    ),
  },
  {
    id: 8,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011455/DL2_v35as8.png",
    ),
    title: "Duplex Libertad",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012009/LOGO4_ncjsoc.png",
    ),
  },
];

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const carouselRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      // Desplaza un ancho completo de la vista de la galería
      const scrollAmount = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // --- Efecto para el Auto-Scroll del Carrusel ---
  useEffect(() => {
    if (selectedImage || isHovered) return; // Pausar si el lightbox está abierto o el mouse está encima

    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        // Si llegó al final del carrusel, vuelve al principio. Si no, avanza.
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollCarousel(1);
        }
      }
    }, 4000); // 4000 ms = 4 segundos (puedes cambiar este número a tu gusto)

    return () => clearInterval(interval);
  }, [selectedImage, isHovered]);

  // Efecto para bloquear el scroll de la página cuando el modal está abierto
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("lightbox-active"); // Oculta el navbar
      if (window.lenis) window.lenis.stop(); // Detiene el smooth scroll
    } else {
      document.body.style.overflow = "unset";
      document.body.classList.remove("lightbox-active"); // Muestra el navbar
      if (window.lenis) window.lenis.start(); // Reactiva el smooth scroll
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.classList.remove("lightbox-active");
      if (window.lenis) window.lenis.start(); // Seguro por si el componente se desmonta
    };
  }, [selectedImage]);

  return (
    <section id="galeria" className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header">
          <span className="gallery-tag">Galería Exclusiva</span>
          <h2 className="gallery-title">
            Descubre <span>Nuestros Espacios</span>
          </h2>
        </div>

        <div
          className="gallery-carousel-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            className="carousel-nav-btn prev"
            onClick={() => scrollCarousel(-1)}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="gallery-grid" ref={carouselRef}>
            {galleryImages.map((img) => (
              <div
                key={img.id}
                className={`gallery-item ${img.size}`}
                onClick={() => setSelectedImage(img)}
              >
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="gallery-overlay">
                  {img.logo && (
                    <img
                      src={img.logo}
                      alt="Logo Proyecto"
                      className="gallery-project-logo"
                    />
                  )}
                  <p>{img.title}</p>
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

        {/* Lightbox con Marca de Agua */}
        {selectedImage && (
          <div className="lightbox">
            <button
              className="close-btn"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>

            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="lightbox-main-img"
            />
            <p className="lightbox-caption">{selectedImage.title}</p>

            {/* Marca de agua de la empresa Molca */}
            <img
              src="/img/molca1.png"
              alt="Molca Desarrolladora"
              className="lightbox-watermark"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
