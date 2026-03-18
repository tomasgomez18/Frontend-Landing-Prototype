import React from 'react';
import './Hero.css';

export const Hero = () => {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-media">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-building-exterior-view-40673-large.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-container">
        <div className="hero-content-box">
          <div className="hero-badge">Proyectos Exclusivos</div>
          
          <h1 className="hero-main-title">
            Arquitectura que <br />
            <span>trasciende</span> el tiempo.
          </h1>
          <p className="hero-description">
            Desarrollamos espacios donde la innovación constructiva y el diseño de vanguardia se encuentran para crear tu próximo hogar en Tucumán.
          </p>
          <div className="hero-btns-wrapper">
            <button className="btn-main" onClick={() => document.getElementById('proyecto').scrollIntoView({behavior: 'smooth'})}>
              Explorar Portfolio
            </button>
            <button className="btn-link">
              Ver Ubicaciones
            </button>
          </div>
        </div>
        <div className="hero-info-card">
          <div className="info-item">
            <span className="info-val">+15</span>
            <span className="info-lab">Años de Trayectoria</span>
          </div>
          <div className="info-sep"></div>
          <div className="info-item">
            <span className="info-val">320</span>
            <span className="info-lab">Departamentos Entregados</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-line">
        <span>Scroll</span>
        <div className="line"></div>
      </div>
    </section>
  );
};
export default Hero;