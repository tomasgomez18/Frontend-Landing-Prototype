import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  Home,
  Building2,
  MapPin,
  Image,
  Users,
  Trophy,
} from "lucide-react";
import "./Navbar.css";

export const Navbar = ({ isViewingProject, setIsViewingProject }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [isAtBottom, setIsAtBottom] = useState(false);

  const sections = useMemo(() => {
    if (isViewingProject) {
      return [
        { id: "inicio-back", label: "Inicio", icon: Home },
        { id: "proyecto", label: "Detalle", icon: Building2 },
        { id: "ubicacion", label: "Ubicación", icon: MapPin },
      ];
    }
    return [
      { id: "inicio", label: "Inicio", icon: Home },
      { id: "proyecto", label: "Proyectos", icon: Building2 },
      { id: "galeria", label: "Galería", icon: Image },
      { id: "nosotros", label: "Nosotros", icon: Users },
      { id: "showcase", label: "Terminados", icon: Trophy },
    ];
  }, [isViewingProject]);

  const sectionRefs = useRef({});

  useEffect(() => {
    sections.forEach(section => {
      const id = section.id === "inicio-back" ? "proyecto" : section.id;
      sectionRefs.current[section.id] = document.getElementById(id);
    });
  }, [sections]);

  const debounceTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      debounceTimeout.current = setTimeout(() => {
        setIsScrolled(window.scrollY > 100);

        // Detectar si el usuario llegó al final de la página (Footer).
        // Aumentamos a 200px para que se oculte apenas el Footer empieza a aparecer.
        const scrollPosition = window.innerHeight + window.scrollY;
        const documentHeight = document.documentElement.scrollHeight;
        if (scrollPosition >= documentHeight - 200) {
          setIsAtBottom(true);
        } else {
          setIsAtBottom(false);
        }

        const sectionElements = Object.entries(sectionRefs.current).map(([id, element]) => ({
          id,
          element,
        }));
        const currentSection = [...sectionElements]
          .reverse()
          .find(({ element }) => {
            if (element) {
              const rect = element.getBoundingClientRect();
              return rect.top <= window.innerHeight / 2 && rect.bottom >= 100;
            }
            return false;
          });
        if (currentSection) setActiveSection(currentSection.id);
      }, 150);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  const scrollToSection = (sectionId) => {
    if (sectionId === "inicio-back") {
      if (setIsViewingProject) setIsViewingProject(false);
      // Disparamos un evento global para forzar el cierre del detalle
      window.dispatchEvent(new Event("closeProjectView"));
      setTimeout(() => {
        if (window.lenis) {
          window.lenis.scrollTo("#inicio", {
            offset: 0,
            duration: 1,
            immediate: false,
          });
        } else {
          document
            .getElementById("inicio")
            ?.scrollIntoView({ behavior: "smooth" });
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 100);
      return;
    }

    if (window.lenis) {
      window.lenis.scrollTo(`#${sectionId}`, {
        offset: sectionId === "showcase" ? 60 : 0,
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
      <nav
        className={`nav-desktop nav-bottom ${isAtBottom ? "nav-hidden" : ""}`}
      >
        <div className="nav-container">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`nav-button ${isActive ? "active" : ""}`}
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
    </>
  );
};
