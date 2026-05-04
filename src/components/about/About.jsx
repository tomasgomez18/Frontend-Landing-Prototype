import { motion } from "motion/react";
import {
  Building,
  Monitor,
  ShieldCheck,
  MapPin,
  Hammer,
  Building2,
} from "lucide-react";
import "./About.css";
import LogoConstructora from "../../assets/imgLogos/LogoConstructora.jpeg";
import LogoDesarrolladora from "../../assets/imgLogos/LogoDesarrolladora.jpeg";

const pillars = [
  {
    image: LogoConstructora,
    title: "CONSTRUCTORA",
    desc: "Movimiento de suelos, hormigones, arquitectura, obras industriales y eléctricas. Rigor técnico y plazos.",
  },
  {
    image: LogoDesarrolladora,
    title: "DESARROLLADORA",
    desc: "Proyectos residenciales y comerciales desde la concepción hasta la entrega. Valor para inversores.",
  },
  {
    icon: ShieldCheck,
    title: "CERTIFICADA ISO 9001",
    desc: "Sistema de gestión de calidad auditado por Bureau Veritas. Mejora continua garantizada.",
  },
  {
    icon: MapPin,
    title: "PRESENCIA NACIONAL",
    desc: "Jujuy, Salta, Tucumán, Buenos Aires, La Pampa, Corrientes, Santiago del Estero y Mendoza.",
  },
];

const constructionServices = [
  {
    id: "01",
    title: "MOVIMIENTO DE SUELOS",
    desc: "Excavaciones, nivelaciones, rellenos, terraplenes, defensas, gaviones, canales, hormigones civiles.",
    image: "/img/MovimientoDeSuelos.jpg",
  },
  {
    id: "02",
    title: "HORMIGONES",
    desc: "Encofrados, armaduras y hormigonado de cualquier tipo de elemento y calidad de hormigón.",
    image: "/img/Hormigonado.jpg",
  },
  {
    id: "03",
    title: "ARQUITECTURA",
    desc: "Construcción tradicional y sistema steel frame.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "04",
    title: "OBRAS INDUSTRIALES Y METALÚRGICAS",
    desc: "Estructuras metálicas, naves industriales, documentación técnica y dirección de obras.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "05",
    title: "OBRAS ELÉCTRICAS",
    desc: "Subestaciones, paneles solares, inversores, transformadores y sistemas de monitoreo.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
  },
];

const devServices = [
  {
    title: "PROYECTOS EN POZO",
    desc: "Inversión accesible con alta valorización. Financiación y opciones de pago disponibles.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "RESIDENCIAL",
    desc: "Casas, dúplex y edificios en altura. Primera vivienda o inversión con respaldo constructivo propio.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "COMERCIAL E INDUSTRIAL",
    desc: "Locales, depósitos y planta libre. Infraestructura para empresas que buscan operar y crecer.",
    image: "/img/ComercialEIntegral.jpg",
  },
  {
    title: "GESTIÓN INTEGRAL",
    desc: "Administración propia, expensas accesibles y acompañamiento en cada etapa del desarrollo.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "TERMINACIONES DE CALIDAD",
    desc: "Carpintería de aluminio con DVH, porcelanato, mesadas de granito, artefactos de primera línea.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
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
          <h2 className="about-main-title">
            UNA EMPRESA QUE <br />
            <span>construye confianza</span>
          </h2>
          <div className="title-underline"></div>
          <p className="about-p">
            En MOLCA ejecutamos desarrollos sólidos y eficientes, cuidando cada
            detalle del proceso: desde el diseño hasta la experiencia final de
            quienes eligen vivir o trabajar en nuestros proyectos.
          </p>
        </motion.div>

        <div className="about-pillars-grid">
          {pillars.map((p, i) => (
            <div key={i} className="pillar-card">
              <div className="pillar-icon">
                {p.image ? (
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    style={{ 
                      width: "85%", 
                      height: "85%", 
                      objectFit: "contain", 
                      mixBlendMode: "lighten",
                      filter: "grayscale(100%) contrast(200%)"
                    }} 
                  />
                ) : (
                  p.icon && <p.icon size={24} />
                )}
              </div>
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
            style={{ position: "relative", overflow: "hidden" }}
          >
            {/* Logo estilo Marca de Agua */}
            <img
              src={LogoConstructora}
              alt=""
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-20px",
                right: "-30px",
                width: "220px",
                height: "220px",
                objectFit: "contain",
                opacity: 0.15,
                mixBlendMode: "multiply",
                pointerEvents: "none",
                transform: "rotate(-15deg)",
                zIndex: 0,
              }}
            />

            <div
              className="area-header"
              style={{ marginBottom: "30px", position: "relative", zIndex: 1 }}
            >
              <div className="area-info">
                <h3 className="area-type-title">
                  CONSTRUCTORA <span>MOLCA</span>
                </h3>
                <p className="area-type-desc">
                  Ejecutamos obras con equipos técnicos especializados, rigor en
                  plazos y costos, y control de calidad en cada etapa. De la excavación al detalle de terminación.
                </p>
              </div>
            </div>

            <div
              className="area-services-grid"
              style={{ position: "relative", zIndex: 1 }}
            >
              {constructionServices.map((s) => (
                <div key={s.id} className="service-card-modern">
                  {/* IMAGEN DE HOVER */}
                  <img
                    src={s.image}
                    alt={s.title}
                    className="service-hover-bg"
                  />
                  <div className="service-hover-overlay"></div>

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
            style={{ position: "relative", overflow: "hidden" }}
          >
            {/* Logo estilo Marca de Agua */}
            <img
              src={LogoDesarrolladora}
              alt=""
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-20px",
                right: "-30px",
                width: "220px",
                height: "220px",
                objectFit: "contain",
                opacity: 0.15,
                mixBlendMode: "multiply",
                pointerEvents: "none",
                transform: "rotate(15deg)",
                zIndex: 0,
              }}
            />

            <div
              className="area-header"
              style={{ marginBottom: "30px", position: "relative", zIndex: 1 }}
            >
              <div className="area-info">
                <h3 className="area-type-title">
                  DESARROLLADORA <span>MOLCA</span>
                </h3>
                <p className="area-type-desc">
                  Desarrollamos proyectos residenciales y comerciales desde la
                  concepción hasta la entrega, con propuesta de valor definida para inversores y compradores finales.
                </p>
              </div>
            </div>

            <div
              className="area-services-grid"
              style={{ position: "relative", zIndex: 1 }}
            >
              {devServices.map((s, i) => (
                <div key={i} className="service-card-modern alt-style">
                  {/* IMAGEN DE HOVER */}
                  <img
                    src={s.image}
                    alt={s.title}
                    className="service-hover-bg"
                  />
                  <div className="service-hover-overlay"></div>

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
