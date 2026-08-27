import { useEffect, useState } from "react";
import { Award, Square, Building2 } from "lucide-react";
import "./HeroInfoCard.css";

// Contador animado de estadísticas (usado por HeroInfoCard y por las
// tarjetas de stats de cada proyecto en Projects.jsx)
export const AnimatedCounter = ({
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
      {count.toLocaleString("es-AR")}
      {suffix}
    </>
  );
};

// Tarjeta de estadísticas genérica de MOLCA (Hero y proyectos)
export const HeroInfoCard = () => {
  return (
    <div className="hero-info-card" aria-label="Estadísticas de la empresa">
      <div className="info-item">
        <div className="info-icon-wrapper">
          <Award size={24} strokeWidth={1.5} />
        </div>
        <div className="info-text-wrapper">
          <span className="info-val">
            <AnimatedCounter prefix="+ " end={20} delay={1200} />
          </span>
          <span className="info-lab">Años de experiencia</span>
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
          <span className="info-lab">Proyectos Ejecutados</span>
        </div>
      </div>
      <div className="info-item">
        <div className="info-icon-wrapper">
          <Square size={24} strokeWidth={1.5} />
        </div>
        <div className="info-text-wrapper">
          <span className="info-val">
            <AnimatedCounter prefix="+ " end={450} suffix="k" delay={1200} />
          </span>
          <span className="info-lab">m² Construidos</span>
        </div>
      </div>
    </div>
  );
};

export default HeroInfoCard;