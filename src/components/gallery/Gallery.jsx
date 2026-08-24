import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import "./Gallery.css";
import { getImageUrl } from "../../utils/cloudinary";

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
    id: 9,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-1-_1_pho5rt.jpg",
    ),
    title: "GPS",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_40_2x_aajvzc.png",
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
    id: 15,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458245/GS-01_FACHADA_003_bvhag9.png",
    ),
    title: "GS01",
    size: "large",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:100,co_rgb:FF6B00/v1787458242/Recurso_29_3x_fikg9d.png",
    ),
  },
  {
    id: 3,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011484/DL5_lz0xql.png",
    ),
    title: "Dúplex Ventus",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012009/LOGO4_ncjsoc.png",
    ),
  },
  ,
  {
    id: 10,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-4-_1_zewgfs.jpg",
    ),
    title: "GPS",
    size: "large",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_40_2x_aajvzc.png",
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
    id: 17,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458712/7_upbvz9.png",
    ),
    title: "Proyecto Osadía",
    size: "small",
    logoClass: "gallery-logo-osadia",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:30,co_white/v1787458698/osadia_isologo_3x_ibaqnk.png",
    ),
  },
  {
    id: 11,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-3-_1_om3hbh.jpg",
    ),
    title: "GPS",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_40_2x_aajvzc.png",
    ),
  },
  {
    id: 14,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/1_l9ohbp.jpg",
    ),
    title: "Proyecto Osadía",
    size: "wide",
    logoClass: "gallery-logo-osadia",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:30,co_white/v1787458698/osadia_isologo_3x_ibaqnk.png",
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
    id: 12,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-8-_1_kltwkx.jpg",
    ),
    title: "GPS",
    size: "wide",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_40_2x_aajvzc.png",
    ),
  },
  {
    id: 8,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011455/DL2_v35as8.png",
    ),
    title: "Dúplex Ventus",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012009/LOGO4_ncjsoc.png",
    ),
  },
  {
    id: 13,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/2_ddpyfz.jpg",
    ),
    title: "Proyecto Osadía",
    size: "small",
    logoClass: "gallery-logo-osadia",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:30,co_white/v1787458698/osadia_isologo_3x_ibaqnk.png",
    ),
  },

  {
    id: 16,
    src: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458249/GS-01_INTERIOR_copia1_xfxk8y.png",
    ),
    title: "GS01",
    size: "small",
    logo: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:100,co_rgb:FF6B00/v1787458242/Recurso_29_3x_fikg9d.png",
    ),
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
