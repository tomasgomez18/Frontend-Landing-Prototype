import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize } from 'lucide-react';
import './Gallery.css';

const images = [
  { id: 1, url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Fachada Principal", size: "large" },
  { id: 2, url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Living y Comedor", size: "small" },
  { id: 3, url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Cocina Comedor", size: "small" },
  { id: 4, url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Dormitorio Suite", size: "wide" },
  { id: 5, url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Baño Principal", size: "small" },
  { id: 6, url: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Terrazas y Vistas", size: "large" },
  { id: 7, url: "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Lobby y Recepción", size: "small" },
  { id: 8, url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Piscina Exterior", size: "small" },
  { id: 9, url: "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", title: "Espacios Comunes", size: "small" },
];
export const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  return (
    <section id="galeria" className="gallery-section">
      <div className="gallery-container">
        
        <div className="gallery-header">
          <span className="gallery-tag">Visuales</span>
          <h2 className="gallery-title">Galería <span>Exclusiva</span></h2>
        </div>
        <div className="gallery-grid">
          {images.map((img, index) => (
            <motion.div 
              key={img.id}
              className={`gallery-item ${img.size}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "50px" }}
              onClick={() => setSelectedImg(img)}
            >
              <img src={img.url} alt={img.title} />
              <div className="gallery-overlay">
                <Maximize color="white" size={32} strokeWidth={1} />
                <p>{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <AnimatePresence>
          {selectedImg && (
            <motion.div 
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              onClick={() => setSelectedImg(null)}
            >
              <button className="close-btn"><X size={40} /></button>
              <motion.img 
                src={selectedImg.url}
                alt={selectedImg.title}
                initial={{ scale: 0.8, y: 50, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 300 } }}
                exit={{ y: 50, opacity: 0 }}
              />
              <p className="lightbox-caption">{selectedImg.title}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};