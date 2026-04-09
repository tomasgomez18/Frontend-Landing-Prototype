import React, { useEffect, useRef, useState } from 'react';
import { Award, Square, Building2 } from 'lucide-react';
import './Hero.css';

const AnimatedCounter = ({ end, duration = 2000, prefix = "", suffix = "", delay = 0 }) => {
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
  return <>{prefix}{count}{suffix}</>;
};
export const Hero = ({ 
  variant = 'default',
  showInfoCard = true,
  autoplayVideo = true 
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
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  return (
    <section 
      id="inicio" 
      className={`hero-section hero-section--${variant}`}
    >
      <div className="hero-media">
        {!isVideoLoaded && (
          <div className="hero-image-placeholder">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" 
              alt="Preview" 
              className="hero-preview-image"
              loading="eager"
            />
          </div>
        )}
        <video
          ref={videoRef}
          autoPlay={autoplayVideo}
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070"
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`hero-video ${isVideoLoaded ? 'loaded' : ''}`}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-building-exterior-view-40673-large.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-container">
        <div className="hero-content-box">
          <div className="hero-badge">
            <span className="hero-badge-text">Proyectos Exclusivos</span>
          </div>
          <h1 className="hero-main-title">
            Arquitectura que <br />
            <span className="hero-gradient-text">trasciende</span> el tiempo.
          </h1>
          <p className="hero-description">
            Desarrollamos espacios donde la innovación constructiva y el diseño de vanguardia 
            se encuentran para crear tu próximo hogar en Tucumán.
          </p>
          <div className="hero-btns-wrapper">
            <button 
              className="btn-main"
              onClick={() => scrollToSection('proyecto')}
              aria-label="Explorar portfolio"
            >
              Explorar Portfolio
            </button>
            <button 
              className="btn-link"
              onClick={() => scrollToSection('ubicacion')}
              aria-label="Ver ubicaciones"
            >
              Ver Ubicaciones
            </button>
          </div>
        </div>
        {showInfoCard && (
          <div className="hero-info-card" aria-label="Estadísticas de la empresa" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-start' }}>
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
                <span className="info-lab">Proyectos entregados</span>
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
                <span className="info-lab">Metros cuadrados entregados</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="hero-scroll-line" aria-label="Indicador de scroll">
        <span>MOLCA DESAROLLADORA.</span>
        <div className="line"></div>
      </div>
    </section>
  ); 
};

export default Hero;