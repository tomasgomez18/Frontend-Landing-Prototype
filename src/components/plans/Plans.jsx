import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, FileText, BedDouble, Bath, Square, X } from "lucide-react";
import "./Plans.css";
import { unidades } from "../../utils/unidades";

export const Plans = () => {
  const [selected, setSelected] = useState(unidades[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="planos" className="planos-section">
        <div className="planos-container">
          <div className="planos-header">
            <span className="planos-tag">Arquitectura</span>
            <h2 className="planos-title">
              Plantas e <span>Inversión</span>
            </h2>
          </div>
          <div className="planos-tabs" role="tablist">
            {unidades.map((u) => (
              <button
                key={u.id}
                role="tab"
                aria-selected={selected.id === u.id}
                aria-controls={`panel-${u.id}`}
                className={`tab-btn ${selected.id === u.id ? "active" : ""}`}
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
                id={`panel-${selected.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="planos-content"
              >
                <div
                  className="plano-img-wrapper clickable-wrapper"
                  onClick={() => setIsModalOpen(true)}
                >
                  <img
                    src={selected.img}
                    alt={`Plano de ${selected.tipo}`}
                    loading="lazy"
                  />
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
                  <button
                    className="btn-view-image"
                    onClick={() => setIsModalOpen(true)}
                  >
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

      {/* Modal de Imagen a Pantalla Completa */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="plan-modal-backdrop"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="plan-modal-content"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="plan-modal-close"
              >
                <X size={32} />
              </button>
              <img
                src={selected.img}
                alt={`Plano Ampliado de ${selected.tipo}`}
                className="plan-modal-image"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Plans;
