import { getImageUrl } from "../../utils/cloudinary";
import GpsBrochure from "../../assets/pdf/MOLCA-Brochure-GPS-v2.pdf";

// --- IMÁGENES GPS (GREEN PARK STORAGE) ---
const GPS1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-9-_1_t53dv4.jpg",
); // Portada Principal
const GPS2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/GPS-10-_1_vmf9mt.jpg",
); // Masterplan
const GPS3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/GPS-6-_1_w4v4bi.jpg",
); // Galpón / Interior
const GPS4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-3-_1_om3hbh.jpg",
); // Detalle / Servicio
const GPS5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-9-_1_t53dv4.jpg",
); // Logo de GPS
const GPS6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-1-_1_pho5rt.jpg",
); // Mapa de GPS
const GPS7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-2-_1_yadssx.jpg",
); // Mapa de GPS
const GPS8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777491986/Recurso_3_2x_oxhvov.png",
); // Mapa de GPS
const GPS9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_7_fuf7kn.png",
); 
const GPS10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_6_wcelka.png",
); 
const GPS11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_4_vmzvcd.png",
);
const GPS12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_5_c70l0j.png",
); 
const GPS_ICON_PNG = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_39_2x_ovcgn4.png",
); // Loguito PNG temporal

export const gpsProject = {
  id: 4,
  name: "GPS - Green Park Storage",
  location: "Salta Capital",
  status: "LANZAMIENTO 2026",
  category: "Logística e Industria",
  themeClass: "theme-gps",
  image: GPS1,
  logo: GPS_ICON_PNG /* <--- ACÁ SE COLOCA EL LOGO PARA LA TARJETA DEL HOME */,
  headerImage: GPS2,
  carouselImages: [GPS3, GPS4, GPS5, GPS6, GPS7],
  description:
    "Nace como una infraestructura pensada para las empresas que buscan progreso y organizar su logística. Un complejo donde depósitos, locales y servicios se integran para convertirse en la base operativa de negocios que buscan expandirse",
  brochureUrl: GpsBrochure,

  // SECCIÓN 02: Características
  caracteristicas: [
    {
      id: "01",
      titulo: "Ecosistema Corporativo Integral",
      desc: "Fusionamos locales comerciales de primer nivel con depósitos estratégicos.",
      img: GPS3,
    },
    {
      id: "02",
      titulo: "Paseo Comercial y Polo Gastronómico",
      desc: "Un espacio vibrante diseñado para convertirse en el nuevo punto de encuentro.",
      img: GPS4,
    },
    {
      id: "03",
      titulo: "Seguridad y gestión profesional",
      desc: "Complejo privado con seguridad 24 hs, control de accesos y monitoreo.",
      img: GPS5,
    },
    {
      id: "04",
      titulo: "Funcionalidad logística",
      desc: "Circulación fluida para transporte pesado y zonas de carga optimizadas.",
      img: GPS6,
    },
  ],

  // NUEVA GALERÍA DE FOTOS HORIZONTAL
  featuresGallery: [
    {
      image: GPS9,
      text: "Ecosistema Corporativo Integral"
    },
    {
      image: GPS12,
      text: "Paseo Comercial y Polo Gastronómico"
    },
    {
      image: GPS10,
      text: "Seguridad y gestión profesional"
    },
    {
      image: GPS11,
      text: "Funcionalidad logística"
    }
  ],

  // NUEVAS 3 CARDS INFERIORES
  bottomCards: [
    {
      title: "Locales Comerciales",
      image: GPS3,
      icon: "/img/Logogps1.jpeg"
    },  
    {
      title: "Depósitos",
      image: GPS4,
      icon: "/img/LogoGps2.jpeg"
    },
    {
      title: "Planta Libre",
      image: GPS5,
      icon: "/img/LogoGps3.jpeg"
    }
  ],  

  // SECCIÓN NUEVA: Resumen / Stats
  resumenBg: GPS8,
  resumenCards: [
    {
      icon: GPS_ICON_PNG,
      title: "16",
      subtitle: "Locales Comerciales",
      specs: [
        { label: "DESDE", value: "109.1", unit: "m²" },
        { label: "HASTA", value: "223.10", unit: "m²" },
      ],
    },
    {
      icon: GPS_ICON_PNG,
      title: "28",
      subtitle: "Depósitos",
      specs: [
        { label: "DESDE", value: "128.53", unit: "m²" },
        { label: "HASTA", value: "435.94", unit: "m²" },
      ],
    },
    {
      icon: GPS_ICON_PNG,
      title: "Planta Libre",
      subtitle: "1.301,9 m²",
    },
    {
      icon: GPS_ICON_PNG,
      title: "+ 70",
      subtitle: "estacionamientos",
    },
  ],

  // SECCIÓN 04: Etapas
  etapasDesc:
    "Comenzamos con la edificación de la Etapa 1, dando paso al desarrollo subsiguiente de cada fase hasta completar este ecosistema integral.",
  etapas: [
    {
      num: 1,
      label: "Locales Comerciales",
      color: "#BE1E2D",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E1_sfecb8.png",
    },
    {
      num: 2,
      label: "Depósitos Triángulo Central",
      color: "#8B8B8B",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E2_khhwrl.png",
    },
    {
      num: 3,
      label: "Depósitos Ala Sur",
      color: "#E67E22",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E3_pttdvx.png",
    },
    {
      num: 4,
      label: "Depósitos Ala Norte",
      color: "#F1C40F",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E4_gb319p.png",
    },
    { num: 5, label: "Planta Libre", color: "#27AE60", icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E5_qd3ff4.png" },
  ],

  planos: [
    {
      id: "locales",
      tipo: "LOCALES COMERCIALES",
      letra: "G",
      subtitle: "Generador de Sinergia",
      img: GPS1,
      desc: "Más que un local, un ecosistema donde la actividad comercial y el movimiento del complejo se retroalimentan.",
      unidades: [
        { id: "01", sup: "109.1 m²" },
        { id: "02", sup: "212.6 m²" },
        { id: "03", sup: "137.7 m²" },
        { id: "04", sup: "205.4 m²" },
      ],
    },
    {
      id: "depositos",
      tipo: "DEPÓSITOS",
      letra: "P",
      subtitle: "Proyección",
      img: GPS1,
      desc: "Ofrecemos espacios versátiles que facilitan la organización interna y aseguran la fluidez operativa.",
      unidades: [
        { id: "01", sup: "392 m²" },
        { id: "02", sup: "231.3 m²" },
        { id: "03", sup: "231.3 m²" },
      ],
    },
    {
      id: "servicios",
      tipo: "SERVICIOS CORPORATIVOS",
      letra: "S",
      subtitle: "Sinergia",
      img: GPS1,
      desc: "Espacios y amenidades pensados para brindar soporte integral, potenciando el confort y la eficiencia de tu equipo y clientes.",
      unidades: [{ id: "01", sup: "Consultar" }],
    },
  ],
  mapData: {
    locationDesc: "Situado estratégicamente en el nodo logístico de Salta.",
    mapImage: GPS1,
    points: [
      { name: "Acceso Ruta 9", time: "2 min", icon: "Navigation" },
      { name: "Parque Industrial", time: "8 min", icon: "Factory" },
    ],
  },
};