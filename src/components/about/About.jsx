import { motion } from "motion/react";
import "./About.css";
import LogoConstructora from "../../assets/imgLogos/LogoConstructora.jpeg";
import LogoDesarrolladora from "../../assets/imgLogos/LogoDesarrolladora.jpeg";
import MovimientoDeSuelosImg from "../../assets/molca/MovimientoDeSuelos.jpg";
import HormigonadoImg from "../../assets/molca/hormigonado.jpg";
import ProyectosEnPozoImg from "../../assets/molca/PROYECTOSENPOZO.jpg";
import ResidencialImg from "../../assets/molca/RESIDENCIAL.jpg";
import ComercialIndustrialImg from "../../assets/molca/COMERCIALEINDUSTRIAL.jpg";

const pillars = [
  {
    num: "01",
    title: "COMPROMISO",
    desc: "Cumplimos con lo que prometemos. Plazos, calidad y transparencia en cada etapa del proceso son nuestra marca registrada. No hay obra en la que no estemos presentes de principio a fin.",
  },
  {
    num: "02",
    title: "CALIDAD CONSTRUCTIVA",
    desc: "Materiales seleccionados, procesos auditados bajo norma ISO 9001 y entrega que supera expectativas. Carpintería DVH, porcelanato, granito, artefactos de primera linea: sin atajos.",
  },
  {
    num: "03",
    title: "VISIÓN DE DESARROLLO",
    desc: "No construimos solo metros cuadrados. Desarrollamos proyectos con propuesta de valor clara, retorno sostenible y una experiancia auténtica para quienes eligen vivir o invertir en MOLCA.",
  },
  {
    num: "04",
    title: "PRESENCIA NACIONAL",
    desc: "Nuestra huella se extiende desde el norte hasta el centro del país. En cada provincia dejamos algo más que obras: dejamos compromiso, conocimiento del territorio y una forma responsable de hacer.",
  },
];

const constructionServices = [
  {
    id: "01",
    title: "MOVIMIENTO DE SUELOS",
    desc: "Excavaciones, nivelaciones, rellenos, terraplenes, defensas, gaviones, canales, hormigones civiles.",
    image: MovimientoDeSuelosImg,
  },
  {
    id: "02",
    title: "HORMIGONES",
    desc: "Encofrados, armaduras y hormigonado de cualquier tipo de elemento y calidad de hormigón.",
    image: HormigonadoImg,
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
    image: ProyectosEnPozoImg,
  },
  {
    title: "RESIDENCIAL",
    desc: "Casas, dúplex y edificios en altura. Primera vivienda o inversión con respaldo constructivo propio.",
    image: ResidencialImg,
  },
  {
    title: "COMERCIAL E INDUSTRIAL",
    desc: "Infraestructura para empresas que buscan operar y crecer.",
    image: ComercialIndustrialImg,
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
        <div className="about-header-split">
          <motion.div
            className="about-title-col"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="about-tag">NUESTROS PILARES</span>
            <h2 className="about-main-title">
              Lo que nos <br />
              <span>define como empresa</span>
            </h2>
            <div className="title-underline"></div>
          </motion.div>
          <motion.div
            className="about-desc-col"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="about-p">
              Cada proyecto que llevamos adelante está guiado por valores que no
              negociamos. La seriedad en el compromiso, la calidad en la
              ejecución y la visión de largo plazo nos permiten construir
              relaciones de confianza con clientes, inversores y socios en todo
              el país.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="about-pillars-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {pillars.map((p, i) => (
            <div key={i} className="pillar-card">
              <div className="pillar-icon">{p.num}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </motion.div>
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
              loading="lazy"
              decoding="async"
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
                  plazos y costos, y control de calidad en cada etapa. De la
                  excavación al detalle de terminación.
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
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="service-hover-overlay"></div>

                  <span className="service-number">{s.id}</span>
                  <div className="service-content">
                    <h4>{s.title}</h4>
                    <p className="service-desc">{s.desc}</p>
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
              loading="lazy"
              decoding="async"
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
                  concepción hasta la entrega, con propuesta de valor definida
                  para inversores y compradores finales.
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
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="service-hover-overlay"></div>

                  <div className="service-dot"></div>
                  <div className="service-content">
                    <h4>{s.title}</h4>
                    <p className="service-desc">{s.desc}</p>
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
