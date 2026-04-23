import React from "react";
import { motion } from "motion/react";
import { Building, Monitor, ShieldCheck, MapPin, Hammer, Building2 } from "lucide-react";
import "./About.css";

const pillars = [
  { icon: Building, title: "CONSTRUCTORA", desc: "Movimiento de suelos, hormigones, arquitectura, obras industriales y eléctricas. Rigor técnico y plazos." },
  { icon: Monitor, title: "DESARROLLADORA", desc: "Proyectos residenciales y comerciales desde la concepción hasta la entrega. Valor para inversores." },
  { icon: ShieldCheck, title: "CERTIFICADA ISO 9001", desc: "Sistema de gestión de calidad auditado por Bureau Veritas. Mejora continua garantizada." },
  { icon: MapPin, title: "PRESENCIA NACIONAL", desc: "Jujuy, Salta, Tucumán, Buenos Aires, La Pampa, Corrientes, Santiago del Estero y Mendoza." },
];

const constructionServices = [
  { id: "01", title: "MOVIMIENTO DE SUELOS", desc: "Excavaciones, nivelaciones, rellenos, terraplenes, defensas, gaviones, canales, hormigones civiles." },
  { id: "02", title: "HORMIGONES", desc: "Encofrados, armaduras y hormigonado de cualquier tipo de elemento y calidad de hormigón." },
  { id: "03", title: "ARQUITECTURA", desc: "Construcción tradicional y sistema steel frame." },
  { id: "04", title: "OBRAS INDUSTRIALES Y METALÚRGICAS", desc: "Estructuras metálicas, naves industriales, documentación técnica y dirección de obras." },
  { id: "05", title: "OBRAS ELÉCTRICAS", desc: "Subestaciones, paneles solares, inversores, transformadores y sistemas de monitoreo." },
];

const devServices = [
  { title: "PROYECTOS EN POZO", desc: "Inversión accesible con alta valorización. Financiación y opciones de pago disponibles." },
  { title: "RESIDENCIAL", desc: "Casas, dúplex y edificios en altura. Primera vivienda o inversión con respaldo constructivo propio." },
  { title: "COMERCIAL E INDUSTRIAL", desc: "Locales, depósitos y planta libre. Infraestructura para empresas que buscan operar y crecer." },
  { title: "GESTIÓN INTEGRAL", desc: "Administración propia, expensas accesibles y acompañamiento en cada etapa del desarrollo." },
  { title: "TERMINACIONES DE CALIDAD", desc: "Carpintería de aluminio con DVH, porcelanato, mesadas de granito, artefactos de primera línea." },
];

export const About = () => {
  return (
    <section id="nosotros" className="about-section">
      {/* SECCIÓN SUPERIOR: PILARES */}
      <div className="about-top-container">
        <motion.div 
          className="about-intro"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="about-tag">Quiénes Somos</span>
          <h2 className="about-main-title">UNA EMPRESA QUE <br /><span>construye confianza</span></h2>
          <div className="title-underline"></div>
          <p className="about-p">
            En MOLCA ejecutamos desarrollos sólidos y eficientes, cuidando cada detalle del proceso: desde el diseño hasta la experiencia final de quienes eligen vivir o trabajar en nuestros proyectos.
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

      {/* SECCIÓN DE ÁREAS (REDISEÑADA) */}
      <div className="areas-split-section">
        <div className="areas-container">
          
          {/* COLUMNA CONSTRUCTORA */}
          <motion.div 
            className="area-column construction-area"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="area-header">
              <div className="area-info">
                <h3 className="area-type-title">CONSTRUCTORA <span>MOLCA</span></h3>
                <p className="area-type-desc">
                  Ejecutamos obras con equipos técnicos especializados, rigor en plazos y costos, y control de calidad en cada etapa.
                </p>
              </div>
              <Hammer className="area-bg-icon" size={120} />
            </div>

            <div className="area-services-grid">
              {constructionServices.map((s) => (
                <div key={s.id} className="service-card-modern">
                  <span className="service-number">{s.id}</span>
                  <div className="service-content">
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* COLUMNA DESARROLLADORA */}
          <motion.div 
            className="area-column developer-area"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="area-header">
              <div className="area-info">
                <h3 className="area-type-title">DESARROLLADORA <span>MOLCA</span></h3>
                <p className="area-type-desc">
                  Desarrollamos proyectos residenciales y comerciales desde la concepción hasta la entrega, con propuesta de valor definida.
                </p>
              </div>
              <Building2 className="area-bg-icon" size={120} />
            </div>

            <div className="area-services-grid">
              {devServices.map((s, i) => (
                <div key={i} className="service-card-modern alt-style">
                  <div className="service-dot"></div>
                  <div className="service-content">
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};