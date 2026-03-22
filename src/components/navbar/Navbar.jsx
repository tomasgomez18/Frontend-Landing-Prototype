import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { sections } from "../../utils/navigation";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Detecta qué sección está pasando por el centro de la pantalla
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);
  const scrollToSection = (sectionId) => {
    if (window.lenis) {
      window.lenis.scrollTo(`#${sectionId}`, {
        offset: 0,
        duration: 1,
        immediate: false,
      });
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <nav className="nav-desktop nav-bottom">
        <div className="nav-container">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`nav-button ${isActive ? "active" : ""}`}
                aria-label={section.label}
              >
                <div className="icon-wrapper">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </div>
                <span className="nav-label">{section.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
