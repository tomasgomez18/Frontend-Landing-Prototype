import React from "react";
import "./Footer.css";

export const Footer = () => {
  // Obtenemos el año actual automáticamente para que nunca quede desactualizado
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <img
          src="/img/molca1.png"
          alt="Molca Desarrolladora"
          className="footer-logo"
          loading="lazy"
          decoding="async"
        />
        <div className="footer-texts">
          <p className="footer-copyright">
            &copy; {currentYear} Molca Desarrolladora. Todos los derechos
            reservados.
          </p>
          <p className="footer-developer">
            Desarrollo Web by <span>NexusCode</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
