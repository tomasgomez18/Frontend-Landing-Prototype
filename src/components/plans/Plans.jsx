import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, FileText, BedDouble, Bath, Square } from 'lucide-react';
import './Plans.css';

const unidades = [
  {
    id: 1,
    tipo: "1 Dormitorio",
    sup: "54m²",
    ambientes: "2",
    baños: "1",
    img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1000", // Reemplazar por plano real
    detalle: "Ideal para inversión o primera vivienda. Balcón corrido con vista al parque."
  },
  {
    id: 2,
    tipo: "2 Dormitorios",
    sup: "88m²",
    ambientes: "3",
    baños: "2",
    img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1000", // Reemplazar por plano real
    detalle: "Unidad premium con suite principal y vestidor. Amplio living comedor."
  }
];
export const Plans = () => {
  const [selected, setSelected] = useState(unidades[0]);
  return (
    <section id="planos" className="planos-section">
      <div className="planos-container">
        
        <div className="planos-header">
          <span className="planos-tag">Arquitectura</span>
          <h2 className="planos-title">Plantas e <span>Inversión</span></h2>
        </div>
        <div className="planos-tabs">
          {unidades.map((u) => (
            <button 
              key={u.id}
              className={`tab-btn ${selected.id === u.id ? 'active' : ''}`}
              onClick={() => setSelected(u)}
            >
              {u.tipo}
            </button>
          ))}
        </div>
        <div className="planos-viewer">
          <AnimatePresence mode="wait">
            <motion.div 
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="planos-content"
            >
              {/* Lado Imagen con Zoom Hover */}
              <div className="plano-img-wrapper">
                <img src={selected.img} alt={selected.tipo} />
                <div className="img-overlay">
                  <Maximize2 size={24} />
                  <span>Click para ampliar</span>
                </div>
              </div>
              <div className="plano-specs">
                <h3>{selected.tipo}</h3>
                <p className="plano-desc">{selected.detalle}</p>
                <div className="specs-grid">
                  <div className="spec-item">
                    <Square size={20} />
                    <div>
                      <span>Superficie</span>
                      <p>{selected.sup}</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <BedDouble size={20} />
                    <div>
                      <span>Ambientes</span>
                      <p>{selected.ambientes}</p>
                    </div>
                  </div>
                  <div className="spec-item">
                    <Bath size={20} />
                    <div>
                      <span>Baños</span>
                      <p>{selected.baños}</p>
                    </div>
                  </div>
                </div>
                <button className="btn-view-image">
                  <Maximize2 size={18} />
                  Ver Imagen del Plano
                </button>
                <button className="btn-brochure">
                  <FileText size={18} />
                  Descargar Brochure PDF
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Plans;