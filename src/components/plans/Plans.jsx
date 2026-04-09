import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, FileText, BedDouble, Bath, Square } from 'lucide-react';
import './Plans.css';

export const Plans = ({ data, projectName, brochureUrl }) => {
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    if (data && data.length > 0) {
      setSelected(data[0]);
    }
  }, [data]);
  if (!data || data.length === 0) {
    return <p>No hay planos disponibles para este proyecto.</p>;
  }
  if (!selected) return null;
  return (
    <div className="planos-content-wrapper">
      <div className="planos-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
        <span className="planos-tag">Detalles del Proyecto</span>
        <h2 className="planos-title">Unidades en <span>{projectName}</span></h2>
      </div>

      <div className="planos-tabs">
        {data.map((u) => (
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
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="planos-content"
          >
            <div className="plano-img-wrapper">
              <img src={selected.img} alt={selected.tipo} />
            </div>
            <div className="plano-specs">
              <h3>{selected.tipo}</h3>
              <p className="plano-desc">{selected.detalle}</p>
              <div className="specs-grid">
                <div className="spec-item">
                  <Square size={20} />
                  <div><span>Superficie</span><p>{selected.sup}</p></div>
                </div>
                <div className="spec-item">
                  <BedDouble size={20} />
                  <div><span>Ambientes</span><p>{selected.ambientes}</p></div>
                </div>
                <div className="spec-item">
                  <Bath size={20} />
                  <div><span>Baños</span><p>{selected.baños}</p></div>
                </div>
              </div>
              {brochureUrl ? (
                <a href={brochureUrl} download target="_blank" rel="noopener noreferrer" className="btn-brochure" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                  <FileText size={18} /> Descargar Brochure
                </a>
              ) : (
                <button className="btn-brochure" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                  <FileText size={18} /> Brochure no disponible
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Plans;