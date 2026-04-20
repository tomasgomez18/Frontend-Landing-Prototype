import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Building, Monitor, ShieldCheck, MapPin, HardHat, Rocket } from "lucide-react";
import "./About.css";

const pillars = [
  { icon: Building, title: "CONSTRUCTORA", desc: "Movimiento de suelos, hormigones, arquitectura, obras industriales y eléctricas. Rigor técnico y plazos." },
  { icon: Monitor, title: "DESARROLLADORA", desc: "Proyectos residenciales y comerciales desde la concepción hasta la entrega. Valor para inversores." },
  { icon: ShieldCheck, title: "CERTIFICADA ISO 9001", desc: "Sistema de gestión de calidad auditado por Bureau Veritas. Mejora continua garantizada." },
  { icon: MapPin, title: "PRESENCIA NACIONAL", desc: "Jujuy, Salta, Tucumán, Bs As, La Pampa, Corrientes, Stgo del Estero y Mendoza." },
];

const constructionServices = [
  { id: "01", title: "MOVIMIENTO DE SUELOS", desc: "Excavaciones, nivelaciones, rellenos, canales, hormigones civiles." },
  { id: "02", title: "HORMIGONES", desc: "Encofrados, armaduras y hormigonado de cualquier tipo de elemento." },
  { id: "03", title: "ARQUITECTURA", desc: "Construcción tradicional y sistema steel frame." },
  { id: "04", title: "OBRAS INDUSTRIALES", desc: "Estructuras metálicas, naves industriales y dirección de obras." },
  { id: "05", title: "OBRAS ELÉCTRICAS", desc: "Subestaciones, paneles solares, transformadores y monitorización." },
];

const devServices = [
  { title: "PROYECTOS EN POZO", desc: "Inversión accesible con alta valorización. Financiación disponible." },
  { title: "RESIDENCIAL", desc: "Casas, dúplex y edificios en altura con respaldo constructivo propio." },
  { title: "COMERCIAL E INDUSTRIAL", desc: "Locales, depósitos y planta libre para empresas que buscan crecer." },
  { title: "GESTIÓN INTEGRAL", desc: "Administración propia y acompañamiento en cada etapa del desarrollo." },
  { title: "TERMINACIONES", desc: "Carpintería DVH, porcelanato y detalles de primera línea." },
];

const allServices = [...constructionServices, ...devServices];

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="nosotros" className="about-section">
      {/* SECCIÓN SUPERIOR: PILARES */}
      <div className="about-top-container">
        <motion.div 
          className="about-intro"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <span className="about-tag">Quiénes Somos</span>
          <h2 className="about-main-title">UNA EMPRESA QUE <br /><span>construye confianza</span></h2>
          <div className="title-underline"></div>
          <p className="about-p">
            En MOLCA ejecutamos desarrollos sólidos y eficientes, cuidando cada detalle del proceso: desde el diseño hasta la experiencia final de quienes eligen vivir o trabajar en nuestros proyectos.
          </p>
          <p className="about-p">
            Nuestra huella se extiende desde el norte hasta el centro del país, dejando compromiso y conocimiento del territorio.
          </p>
        </motion.div>

        <div className="about-pillars-grid">
          {pillars.map((p, i) => (
            <div key={i} className="pillar-card">
              <div className="pillar-icon"><p.icon size={20} strokeWidth={1.5} /></div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECCIÓN INFERIOR: ÁREAS MODERNAS EN CARDS */}
      <div className="about-areas-modern">
        <div className="area-modern-header">
          <span className="area-modern-tag">Nuestras Áreas</span>
          <h3 className="area-modern-title">Constructora & Desarrolladora</h3>
          <p className="area-modern-desc">
            Fusionamos la ejecución de obras con rigor técnico y el desarrollo de proyectos integrales, asegurando calidad, plazos precisos y propuestas de alto valor para inversores y compradores.
          </p>
        </div>
        
        <div className="services-ticker-wrapper">
          <div className="services-ticker">
            <div className="services-ticker-track">
              {allServices.map((s, i) => (
                <div key={`a-${i}`} className="modern-service-card">
                  <div className="card-accent-line"></div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="services-ticker-track">
              {allServices.map((s, i) => (
                <div key={`b-${i}`} className="modern-service-card">
                  <div className="card-accent-line"></div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};