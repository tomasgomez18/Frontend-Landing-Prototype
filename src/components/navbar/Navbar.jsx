import React, { useState, useEffect } from 'react';
import { Home, Building2, MapPin, Sparkles, LayoutGrid, Image, Mail, Menu, X } from 'lucide-react';
import "./Navbar.css";

const sections = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'proyecto', label: 'Proyecto', icon: Building2 },
  { id: 'ubicacion', label: 'Ubicación', icon: MapPin },
  { id: 'amenidades', label: 'Amenidades', icon: Sparkles },
  { id: 'planos', label: 'Planos', icon: LayoutGrid },
  { id: 'galeria', label: 'Galería', icon: Image },
  { id: 'contacto', label: 'Contacto', icon: Mail },
];
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      const sectionElements = sections.map(section => ({
        id: section.id,
        element: document.getElementById(section.id),
      }));
      const currentSection = [...sectionElements].reverse().find(({ element }) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= window.innerHeight / 2 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection.id);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (sectionId) => {
  if (window.lenis) {
    window.lenis.scrollTo(`#${sectionId}`, {
      offset: 0,
      duration: 1,    
      immediate: false,
    });
      setIsMobileMenuOpen(false);
  } else {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <>
      <nav className={`nav-desktop ${isScrolled ? 'nav-side' : 'nav-top'}`}>
        <div className="nav-container">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`nav-button ${isActive ? 'active' : ''}`}
              >
                <div className="icon-wrapper">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span className="nav-label">{section.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      <nav className="nav-mobile">
        <div className="nav-mobile-header">
          <span className="brand">VISTA</span>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="menu-toggle">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div className={`nav-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`mobile-button ${activeSection === section.id ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};