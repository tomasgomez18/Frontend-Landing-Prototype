import { useEffect, useRef, useState } from "react";
import { Award, Square, Building2, MapPin } from "lucide-react";
import "./Hero.css";

const AnimatedCounter = ({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  delay = 0,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;
    let timeoutId;
    const startAnimation = () => {
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };
      animationFrame = requestAnimationFrame(animate);
    };
    if (delay > 0) {
      timeoutId = setTimeout(startAnimation, delay);
    } else {
      startAnimation();
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, delay]);
  return (
    <>
      {prefix}
      {count}
      {suffix}
    </>
  );
};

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
  const scrollToSection = (sectionId) => {
    if (window.lenis) {
      window.lenis.scrollTo(`#${sectionId}`, { offset: 0, duration: 1 });
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
            Construimos{" "}
            <span className="hero-gradient-text">con visión </span>
            y desarrollamos <span className="hero-gradient-text">futuro </span>
          </h1>
          <p className="hero-description">
          Empresa especializada en proyectos comerciales y residenciales que combinan calidad constructiva, diseño funcional y una visión integral del entorno. Cuidamos cada detalle, desde la ingeniería inicial hasta la experiencia final.
          </p>
          <div className="hero-location">
            <MapPin size={18} color="#ffffff" />
            <span>Salta, Argentina</span>
          </div>
          <div className="hero-btns-wrapper">
            <button
              className="btn-main"
              onClick={() => scrollToSection("proyecto")}
              aria-label="Explorar portfolio"
            >
              Explorar Portfolio
            </button>
          </div>
        </div>
        {showInfoCard && (
          <div
            className="hero-info-card"
            aria-label="Estadísticas de la empresa"
          >
            <div className="info-item">
              <div className="info-icon-wrapper">
                <Award size={24} strokeWidth={1.5} />
              </div>
              <div className="info-text-wrapper">
                <span className="info-val">
                  <AnimatedCounter prefix="+ " end={20} delay={1200} />
                </span>
                <span className="info-lab">Años de Trayectoria</span>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon-wrapper">
                <Building2 size={24} strokeWidth={1.5} />
              </div>
              <div className="info-text-wrapper">
                <span className="info-val">
                  <AnimatedCounter prefix="+ " end={250} delay={1200} />
                </span>
            <span className="info-lab">Proyectos Entregados</span>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon-wrapper">
                <Square size={24} strokeWidth={1.5} />
              </div>
              <div className="info-text-wrapper">
                <span className="info-val">
                  <AnimatedCounter prefix="+ " end={450000} delay={1200} />
                </span>
            <span className="info-lab">Metros Cuadrados Construidos</span>
              </div>
            </div> 
          </div>
        )}
      </div>
      <div className="hero-scroll-line" aria-label="Indicador de scroll">
        <span>MOLCA DESARROLLADORA.</span>
        <div className="line"></div>
      </div>
    </section>
  );
};

export default Hero;
