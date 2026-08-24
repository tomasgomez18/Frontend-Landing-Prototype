import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Store,
  Warehouse,
  Maximize,
  Home,
  Layers,
  MapPin,
  Car,
  BedDouble,
  Sprout,
  Sun,
  KeyRound,
  CircleDollarSign,
  Pickaxe,
  TreeDeciduous,
} from "lucide-react";
import { HeroInfoCard, AnimatedCounter } from "../hero/Hero";
import { motion } from "framer-motion";
import "./Projects.css";
import Plans from "../plans/Plans";
import Location from "../location/Location";
const CasasDelRioBrochure = "/pdf/MOLCA_CasasdelRio.pdf";
const DuplexVentusBrochure = "/pdf/MOLCA_DuplexVentus.pdf";
const EdificioMitreBrochure = "/pdf/MOLCA_EdificioMitre.pdf";
const OsadiaBrochure = "/pdf/MOLCA-BrochureOSADÍA.pdf";
import { getImageUrl } from "../../utils/cloudinary";
import { gpsProject } from "./gpsData";
import { gs01Project } from "./gs01Data";
import Gs01View from "./Gs01View";
import "./GpsProject.css";

// --- LLAMADAS A CLOUDINARY ---
// Importamos las imágenes usando la función optimizadora.
// (Revisa que la ruta 'molca/...' coincida con las carpetas en tu Cloudinary)
const CR1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012097/CR1_ezdogc.png",
);
const CR2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012119/CR6_gl4gfo.png",
);
const CR3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012110/CR5_a4pelg.png",
);
const CR4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012103/CR3_mzwfey.png",
);
const CR5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012106/CR4_xiwqge.png",
);
const CR6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011051/CR9_vtwjkz.png",
);
const CR7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012123/CR7_j1hrqh.png",
);
const CR8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012100/CR2_q4zwmq.png",
);
const CR9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304669/casa_A_p_baja_wxe7xa.png",
);
const CR10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776644855/Dise%C3%B1o_sin_t%C3%ADtulo_19_hhfgat.png",
);
const CR11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304699/AXO_A_PB_qlmtsn.png",
);
const CR12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304697/AXO_A_PA_f09uo9.png",
);
const CR13 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776976278/WhatsApp_Image_2026-04-23_at_5.30.42_PM_wwtwsi.jpg",
);
const CR15 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776483608/CR8_xflevr.webp",
);
const CR16 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304698/AXO_ByC_tfo1zt.png",
);
const CR17 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776643727/Dise%C3%B1o_sin_t%C3%ADtulo_17_bsha7k.png",
);
const CR18 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304671/casa_C_rytwuu.png",
);
const CR19 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776022075/DORM_1_a_wp1lsa.png",
);
const CR20 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777846589/Dise%C3%B1o_sin_t%C3%ADtulo_i0ksxh.png",
);
const CR21 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776721881/Dise%C3%B1o_sin_t%C3%ADtulo_20_dspgbs.png",
);
const DL1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776726198/Dise%C3%B1o_sin_t%C3%ADtulo_26_d50hkq.png",
);
const DL2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011961/DL3_ujddvs.png",
);
const DL3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011967/DL5_xxeevb.png",
);
const DL4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011958/DL2_nhncaa.png",
);
const DL5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776740142/Dise%C3%B1o_sin_t%C3%ADtulo_27_apk8f2.png",
);
const DL6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304753/axo_planta_baja_ffacer.png",
);
const DL7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304752/axo_planta_alta_am5ayd.png",
);
const DL8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1781202619/nuevoMapa_zljds7.png",
);
const DLLogo = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886748/DL_duplex_evtuaz.png",
);
const EM1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011810/FRENTE_teo0bk.jpg",
);
const EM2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011778/EM2_z6flsx.png",
);
const EM3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011780/EM3_yrf62r.png",
);
const EM4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011783/EM4_gdqohs.png",
);
const EM5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011775/EM1_u62hdp.png",
);
const EM7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1920,h_1200/v1776744118/Dise%C3%B1o_sin_t%C3%ADtulo_28_nhiayo.png",
);
const EM8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777083425/EM6_h6hnx3.jpg",
);

// --- NUEVAS IMÁGENES EDIFICIO MITRE ---

const EM9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304826/PB_kruvax.png",
);
const EM10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304824/TERRAZA_yxzenn.png",
);
const EM11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777085907/A_mmdc0s.png",
);
const EM12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777085951/AXO_A_g2iaky.png",
);
const EM13 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777171909/EM5_absytx.jpg",
);
const EM14 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304818/B_c7vit3.png",
);
const EM15 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304820/C_fvfqjj.png",
);
const EM16 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304846/AXO_C_g9mayt.png",
);
const EM17 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304821/D_vuwfri.png",
);
const EM18 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304844/AXO_D_jy3mqe.png",
);
const EM19 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777172687/INT_DPTO3_2_p6ohpw.jpg",
);
const EM20 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304823/E_ikbfij.png",
);
const EM21 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304847/AXO_E_lbl0kt.png",
);
const EM22 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777847018/Dise%C3%B1o_sin_t%C3%ADtulo_2_zh5eph.png",
);

// --- IMÁGENES OSADÍA  ---

const OS1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/1_l9ohbp.jpg",
);
const OS1_WIDE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1920,h_1080/v1787458698/1_l9ohbp.jpg",
); // Recorte panorámico 16:9 para el hero
const OS1_CARD = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1440,h_680/v1787458698/1_l9ohbp.jpg",
); // Recorte ancho para la card del home
const OS2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/2_ddpyfz.jpg",
);
const OS3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458700/osadia_plano_3x_ehswdv.png",
);
const OS4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458704/axo_3x_gw7pbl.png",
);
const OS5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458713/4_fizu4g.png",
);
const OS6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458713/8_gkajoe.png",
);
const OS7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/mapa_rqznoa.png",
);
const OS8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458717/9_oaq9jw.png",
); // ¿Por qué elegir Osadía?
const OS9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458714/5_dw7hnn.png",
); // ¿Por qué elegir Osadía?
const OS10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458714/6_xcfbbc.png",
); // ¿Por qué elegir Osadía?
const OS11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458712/7_upbvz9.png",
); // ¿Por qué elegir Osadía?
const OS12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458697/3_qjrkuh.jpg",
); // ¿Por qué elegir Osadía?
const OS_FRENTE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458697/frente_3x_hibpfk.png",
); // ¿Por qué elegir Osadía?
const OS_CORTE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458697/corte_A-A_3x_x8n7ff.png",
); // ¿Por qué elegir Osadía?
const OS_CONTRAFRENTE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458696/contrafrente_3x_ck0au4.png",
); // ¿Por qué elegir Osadía?
const OSLogo = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:30,co_white/v1787458698/osadia_isologo_3x_ibaqnk.png",
);

