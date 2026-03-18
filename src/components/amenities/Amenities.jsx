import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Dumbbell, Utensils, Coffee, ShieldCheck, CarFront } from 'lucide-react';
import './Amenities.css';

const amenitiesList = [
  { id: 1, title: "Rooftop Pool", icon: <Waves />, img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1000" },
  { id: 2, title: "Fitness Center", icon: <Dumbbell />, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000" },
  { id: 3, title: "SUM & Parrillas", icon: <Utensils />, img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000" },
  { id: 4, title: "Coworking Space", icon: <Coffee />, img: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=1000" },
  { id: 5, title: "Seguridad 24/7", icon: <ShieldCheck />, img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1000" },
  { id: 6, title: "Parking Privado", icon: <CarFront />, img: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1000" },
];
export const Amenities = () => {
  return (
    <section id="amenidades" className="amenities-section">
      <div className="amenities-container">
        <div className="amenities-header">
          <span className="tag">Lifestyle</span>
          <h2 className="title">Espacios diseñados para el <span>confort</span></h2>
        </div>
        <div className="amenities-grid">
          {amenitiesList.map((item, index) => (
            <motion.div 
              key={item.id}
              className="amenity-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="amenity-img-wrapper">
                <img src={item.img} alt={item.title} />
                <div className="amenity-overlay">
                  <div className="amenity-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};