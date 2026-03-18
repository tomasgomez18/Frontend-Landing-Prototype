import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Car } from 'lucide-react';
import './Location.css';

export const Location = () => {
  const points = [
    { name: "Parque Avellaneda", time: "2 min", icon: <MapPin size={18}/> },
    { name: "Shopping del Jardín", time: "5 min", icon: <Car size={18}/> },
    { name: "Microcentro", time: "10 min", icon: <Clock size={18}/> },
    { name: "Yerba Buena", time: "15 min", icon: <Car size={18}/> }
  ];

  return (
    <section id="ubicacion" className="location-section">
      <div className="location-container">
        
        {/* Lado texto e info */}
        <motion.div 
          className="location-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="location-tag">Conectividad</span>
          <h2 className="location-title">Ubicación <span>Privilegiada</span></h2>
          <p className="location-description">
            En el epicentro del crecimiento urbano de Tucumán. Un punto estratégico que combina la serenidad de un entorno residencial con el acceso inmediato a los principales centros comerciales y recreativos.
          </p>

          <div className="points-grid">
            {points.map((item, index) => (
              <div key={index} className="point-card">
                <div className="point-icon">{item.icon}</div>
                <div className="point-text">
                  <h4>{item.name}</h4>
                  <span>{item.time} de distancia</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Lado Mapa */}
        <motion.div 
          className="map-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="map-frame">
            {/* Iframe de ejemplo - Reemplazalo por el link de la ubicación real de tu cliente */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.1022202952467!2d-65.20932822415174!3d-26.83669619014521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225c0ec907106d%3A0x6331908d1324707!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
            <div className="map-overlay"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Location;