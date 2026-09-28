import { useEffect, useRef, useState } from "react";
import { MapPin, FileText } from "lucide-react";
import { HeroInfoCard } from "../ui/HeroInfoCard";
import "./Hero.css";

export const Hero = ({
  variant = "default",
  showInfoCard = true,
  autoplayVideo = true,
}) => {
  const videoRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  useEffect(() => {
    if (videoRef.current && autoplayVideo) {
      videoRef.current.playbackRate = 0.75;
    }
  }, [autoplayVideo]);

  return (
    <section id="inicio" className={`hero-section hero-section--${variant}`}>
      <div className="hero-media">
        <video
          ref={videoRef}
          autoPlay={autoplayVideo}
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://res.cloudinary.com/da1hje3a1/video/upload/v1776717122/Dji_20240105122627_0006_D_ovr0g5.jpg"
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`hero-video ${isVideoLoaded ? "loaded" : ""}`}
        >
          <source
            src="https://res.cloudinary.com/da1hje3a1/video/upload/v1777491524/WhatsApp_Video_2026-04-29_at_4.36.38_PM_dintzc.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-top-logo-wrapper">
        <img
          src="/img/molca1.png"
          alt="Molca Desarrolladora"
          className="hero-brand-logo"
        />
      </div>
      <div className="hero-container">
        <div className="hero-content-box">
          <h1 className="hero-main-title">
            Construimos <span className="hero-gradient-text">con visión </span>y
            desarrollamos <span className="hero-gradient-text">futuro </span>
          </h1>
          <p className="hero-description">
            Empresa especializada en proyectos comerciales y residenciales que
            combinan calidad constructiva, diseño funcional y una visión
            integral del entorno. Cuidamos cada detalle, desde la ingeniería
            inicial hasta la experiencia final.
          </p>
          <div className="hero-location">
            <MapPin size={18} color="#ffffff" />
            <span>Salta, Argentina</span>
          </div>
          <div className="hero-btns-wrapper">
            <a
              href="/pdf/MOLCA-Brochure Institucional_2026_.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="detail-brochure-btn"
              aria-label="Ver Brochure"
              style={{ width: "fit-content" }}
            >
              <FileText size={18} /> Ver Brochure
            </a>
          </div>
        </div>
        {showInfoCard && <HeroInfoCard />}
      </div>
      <div className="hero-scroll-line" aria-label="Indicador de scroll">
        <span>MOLCA DESARROLLADORA.</span>
        <div className="line"></div>
      </div>
    </section>
  );
};

export default Hero;