// --- LOGOS DE TIPOLOGÍAS Y FOTOS PARA TARJETA AZUL ---
const CRLOGOa = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886718/2plantas_u5al8x.png",
); // <-- Reemplazar con el PNG de Cloudinary
const CRLOGOb = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886717/1planta_legf8i.png",
);
const EMLOGO = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776976112/M_edificio_zobwdw.png",
);
const FotoCardAzulA = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776970745/DORM1_edit_hyighi.jpg",
); // <-- Reemplazar con la foto de Cloudinary
const FotoCardAzulB = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776971562/INT_0009_gcljdq.png",
);
const FotoCardAzulb = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776022075/DORM_1_a_wp1lsa.png",
);
const FotoCardAzulc = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776972026/INT_0008_oqvg1p.png",
);

const LogoCR = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012162/LOGO1_bukdkc.png",
);
const LogoDL = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1780517090/Ventus_co0ryo.png",
);
const LogoEM = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011868/LOGO1_o7sjkz.png",
);

export const projectsData = [
  { ...gpsProject, viewBrochureOnline: true },
  { ...gs01Project, viewBrochureOnline: true },
  {
    id: 1,
    name: "Casas del Río",
    location: "San Lorenzo | Salta",
    status: "EN OBRA",
    category: "Casas del Río",
    image: CR1,
    logo: LogoCR,
    headerImage: CR7,
    description:
      "Ubicado en una de las zonas más tranquilas de San Lorenzo. Un desarrollo residencial pensado para quienes buscan vivir mejor, en equilibrio con la naturaleza, sin resignar confort ni ubicación. Cada metro cuadrado está diseñado para aprovechar la luz natural y potenciar la conexión armónica con el exterior.",
    brochureUrl: CasasDelRioBrochure,
    viewBrochureOnline: true,
    themeClass: "theme-casadelrio",
    heroStats: [
      { icon: "Home", end: 3, suffix: " unidades", label: "Viviendas" },
      {
        icon: "Maximize",
        value: "Entre 126/142 m²",
        suffix: " m²",
        label: "Superficie",
      },
      { icon: "Layers", value: "1 y 2 plantas", label: "Tipología" },
      { icon: "MapPin", value: "San Lorenzo", label: "Ubicación" },
    ],
    carouselImages: [CR2, CR3, CR4, CR5, CR6],
    servicios: ["Electricidad", "Agua", "Gas"],
    technicalSpecs: [
      {
        icon: "Award",
        title: "Calidad y Servicios",
        features: [
          "Servicios y Terminaciones",
          "Carpintería de aluminio con DVH",
          "Pisos de porcelanato",
          "Artefactos y grifería de primera calidad",
          "Mesadas de granito",
          "Muebles bajo mesada en MDF",
          "Preinstalación para aire acondicionado y calefacción",
        ],
      },
    ],
    planos: [
      {
        id: 101,
        tipo: "TIPOLOGÍA A",
        vendida: true,
        subtitle: "Casa de 2 Plantas",
        sup: "126 m²",

        img: CR2,
        typologyLogo: CRLOGOa, // <-- Asignamos el logo
        specsImages: [FotoCardAzulB, FotoCardAzulA], // <-- Array de imágenes (una para PB y otra para PA)
        carouselImages: [CR4, CR8, CR21, CR5], // <-- AQUÍ PUEDES AGREGAR/QUITAR IMÁGENES PARA LA TIPOLOGÍA A
        axonometriaImages: [CR11, CR12], // <-- IMÁGENES AXONOMETRÍA TIPOLOGÍA A
        planoImages: [CR9, CR10], // <-- IMÁGENES PLANO TIPOLOGÍA A
        technicalSpecs: [
          // <-- AQUÍ DEFINES LAS ESPECIFICACIONES SOLO PARA ESTA TIPOLOGÍA
          {
            icon: "Award",
            title: "Terminaciones Tipología a",
            features: [
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Muebles bajo mesada en MDF",
              "Preinstalación para aire acondicionado y calefacción",
            ],
          },
        ],
        features: [
          { text: "Living-Comedor", icon: "Sofa" },
          { text: "Cocina", icon: "Utensils" },
          { text: "2 Dormitorios", icon: "BedDouble" },
          { text: "2 Baños", icon: "Bath" },
          { text: "Galería con asador", icon: "FlameKindling" },
          { text: "Lavadero", icon: "WashingMachine" },
          { text: "Terraza", icon: "Sun" },
        ],
      },
      {
        id: 102,
        tipo: "TIPOLOGÍA B",
        vendida: true,
        subtitle: "Casa de 1 Planta",
        sup: "141,78 m²",
        dormitorios: "2",
        baños: "2",
        img: CR2,
        typologyLogo: CRLOGOb, // <-- Asignamos el logo
        specsImages: [FotoCardAzulb], // <-- NUEVO: Imagen específica para la Tipología B
        carouselImages: [CR15, CR6, CR3, CR13], // <-- IMÁGENES DIFERENTES PARA LA TIPOLOGÍA B
        axonometriaImages: [CR16],
        planoImages: [CR17],
        technicalSpecs: [
          // <-- ESPECIFICACIONES DIFERENTES PARA ESTA TIPOLOGÍA
          {
            icon: "Settings",
            title: "Especificaciones Tipología B",
            features: [
              "Servicios y Terminaciones",
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Muebles bajo mesada en MDF",
              "Preinstalación para aire acondicionado y calefacción",
            ],
          },
        ],
        features: [
          { text: "Living-Comedor", icon: "Sofa" },
          { text: "Cocina", icon: "Utensils" },
          { text: "2 Dormitorios", icon: "BedDouble" },
          { text: "2 Baños", icon: "Bath" },
          { text: "Galería con asador", icon: "FlameKindling" },
          { text: "Lavadero", icon: "WashingMachine" },
          { text: "Garage (2 autos)", icon: "Car" },
        ],
      },
      {
        id: 103,
        tipo: "TIPOLOGÍA C",
        vendida: true,
        subtitle: "Casa de 1 Planta",
        sup: "141,84 m²",
        dormitorios: "2",
        baños: "2",
        img: CR4,
        typologyLogo: CRLOGOb, // <-- Asignamos el logo
        specsImages: [FotoCardAzulc], // <-- Convertido a Array también
        carouselImages: [CR2, CR5, CR19, CR13],
        axonometriaImages: [CR16],
        planoImages: [CR18],
        features: [
          { text: "Living-Comedor", icon: "Sofa" },
          { text: "Cocina", icon: "Utensils" },
          { text: "2 Dormitorios", icon: "BedDouble" },
          { text: "2 Baños", icon: "Bath" },
          { text: "Galería con asador", icon: "FlameKindling" },
          { text: "Lavadero", icon: "WashingMachine" },
          { text: "Garage (2 autos)", icon: "Car" },
        ],
      },
    ],
    mapData: {
      locationDesc:
        "Casas del Río se encuentra en una zona estratégica, rodeada de naturaleza, con excelente conectividad y cercanía a los principales accesos, servicios y áreas comerciales de San Lorenzo.",
      mapImage: CR20, // <--- IMAGEN DEL MAPA CASAS DEL RÍO
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28990.58941913101!2d-65.4851!3d-24.7335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc4a6007e5e01%3A0x6a2333b28f8042eb!2sVilla%20San%20Lorenzo%2C%20Salta!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl:
        "google.com/maps/place/Colombia+286,+A4401+Villa+San+Lorenzo,+Salta/@-24.7401337,-65.4914521,16z/data=!4m5!3m4!1s0x941bea7e816fd7e5:0x40a8ef35af67e059!8m2!3d-24.7273245!4d-65.4815387?entry=tts&g_ep=EgoyMDI2MDExMy4wIPu8ASoASAFQAw%3D%3D&skid=a5145cc5-47bf-42de-a957-3d6eee93f55f",
      points: [
        { name: "Río San Lorenzo", time: "2 min", icon: "Waves" },
        { name: "Quebrada de San Lorenzo", time: "5 min", icon: "Trees" },
        { name: "Paseo San Lorenzo", time: "3 min", icon: "ShoppingBag" },
        { name: "Centro Salta", time: "15 min", icon: "Clock" },
      ],
    },
  },
  {
    id: 2,
    name: "Dúplex Ventus",
    location: "Salta Capital",
    status: "EN OBRA",
    category: "Dúplex Ventus",
    image: DL1,
    logo: LogoDL,
    description:
      "Ventus nace para quienes entienden que el futuro se construye con acción, con intención y con un lugar desde donde empezar.",
    brochureUrl: DuplexVentusBrochure,
    viewBrochureOnline: true,
    themeClass: "theme-duplex",
    heroStats: [
      {
        icon: "Maximize",
        end: 87,
        suffix: ",37 m² total",
        label: "Superficie",
      },
      {
        icon: "BedDouble",
        end: 2,
        suffix: " dormitorios 2 baños",
        label: "Ambientes",
      },
      { icon: "Sprout", end: 47, suffix: ",92 m²", label: "Jardín" },
      { icon: "Sun", value: "Galería + estac.", label: "Extras" },
    ],
    carouselImages: [DL2, DL3, DL4, DL1],
    servicios: ["Electricidad", "Agua"],
    technicalSpecs: [
      {
        icon: "Award",
        title: "Calidad y Servicios",
        features: [
          "Carpintería de aluminio con DVH",
          "Pisos cerámicos",
          "Artefactos y grifería de primera calidad",
          "Mesadas de granito",
          "Muebles bajo mesada en MDF",
          "Placares en dormitorios",
          "Preinstalación para aire acondicionado",
        ],
      },
    ],
    planos: [
      {
        id: 201,
        tipo: "DÚPLEX VENTUS",
        subtitle: "Dúplex 2 Plantas",
        sup: "87,37 m²",
        img: DL5,
        hideHeroTabs: true,
        typologyLogo: CRLOGOa, // <-- ACÁ ES DONDE VA, ADENTRO DE LA TIPOLOGÍA
        specsImages: [DL4, DL3], // <-- Puse 2 fotos porque el dúplex tiene Planta Baja y Alta
        carouselImages: [DL1, DL2, DL3, DL4],
        axonometriaImages: [DL6, DL7] /* 0: Planta Baja, 1: Planta Alta */,
        planoImages: [
          DL5,
          DL5,
        ] /* 0: Planta Baja, 1: Planta Alta (Es la misma imagen) */,
        floorData: [
          {
            subtitle: "Planta Baja",
            sup: "48,23 m²",
            features: [
              { text: "Living-Comedor", icon: "Sofa" },
              { text: "Cocina", icon: "Utensils" },
              { text: "1 Toilette", icon: "Bath" },
              { text: "Jardín", icon: "Sprout" },
              { text: "Galería con asador", icon: "FlameKindling" },
              { text: "Estacionamiento", icon: "Car" },
            ],
          },
          {
            subtitle: "Planta Alta",
            sup: "39,14 m²",
            features: [
              { text: "2 Dormitorios", icon: "BedDouble" },

              { text: "1 Baño", icon: "Bath" },
            ],
          },
        ],
      },
    ],
    mapData: {
      locationDesc:
        "Ubicado en la zona del Ex Hiper Libertad, este proyecto es el punto de proyección perfecto. Te conecta rápido, sin depender del centro. Ideal para quienes están en etapa de crecimiento.",
      mapImage: DL8, // <--- IMAGEN DEL MAPA DUPLEX LIBERTAD (Cambiala luego)
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://maps.app.goo.gl/UsiLAWKudGtk7sfaA",
      points: [
        { name: "Ex Hiper Libertad", time: "2 min", icon: "ShoppingBag" },
        { name: "Jockey Club", time: "5 min", icon: "MapPin" },
        { name: "Centro de Convenciones", time: "5 min", icon: "Users" },
        { name: "Estadio Martearena", time: "8 min", icon: "Users" },
      ],
    },
  },
  {
    id: 3,
    name: "Mitre 2695",
    location: "Salta Capital",
    status: "EN DESARROLLO",
    category: "Edificio Mitre",
    image: EM1,
    logo: LogoEM,
    typologyLogo: EMLOGO,
    headerImage: EM7,
    description:
      "Ubicado en una zona privilegiada de Salta, Mitre 2695 redefine el concepto de vivir en la ciudad. Un desarrollo diseñado con altos estándares de calidad, espacios luminosos y terminaciones exclusivas para quienes buscan confort, seguridad y cercanía a todo.",
    brochureUrl: EdificioMitreBrochure,
    viewBrochureOnline: true,
    themeClass: "theme-mitre",
    heroStats: [
      { icon: "Home", end: 18, label: "Dptos. (unidades)" },
      { icon: "Layers", end: 6, label: "Pisos" },
      { icon: "Car", end: 8, label: "Cocheras cubiertas" },
      { icon: "Warehouse", end: 18, label: "Bauleras (1 x dpto.)" },
    ],
    carouselImages: [EM2, EM5, EM4, EM3],
    servicios: [
      "Agua y electricidad",
      "Equipo de administración propio",
      "Expensas accesibles",
      "Instalaciones 100% eléctricas",
      "Preinstalación para aire acondicionado",
      "Pet Friendly",
    ],

    planos: [
      {
        id: 300,
        tipo: "PLANTA BAJA",
        subtitle: "Planta Baja",
        sup: "47,71 m²",
        supLabel: "Local Comercial",
        hideServicios: true,
        hideTerminaciones: true,
        img: EM1,
        specsImages: [EM1],
        carouselImages: [EM2, EM5, EM3, EM4],
        axonometriaImages: [EM8],
        planoImages: [EM9],
        typologyLogo: EMLOGO,
        leftTitle: "Espacios",
        rightTitle: "Terminaciones",
        features: [
          { text: "Excelente Ubicación", icon: "Sun" },
          { text: "Hall de Ingreso", icon: "Sofa" },
          { text: "8 Cocheras Cubiertas", icon: "Car" },
          { text: "Local Comercial", icon: "Storefront" },
        ],
      },
      {
        id: 301,
        tipo: "TIPOLOGÍA a",
        subtitle: "Depto. 2 Dormitorios",
        sup: "86,25 m²",
        supLabel: "Cubiertos",
        sup2: "9,41 m²",
        sup2Label: "Balcón",
        img: EM2,
        typologyLogo: EMLOGO,
        specsImages: [EM5],
        carouselImages: [EM2, EM5, EM13],
        axonometriaImages: [EM12],
        planoImages: [EM11],

        features: [
          { text: "Sala de Estar", icon: "Armchair" },
          { text: "Comedor", icon: "Coffee" },
          { text: "Cocina", icon: "Utensils" },
          { text: "2 Dormitorios", icon: "BedDouble" },
          { text: "2 Baños", icon: "Bath" },
          { text: "Balcón", icon: "CloudSun" },
        ],
        technicalSpecs: [
          {
            features: [
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Placard y muebles bajo mesada en MDF",
            ],
          },
        ],
      },
      {
        id: 302,
        tipo: "TIPOLOGÍA b",
        subtitle: "Depto. 1 Dormitorio",
        sup: "48,17 m²",
        supLabel: "Cubiertos",
        sup2: "47,14 m²",
        sup2Label: "Terraza",
        img: EM1,
        typologyLogo: EMLOGO,
        specsImages: [EM4],
        carouselImages: [EM1, EM4, EM2],
        axonometriaImages: [EM13],
        planoImages: [EM14],

        features: [
          { text: "Sala de Estar", icon: "Armchair" },
          { text: "Comedor", icon: "Coffee" },
          { text: "Cocina", icon: "Utensils" },
          { text: "1 Dormitorio", icon: "BedDouble" },
          { text: "1 Baño", icon: "Bath" },
          { text: "Terraza con asador", icon: "FlameKindling" },
        ],
        technicalSpecs: [
          {
            features: [
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Placard y muebles bajo mesada en MDF",
            ],
          },
        ],
      },
      {
        id: 303,
        tipo: "TIPOLOGÍA c",
        subtitle: "Depto. 1 Dormitorio",
        sup: "48,17 m²",
        supLabel: "Cubiertos",
        sup2: "4,10 m²",
        sup2Label: "Balcón",
        img: EM3,
        typologyLogo: EMLOGO,
        specsImages: [EM13],
        carouselImages: [EM3, EM5, EM2],
        axonometriaImages: [EM16],
        planoImages: [EM15],

        features: [
          { text: "Sala de Estar", icon: "Armchair" },
          { text: "Comedor", icon: "Coffee" },
          { text: "Cocina", icon: "Utensils" },
          { text: "1 Dormitorio", icon: "BedDouble" },
          { text: "1 Baño", icon: "Bath" },
          { text: "Balcón", icon: "CloudSun" },
          { text: "Asador", icon: "FlameKindling" },
        ],
        technicalSpecs: [
          {
            features: [
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Placard y muebles bajo mesada en MDF",
            ],
          },
        ],
      },
      {
        id: 304,
        tipo: "TIPOLOGÍA d",
        subtitle: "Depto. 1 Dormitorio",
        sup: "36,88 m²",
        supLabel: "Cubiertos",
        sup2: "4,65 m²",
        sup2Label: "Balcón",
        img: EM4,
        typologyLogo: EMLOGO,
        specsImages: [EM2],
        carouselImages: [EM4, EM1, EM3],
        axonometriaImages: [EM18],
        planoImages: [EM17],

        features: [
          { text: "Sala de Estar", icon: "Armchair" },
          { text: "Comedor", icon: "Coffee" },
          { text: "Cocina", icon: "Utensils" },
          { text: "1 Dormitorio", icon: "BedDouble" },
          { text: "1 Baño", icon: "Bath" },
          { text: "Balcón", icon: "CloudSun" },
          { text: "Asador", icon: "FlameKindling" },
        ],
        technicalSpecs: [
          {
            features: [
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Placard y muebles bajo mesada en MDF",
            ],
          },
        ],
      },
      {
        id: 305,
        tipo: "TIPOLOGÍA e",
        subtitle: "Depto. 1 Dormitorio",
        sup: "42,57 m²",
        supLabel: "Cubiertos",
        sup2: "4,88 m²",
        sup2Label: "Balcón",
        img: EM5,
        typologyLogo: EMLOGO,
        specsImages: [EM19],
        carouselImages: [EM5, EM2, EM1],
        axonometriaImages: [EM21],
        planoImages: [EM20],

        features: [
          { text: "Sala de Estar", icon: "Armchair" },
          { text: "Comedor", icon: "Coffee" },
          { text: "Cocina", icon: "Utensils" },
          { text: "1 Dormitorio", icon: "BedDouble" },
          { text: "1 Baño", icon: "Bath" },
          { text: "Balcón", icon: "CloudSun" },
          { text: "Asador", icon: "FlameKindling" },
        ],
        technicalSpecs: [
          {
            features: [
              "Carpintería de aluminio con DVH",
              "Pisos de porcelanato",
              "Artefactos y grifería de primera calidad",
              "Mesadas de granito",
              "Placard y muebles bajo mesada en MDF",
            ],
          },
        ],
      },
      {
        id: 306,
        tipo: "TERRAZA",
        subtitle: "Terraza",
        sup: "18 Bauleras",
        supLabel: "Una por piso",
        hideServicios: true,
        hideTerminaciones: true,
        img: EM1,
        specsImages: [EM1],
        carouselImages: [EM2, EM5, EM3, EM4],
        axonometriaImages: [EM8],
        planoImages: [EM10],
        typologyLogo: EMLOGO,
        hideLeftTitle: true,
        hideAmbientes: true,
      },
    ],
    mapData: {
      locationDesc:
        "Situado en la calle Bartolomé Mitre 2695, este edificio se encuentra en una zona estratégica de la ciudad, con accesos rápidos y conexión directa a las principales avenidas. A solo 5 minutos de supermercados, farmacias, estaciones de servicio, shoppings, clubes sociales deportivos y reconocidas universidades.",
      mapImage: EM22, // <--- IMAGEN DEL MAPA EDIFICIO MITRE
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl:
        "https://www.google.com/maps/place/Bartolom%C3%A9+Mitre+2695,+A4400+Salta/@-24.7578445,-65.4134843,597m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941bc3d8c9d862e3:0x8a8d4609a098d94a!8m2!3d-24.7578494!4d-65.4109094!16s%2Fg%2F11thrc1v2s?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
      points: [
        { name: "UNSA", time: "3 min", icon: "GraduationCap" },
        { name: "UCASAL", time: "5 min", icon: "BookOpen" },
        { name: "Polo Club", time: "3 min", icon: "GraduationCap" },
        { name: "Shopping Portal", time: "5 min", icon: "BookOpen" },
      ],
    },
  },
  {
    id: 5,
    name: "Proyecto Osadía",
    location: "La Ciénega, San Lorenzo | Salta",
    status: "LLAVE EN MANO",
    category: "Viviendas",
    image: OS1_CARD,
    logo: OSLogo,
    headerImage: OS1_WIDE,
    description:
      "Osadía nace para quienes entienden que construir una vida con sentido también implica animarse a elegir un nuevo comienzo. Un proyecto exclusivo de tres viviendas en La Ciénega, San Lorenzo.",
    brochureUrl: OsadiaBrochure,
    viewBrochureOnline: true,
    hideHeroTabs: true,
    themeClass: "theme-osadia",
    heroStats: [
      { icon: "Home", end: 3, suffix: " unidades", label: "Viviendas" },
      {
        icon: "Maximize",
        value: "113 m²",
        suffix: " m²",
        label: "Superficie",
      },
      {
        icon: "CircleDollarSign",
        value: " ",
        label: "Sin expensas",
      },
      { icon: "KeyRound", value: " ", label: "Llave en mano" },
    ],
    servicios: ["Gas", "Energía eléctrica", "Instalación sanitaria completa"],
    technicalSpecs: [
      {
        icon: "Award",
        title: "Calidad y Servicios",
        features: [
          "Carpintería de aluminio con DVH",
          "Pisos porcelanato",
          "Artefactos y grifería de primera calidad",
          "Mesadas de granito",
          "Muebles bajo mesada en MDF",
          "Placares en dormitorios",
          "Preinstalación para aire acondicionado y calefacción",
        ],
      },
    ],
    planos: [
      {
        id: 501,
        tipo: "VIVIENDA OSADÍA",
        subtitle: "Casa de 1 Planta",
        sup: "113 m²",
        supLabel: "Construidos",
        img: OS4,
        typologyLogo: OSLogo,
        specsImages: [OS4],
        carouselImages: [OS5, OS6, OS2, OS8, OS9, OS10, OS11, OS12],
        axonometriaImages: [OS1],
        planoImages: [OS3],
        features: [
          { text: "Living comedor integrado", icon: "Sofa" },
          { text: "Cocina", icon: "Utensils" },
          { text: "2 Dormitorios (1 en suite)", icon: "BedDouble" },
          { text: "1 Baño completo", icon: "Bath" },
          { text: "Garage techado (1 auto)", icon: "Car" },
          { text: "Galería con asador", icon: "FlameKindling" },
        ],
      },
    ],
    mapData: {
      locationDesc:
        "A minutos de la ciudad, en el barrio Septiembre, San Lorenzo Chico, el verde sigue marcando el ritmo. Un entorno donde la naturaleza, la tranquilidad y la cercanía conviven en equilibrio, para quienes se animan a elegir una forma diferente de vivir.",
      mapImage: OS7,
      embedUrl: "https://maps.app.goo.gl/N5k736TaaNx5Vy9z6",
      linkUrl: "https://maps.app.goo.gl/qwTmWPkXQPAs57QK8",
      points: [
        { name: "Circunvalación Oeste", time: "2 min", icon: "Navigation" },
        { name: "Centro de Salta", time: "14 min", icon: "Factory" },
        { name: "Aeropuerto", time: "13 min", icon: "Factory" },
        { name: "YPF", time: "2 min", icon: "Navigation" },
      ],
    },
  },
];

