import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, BedDouble, Bath, Square } from "lucide-react";
import "./Plans.css";

export const Plans = ({ data, projectName, brochureUrl, carouselImages }) => {
  const [selected, setSelected] = useState(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (data && data.length > 0) {
      setSelected(data[0]);
    }
  }, [data]);

  // --- LÓGICA DEL CARRUSEL AUTOMÁTICO ---
  useEffect(() => {
    if (!carouselImages || carouselImages.length === 0) return;
    if (isHovered) return; // Pausa el carrusel si el mouse está encima

    const interval = setInterval(() => {
      setCurrentImgIndex(
        (prevIndex) => (prevIndex + 1) % carouselImages.length,
      );
    }, 3500); // 3500 ms = 3.5 segundos

    return () => clearInterval(interval);
  }, [carouselImages, isHovered]);

  if (!data || data.length === 0 || !selected) return null;

  return (
    <div className="planos-content-wrapper">
      <div
        className="planos-header"
        style={{ textAlign: "left", marginBottom: "2rem" }}
      >
        <span className="planos-tag">Detalles del Proyecto</span>
        <h2 className="planos-title">
          Unidades en <span>{projectName}</span>
        </h2>
      </div>

      <div className="planos-tabs">
        {data.map((u) => (
          <button
            key={u.id}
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
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="planos-content"
          >
            <div
              className="plano-img-wrapper"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <AnimatePresence>
                <motion.img
                  key={currentImgIndex}
                  src={
                    carouselImages
                      ? carouselImages[currentImgIndex]
                      : selected.img
                  }
                  alt={selected.tipo}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  style={{
                    position: carouselImages ? "absolute" : "relative",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    top: 0,
                    left: 0,
                  }}
                />
              </AnimatePresence>

              {carouselImages && carouselImages.length > 1 && (
                <div className="carousel-indicators">
                  {carouselImages.map((_, idx) => (
                    <button
                      key={idx}
                      className={`carousel-dot ${idx === currentImgIndex ? "active" : ""}`}
                      onClick={() => setCurrentImgIndex(idx)}
                      aria-label={`Ir a imagen ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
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
                    <span>Dormitorios</span>
                    <p>{selected.dormitorios}</p>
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

              {brochureUrl ? (
                <a
                  href={brochureUrl}
                  download
                  className="btn-brochure"
                  style={{ textDecoration: "none" }}
                >
                  <FileText size={18} /> Descargar Brochure
                </a>
              ) : (
                <button
                  className="btn-brochure"
                  disabled
                  style={{ opacity: 0.5 }}
                >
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
