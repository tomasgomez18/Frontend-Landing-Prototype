import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Car } from 'lucide-react';
import './Location.css';

export const Location = ({ customData, isProjectView = false }) => {
  const defaultPoints = [
    { name: "Parque Avellaneda", time: "2 min", icon: <MapPin size={18}/> },
    { name: "Shopping del Jardín", time: "5 min", icon: <Car size={18}/> },
    { name: "Microcentro", time: "10 min", icon: <Clock size={18}/> }
  ];

  const defaultMap = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.1022202952467!2d-65.20932822415174!3d-26.83669619014521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225c0ec907106d%3A0x6331908d1324707!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar";
  const points = customData ? customData.points : defaultPoints;
  const mapUrl = customData ? customData.embedUrl : defaultMap;
  const defaultLink = "https://www.google.com/maps/place/San+Miguel+de+Tucum%C3%A1n";
  const mapLink = customData?.linkUrl || (customData ? mapUrl : defaultLink);

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'MapPin': return <MapPin size={18}/>;
      case 'Clock': return <Clock size={18}/>;
      case 'Car': return <Car size={18}/>;
      default: return <MapPin size={18}/>;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } },
  };

  return (
    <section id="ubicacion" className={`location-section ${isProjectView ? 'project-mode' : ''}`}>
      <div className="location-container">
        <motion.div 
          className="location-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.span variants={itemVariants} className="location-tag">Conectividad</motion.span>
          <motion.h2 variants={itemVariants} className="location-title">
            Ubicación <span>{isProjectView ? 'del Proyecto' : 'Privilegiada'}</span>
          </motion.h2>
          
          <motion.div variants={itemVariants} className="points-grid">
            {points.map((item, index) => (
              <motion.div 
                key={index} 
                className="point-card"
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="point-icon">{typeof item.icon === 'string' ? getIcon(item.icon) : item.icon}</div>
                <div className="point-text">
                  <h4>{item.name}</h4>
                  <span>{item.time} de distancia</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.a 
            variants={itemVariants}
            href={mapLink} 
            target="_blank"
            className="btn-google-maps"
            style={{ 
                marginTop: '2rem', 
                display: 'inline-flex', 
                backgroundColor: '#5B6327', 
                color: 'white', 
                padding: '12px 24px', 
                borderRadius: '5px', 
                textDecoration: 'none',
                fontWeight: 'bold'
            }}
          >
            Ver en Google Maps
          </motion.a>
        </motion.div>

        <motion.div 
          className="map-container"
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="map-frame">
            <iframe 
              src={mapUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;