// --- COMPONENTE SEGURO: Tarjeta de Resumen (Solo si hay datos) ---
const ProjectSpecificInfoCard = ({ stats, themeClass }) => {
  const getStatIcon = (iconName) => {
    switch (iconName) {
      case "Maximize":
        return <Maximize size={24} strokeWidth={1.5} />;
      case "Home":
        return <Home size={24} strokeWidth={1.5} />;
      case "Layers":
        return <Layers size={24} strokeWidth={1.5} />;
      case "MapPin":
        return <MapPin size={24} strokeWidth={1.5} />;
      case "Store":
        return <Store size={24} strokeWidth={1.5} />;
      case "Warehouse":
        return <Warehouse size={24} strokeWidth={1.5} />;
      case "Car":
        return <Car size={24} strokeWidth={1.5} />;
      case "BedDouble":
        return <BedDouble size={24} strokeWidth={1.5} />;
      case "Sprout":
        return <Sprout size={24} strokeWidth={1.5} />;
      case "Sun":
        return <Sun size={24} strokeWidth={1.5} />;
      case "KeyRound":
        return <KeyRound size={24} strokeWidth={1.5} />;
      case "CircleDollarSign":
        return <CircleDollarSign size={24} strokeWidth={1.5} />;
      case "Pickaxe":
        return <Pickaxe size={24} strokeWidth={1.5} />;
      case "TreeDeciduous":
        return <TreeDeciduous size={24} strokeWidth={1.5} />;
      default:
        return <Maximize size={24} strokeWidth={1.5} />;
    }
  };

  if (!stats || stats.length === 0) return null;

  return (
    <div className="hero-info-card">
      {stats.map((s, i) => (
        <div key={i} className="info-item">
          <div className="info-icon-wrapper">{getStatIcon(s.icon)}</div>
          <div
            className="info-text-wrapper"
            style={{ display: "flex", flexDirection: "column" }}
          >
            <span
              className="info-val"
              style={{
                fontSize: "1.15rem",
                fontWeight: "800",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "2px",
                lineHeight: 1.1,
              }}
            >
              {s.label}
            </span>
            <span
              className="info-lab"
              style={{
                fontSize: "0.85rem",
                fontWeight: "500",
                lineHeight: 1.1,
              }}
            >
              {s.value ? (
                s.value
              ) : (
                <AnimatedCounter
                  end={s.end || 0}
                  prefix={s.prefix || ""}
                  suffix={s.suffix || ""}
                  delay={1200}
                />
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- VISTA EXCLUSIVA PARA GPS (Diseño Industrial Brutalista) ---
const GpsCustomView = ({ project, onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [iframeContainer, setIframeContainer] = useState(null);
  const [showPlanoModal, setShowPlanoModal] = useState(false);
  const [showBgModal, setShowBgModal] = useState(false);

  useEffect(() => {
    // Buscamos el contenedor del mapa estático para inyectarle el iframe interactivo
    const timer = setTimeout(() => {
      const container = document.querySelector(
        ".gps-master-container .map-frame",
      );
      if (container) setIframeContainer(container);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const getBottomCardIcon = (iconName) => {
    switch (iconName) {
      case "Store":
        return <Store size={28} />;
      case "Warehouse":
        return <Warehouse size={28} />;
      case "Maximize":
        return <Maximize size={28} />;
      default:
        // Si es el logo de Locales Comerciales, le aplicamos zoom para compensar el margen blanco de la foto
        const isLocales = iconName.includes("Logogps1");

        return (
          <img
            src={iconName}
            alt="icono"
            style={{
              width: "40px" /* Las hacemos apenas más grandes a todas */,
              height: "40px",
              objectFit: "contain",
              transform: isLocales
                ? "scale(1.4)"
                : "none" /* Zoom del 40% solo al primer logo */,
            }}
          />
        );
    }
  };

  const nextSlide = () => {
    if (!project.carouselImages) return;
    setCurrentSlide((prev) =>
      prev === project.carouselImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    if (!project.carouselImages) return;
    setCurrentSlide((prev) =>
      prev === 0 ? project.carouselImages.length - 1 : prev - 1,
    );
  };
  return (
    <div className={`gps-master-container ${project.themeClass}`}>
      {/* Hero Section */}
      <div className="detail-hero-banner">
        <div className="detail-hero-image-wrapper">
          <img
            src={project.headerImage}
            alt={`Fondo de ${project.name}`}
            className="detail-hero-image"
          />
        </div>
        <div className="detail-hero-overlay"></div>
        <div className="detail-hero-content">
          <button className="back-btn" onClick={onBack}>
            ← Volver a Proyectos
          </button>
          <h2 className="detail-hero-title planos-title">
            <span>{project.name}</span>
          </h2>
          <p className="detail-hero-desc planos-description">
            {project.description}
          </p>

          {/* Botones de navegación (G, P, S) y Brochure */}
          <div className="detail-hero-tabs">
            {project.brochureUrl ? (
              <a
                href={project.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={
                  project.viewBrochureOnline ? undefined : "GpsBrochure.pdf"
                }
                className="btn-brochure detail-brochure-btn"
              >
                <FileText size={18} />{" "}
                {project.viewBrochureOnline
                  ? "Ver Brochure"
                  : "Descargar Brochure"}
              </a>
            ) : (
              <button
                className="btn-brochure detail-brochure-btn disabled"
                disabled
              >
                <FileText size={18} /> Brochure no disponible
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Galería (Reemplaza Características) */}
      {project.carouselImages && project.carouselImages.length > 0 && (
        <div className="project-detail-carousel">
          <button className="pd-nav-btn prev" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          <div className="pd-carousel-track">
            {project.carouselImages.map((img, index) => {
              let positionClass = "";
              const total = project.carouselImages.length;
              if (index === currentSlide) positionClass = "active";
              else if (
                index === (currentSlide === 0 ? total - 1 : currentSlide - 1)
              )
                positionClass = "prev";
              else if (
                index === (currentSlide === total - 1 ? 0 : currentSlide + 1)
              )
                positionClass = "next";

              return (
                <div
                  key={index}
                  className={`pd-slide ${positionClass}`}
                  onClick={() =>
                    positionClass !== "active" && setCurrentSlide(index)
                  }
                >
                  <img
                    src={img}
                    alt={`Galería ${project.name} ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
          <button className="pd-nav-btn next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      <div
        className="gps-etapas-row"
        style={{
          backgroundImage: project.etapasBg
            ? `url(${project.etapasBg})`
            : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="gps-etapas-overlay"></div>
        <div className="gps-etapas-left">
          <div
            className="gps-header-num"
            style={{
              padding: 0,
              marginBottom: "30px",
              borderBottomColor: "rgba(255, 255, 255, 0.31)",
            }}
          >
            <span
              style={{
                color: "var(--gps-red)",
                borderRight: "3px solid rgba(255,255,255,0.2)",
                paddingRight: "20px",
              }}
            >
              <img
                src={project.logo}
                alt="Logo GPS"
                style={{
                  height: "60px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </span>
            <h2 style={{ color: "#fff" }}>Etapas</h2>
          </div>
          {project.etapasDesc && (
            <motion.div
              className="gps-etapas-footer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p>{project.etapasDesc}</p>
              {project.planoModalImg && (
                <button
                  className="gps-etapas-btn"
                  onClick={() => setShowPlanoModal(true)}
                >
                  <Maximize size={18} /> Ver Detalle de Planta
                </button>
              )}
              {project.etapasBg && (
                <button
                  className="gps-etapas-btn mobile-only-bg-btn"
                  onClick={() => setShowBgModal(true)}
                >
                  <Maximize size={18} /> Ver plano etapas
                </button>
              )}
            </motion.div>
          )}
        </div>
        <div className="gps-etapas-right">
          <ul className="gps-etapas-list">
            {project.etapas?.map((e, index) => (
              <motion.li
                key={e.num}
                className="gps-etapa-item right-aligned"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                <div className="gps-etapa-label-group">
                  <div
                    className="gps-etapa-num"
                    style={{ backgroundColor: e.color }}
                  >
                    {e.num}
                  </div>
                  <span>{e.label}</span>
                </div>
                {e.icon && (
                  <img
                    src={e.icon}
                    alt="Icono Etapa"
                    className="gps-etapa-icon"
                  />
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Nueva Galería de Características */}
      <section className="gps-features-section">
        <motion.div
          className="gps-features-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {project.featuresGallery?.map((item, idx) => (
            <div key={idx} className="gps-feature-card">
              <div className="gps-feature-image">
                <img
                  src={item.image}
                  alt={item.text || `Feature ${idx + 1}`}
                  loading="lazy"
                />
              </div>
              <div className="gps-feature-text">
                <h4>{item.text}</h4>
                {item.desc && <p>{item.desc}</p>}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Nuevas 3 Cards Inferiores */}
      {project.bottomCards && (
        <section className="gps-bottom-cards-section">
          <div className="gps-bottom-cards-grid">
            {project.bottomCards.map((card, idx) => (
              <motion.div
                key={idx}
                className="gps-bottom-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: idx * 0.2,
                  duration: 0.6,
                  ease: "easeOut",
                }}
              >
                <div className="gps-bottom-card-inner">
                  {/* CARA FRONTAL */}
                  <div className="gps-bottom-card-front">
                    <img src={card.image} alt={card.title} loading="lazy" />
                    <div className="gps-bottom-card-overlay">
                      <h3 className="gps-bottom-card-title">
                        {card.icon && (
                          <span className="gps-bottom-card-icon">
                            {getBottomCardIcon(card.icon)}
                          </span>
                        )}
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  {/* CARA TRASERA (DORSO) */}
                  <div className="gps-bottom-card-back">
                    <img
                      src={card.image}
                      alt={`${card.title} fondo`}
                      loading="lazy"
                    />
                    <p>{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Mapa Location */}
      {project.mapData && (
        <div className="gps-location-wrapper-standard">
          <Location customData={project.mapData} isProjectView={true} />
          {iframeContainer &&
            createPortal(
              <iframe
                src={project.mapData.embedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  position: "absolute",
                  top: 0,
                  left: 0,
                  zIndex: 10,
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>,
              iframeContainer,
            )}
        </div>
      )}

      {/* Modal para visualizar el Plano GPS en pantalla completa */}
      {showPlanoModal &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setShowPlanoModal(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setShowPlanoModal(false)}
            >
              ×
            </button>
            <img
              src={project.planoModalImg}
              alt="Detalle de Planta GPS"
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}

      {/* Modal para visualizar el Fondo Industrial en celulares */}
      {showBgModal &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setShowBgModal(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setShowBgModal(false)}
            >
              ×
            </button>
            <img
              src={project.etapasBg}
              alt="Fondo Industrial"
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

export const Projects = ({ isViewingProject, onProjectView }) => {
  const [viewingProject, setViewingProject] = useState(null);
  const [showMobileBackBtn, setShowMobileBackBtn] = useState(false);

  useEffect(() => {
    if (isViewingProject === false) {
      setViewingProject(null);
    }
  }, [isViewingProject]);

  // Escuchamos el evento global de cierre (Solución infalible)
  useEffect(() => {
    const handleCloseProject = () => setViewingProject(null);
    window.addEventListener("closeProjectView", handleCloseProject);
    return () =>
      window.removeEventListener("closeProjectView", handleCloseProject);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (viewingProject) {
        const section = document.getElementById("proyecto");
        if (section) {
          const rect = section.getBoundingClientRect();
          // Muestra el botón cuando scrolleamos 300px hacia abajo del inicio del proyecto
          if (rect.top < -300) {
            setShowMobileBackBtn(true);
          } else {
            setShowMobileBackBtn(false);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [viewingProject]);

  useEffect(() => {
    if (viewingProject) {
      document.body.classList.add("project-open-mobile");
    } else {
      document.body.classList.remove("project-open-mobile");
    }
    return () => document.body.classList.remove("project-open-mobile");
  }, [viewingProject]);

  const handleViewProject = (project) => {
    setViewingProject(project);
    if (onProjectView) onProjectView(true);
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo("#proyecto", { offset: 0, immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }, 10);
  };

  const handleBack = () => {
    setViewingProject(null);
    if (onProjectView) onProjectView(false);
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo("#proyecto", { offset: -80, duration: 0.8 });
      } else {
        document
          .getElementById("proyecto")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }, 10);
  };

  // Separamos el proyecto estrella (GPS tiene el id: 4) de los demás
  const starProject = projectsData.find((p) => p.id === 4);
  const originalProjects = projectsData.filter((p) => p.id !== 4 && p.id < 5);
  const newProjects = projectsData.filter((p) => p.id > 4);

  return (
    <section
      id="proyecto"
      className={`projects-section ${viewingProject ? "is-viewing-details " + viewingProject.themeClass : ""}`}
      style={
        viewingProject?.themeClass === "theme-gps" ||
        viewingProject?.themeClass === "theme-gs01"
          ? { padding: 0 }
          : {}
      }
    >
      {viewingProject && (
        <button
          className={`mobile-floating-back-btn ${showMobileBackBtn ? "show-btn" : ""}`}
          onClick={handleBack}
          aria-label="Volver a Proyectos"
        >
          <ChevronLeft size={20} /> Volver a Proyectos
        </button>
      )}
      {viewingProject && (
        <div className="project-info-card-overlay">
          {viewingProject.heroStats ? (
            <ProjectSpecificInfoCard
              stats={viewingProject.heroStats}
              themeClass={viewingProject.themeClass}
            />
          ) : (
            <HeroInfoCard />
          )}
        </div>
      )}
      {viewingProject?.themeClass === "theme-gps" ? (
        <GpsCustomView project={viewingProject} onBack={handleBack} />
      ) : viewingProject?.themeClass === "theme-gs01" ? (
        <Gs01View project={viewingProject} onBack={handleBack} />
      ) : (
        <div className="projects-container">
          {viewingProject ? (
            <>
              <Plans
                data={viewingProject.planos}
                projectName={viewingProject.name}
                brochureUrl={viewingProject.brochureUrl}
                viewBrochureOnline={viewingProject.viewBrochureOnline}
                carouselImages={viewingProject.carouselImages}
                technicalSpecs={viewingProject.technicalSpecs}
                servicios={viewingProject.servicios}
                description={viewingProject.description}
                onBack={handleBack}
                headerImage={viewingProject.headerImage || viewingProject.image}
                hideHeroTabs={viewingProject.hideHeroTabs}
              />
              {viewingProject.mapData && (
                <Location
                  customData={viewingProject.mapData}
                  isProjectView={true}
                />
              )}
            </>
          ) : (
            <>
              <div className="projects-header">
                <h2 className="title">
                  Desarrollos <span>que marcan la diferencia</span>
                </h2>
              </div>

              {/* PROYECTO ESTRELLA (GPS) DE ANCHO COMPLETO */}
              {starProject && (
                <div className="star-project-wrapper">
                  {starProject.logo && (
                    <img
                      src={starProject.logo}
                      alt={`Logo ${starProject.name}`}
                      className="star-logo"
                    />
                  )}
                  <div className="star-project-image">
                    <img
                      src={starProject.headerImage || starProject.image}
                      alt={starProject.name}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="star-status">{starProject.status}</div>
                  </div>
                  <div className="star-project-content">
                    <h3>{starProject.name}</h3>

                    <p>{starProject.location}</p>
                    <button
                      className="card-btn star-btn"
                      onClick={() => handleViewProject(starProject)}
                    >
                      Ver Detalles
                    </button>
                  </div>
                </div>
              )}

              {/* GRILLA ESTÁTICA DE LOS DEMÁS PROYECTOS */}
              <div className="projects-grid">
                {originalProjects.map((project) =>
                  project.isComingSoon ? (
                    <div
                      key={project.id}
                      className="project-card coming-soon-card"
                    >
                      <h3 className="coming-soon-title">{project.name}</h3>
                      <div className="card-overlay coming-soon-overlay">
                        <div className="card-info">
                          <h3>{project.name}</h3>
                          <div className="coming-soon-badge">
                            Próximamente...
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={project.id}
                      className={`project-card ${project.themeClass || ""}`}
                    >
                      <div className="card-image">
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="card-status">{project.status}</div>
                      </div>
                      <div className="card-overlay">
                        <div className="card-info">
                          {project.logo && (
                            <img
                              src={project.logo}
                              alt={`Logo ${project.name}`}
                              className="card-logo"
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                          <h3>{project.name}</h3>
                          <p>{project.location}</p>
                          <button
                            className="card-btn"
                            onClick={() => handleViewProject(project)}
                          >
                            Ver Detalles
                          </button>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>

              {/* NUEVOS PROYECTOS (Osadía + GS01): mitad de ancho,
                  mismo alto que el proyecto estrella */}
              {newProjects.length > 0 && (
                <div className="projects-grid half-grid">
                  {newProjects.map((project) =>
                    project.isComingSoon ? (
                      <div
                        key={project.id}
                        className="project-card coming-soon-card"
                      >
                        <h3 className="coming-soon-title">{project.name}</h3>
                        <div className="card-overlay coming-soon-overlay">
                          <div className="card-info">
                            <h3>{project.name}</h3>
                            <div className="coming-soon-badge">
                              Próximamente...
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={project.id}
                        className={`project-card ${project.themeClass || ""}`}
                      >
                        {project.logo && (
                          <img
                            src={project.logo}
                            alt={`Logo ${project.name}`}
                            className="half-card-logo"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        <div className="card-image">
                          <img
                            src={project.image}
                            alt={project.name}
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="card-status">{project.status}</div>
                        </div>
                        <div className="card-overlay">
                          <div className="card-info half-card-info">
                            <h3>{project.name}</h3>
                            <p>{project.location}</p>
                            <button
                              className="card-btn star-btn"
                              onClick={() => handleViewProject(project)}
                            >
                              Ver Detalles
                            </button>
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
};
