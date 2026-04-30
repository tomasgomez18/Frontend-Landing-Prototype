import { useState, useEffect, memo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./TipologiaCarousel.css";

const TipologiaCarousel = ({ images = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cuando las imágenes cambian (al cambiar de tipología), reseteamos el carrusel a la primera foto.
  useEffect(() => {
    setCurrentIndex(0);
  }, [images]);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const getSlideClass = (index) => {
    if (index === currentIndex) return "active";

    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;

    if (index === prevIndex) return "prev";
    if (index === nextIndex) return "next";

    return "";
  };

  if (!images || images.length === 0) {
    return (
      <div className="tipologia-carousel-container">
        <p>No hay imágenes para esta tipología.</p>
      </div>
    );
  }

  return (
    <div className="tipologia-carousel-container">
      <div className="tipologia-carousel-track">
        {images.map((image, index) => (
          <div
            key={index}
            className={`tipologia-slide ${getSlideClass(index)}`}
            onClick={() => {
              if (getSlideClass(index) === "prev") goToPrevious();
              if (getSlideClass(index) === "next") goToNext();
            }}
          >
            <img src={image} alt={`Vista ${index + 1}`} />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            className="tipologia-nav-btn prev"
            onClick={goToPrevious}
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            className="tipologia-nav-btn next"
            onClick={goToNext}
            aria-label="Siguiente imagen"
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}
    </div>
  );
};

export default memo(TipologiaCarousel);
