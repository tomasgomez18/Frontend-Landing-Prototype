import React from "react";
import { Settings, Grid, Droplets, ThermometerSun } from "lucide-react";
import "./TechnicalSpecs.css";

const TechnicalSpecs = ({ themeClass }) => {
  return (
    <div className={`specs-container ${themeClass}`}>
      <h3 className="specs-main-title">
        Especificaciones <span>Técnicas</span>
      </h3>
      <div className="specs-grid-wrapper">
        <div className="spec-card">
          <div className="spec-icon">
            <Settings size={28} />
          </div>
          <h4>Aislación Premium</h4>
          <p>
            Carpintería de aluminio de alta prestación con DVH (Doble Vidrio
            Hermético).
          </p>
        </div>
        <div className="spec-card">
          <div className="spec-icon">
            <Grid size={28} />
          </div>
          <h4>Pisos y Revestimientos</h4>
          <p>
            Porcelanato y cerámicos de primera calidad en todos los ambientes.
          </p>
        </div>
        <div className="spec-card">
          <div className="spec-icon">
            <Droplets size={28} />
          </div>
          <h4>Mobiliario de Diseño</h4>
          <p>
            Muebles bajo mesada y placares en MDF con mesadas de granito
            natural.
          </p>
        </div>
        <div className="spec-card">
          <div className="spec-icon">
            <ThermometerSun size={28} />
          </div>
          <h4>Climatización</h4>
          <p>
            Preinstalación completa para aire acondicionado y calefacción
            optimizada.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecs;
