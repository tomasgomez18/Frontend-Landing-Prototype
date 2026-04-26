import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Projects.css";
import Plans from "../plans/Plans";
import Location from "../location/Location";
import CasasDelRioBrochure from "../../assets/pdf/MOLCA_Casas del Rio-Brochure Marzo.pdf";
import DuplexLibertadBrochure from "../../assets/pdf/MOLCA-Duplex Libertad-brochure.pdf";
import EdificioMitreBrochure from "../../assets/pdf/MOLCA_Mitre2695-Brochure.pdf";
import { getImageUrl } from "../../utils/cloudinary";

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
const CR14 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012106/CR4_xiwqge.png",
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
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886718/CR_mapa_mspqdw.png",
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
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886750/DL_mapa_hsdnux.png",
);
const DL9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011958/DL2_nhncaa.png",
);
const DL10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011967/DL5_xxeevb.png",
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
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776744118/Dise%C3%B1o_sin_t%C3%ADtulo_28_nhiayo.png",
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
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886787/M_mapa_bovrzp.png",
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
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012000/LOGO1_ilahor.png",
);
const LogoEM = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011868/LOGO1_o7sjkz.png",
);

export const projectsData = [
  {
    id: 4,
    name: "GPS - Green Park Storage",
    location: "Salta Capital",
    status: "LANZAMIENTO 2026",
    category: "Lanzamiento",
    // TEMPORAL: Usamos las imágenes de Mitre para que no tire error.
    image: EM4,
    logo: LogoEM,
    typologyLogo: EMLOGO,
    headerImage: EM4,
    description:
      "Un nuevo concepto en espacios de almacenamiento y logística. GPS está diseñado con infraestructura de primer nivel para brindar soluciones eficientes y seguras a tu medida.",
    brochureUrl: null,
    themeClass: "theme-nuevo",
    carouselImages: [EM4, EM3, EM2],
    servicios: [
      "Seguridad 24hs",
      "Control de acceso automático",
      "Monitoreo por cámaras CCTV",
      "Amplias calles de circulación",
    ],
    technicalSpecs: [
      {
        icon: "Award",
        title: "Calidad Constructiva",
        features: [
          "Estructura metálica de alta resistencia",
          "Pisos industriales para tránsito pesado",
          "Iluminación LED de bajo consumo",
          "Portones automatizados",
        ],
      },
    ],
    planos: [
      {
        id: 400,
        tipo: "GPS GENERAL",
        subtitle: "Masterplan",
        sup: "Consultar",
        supLabel: "Totales",
        img: EM4,
        specsImages: [EM4],
        carouselImages: [EM4, EM3, EM2],
        axonometriaImages: [EM4],
        planoImages: [EM4],
        typologyLogo: EMLOGO,
        leftTitle: "Infraestructura",
        rightTitle: "Detalles",
        features: [
          { text: "Acceso vehicular pesado", icon: "Car" },
          { text: "Estacionamiento", icon: "Car" },
          { text: "Vigilancia", icon: "Award" },
        ],
        technicalSpecs: [
          {
            features: [
              "Calles interiores pavimentadas",
              "Desagües pluviales integrados",
              "Cerco perimetral de seguridad",
            ],
          },
        ],
      },
      {
        id: 401,
        tipo: "TIPOLOGÍA a",
        subtitle: "Unidad de Almacenamiento",
        sup: "50 m²",
        supLabel: "Cubiertos",
        sup2: "10 m²",
        sup2Label: "Descubiertos",
        img: EM3,
        typologyLogo: EMLOGO,
        specsImages: [EM3],
        carouselImages: [EM3, EM2],
        axonometriaImages: [EM3],
        planoImages: [EM3],
        features: [
          { text: "Espacio de guardado", icon: "Warehouse" },
          { text: "Doble altura libre", icon: "Sun" },
        ],
        technicalSpecs: [
          {
            features: [
              "Piso de hormigón alisado",
              "Cubierta térmica",
              "Cortina metálica enrollable",
            ],
          },
        ],
      },
    ],
    mapData: {
      locationDesc:
        "Situado estratégicamente para optimizar la logística, con conexión rápida a las principales rutas y avenidas de la ciudad.",
      mapImage: EM4,
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Ruta+9+Salta",
      points: [
        { name: "Ruta Nacional", time: "2 min", icon: "MapPin" },
        { name: "Centro Comercial", time: "10 min", icon: "ShoppingBag" },
      ],
    },
  },
  {
    id: 1,
    name: "Casas del Río",
    location: "San Lorenzo, Salta",
    status: "EN OBRA",
    category: "Casas del Río",
    image: CR1,
    logo: LogoCR,
    headerImage: CR7,
    description:
      "Ubicado en una de las zonas más tranquilas de San Lorenzo. Un desarrollo residencial pensado para quienes buscan vivir mejor, en equilibrio con la naturaleza, sin resignar confort ni ubicación. Cada metro cuadrado está diseñado para aprovechar la luz natural y potenciar la conexión armónica con el exterior.",
    brochureUrl: CasasDelRioBrochure,
    themeClass: "theme-casadelrio",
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
        carouselImages: [CR4, CR8, CR21, CR14], // <-- AQUÍ PUEDES AGREGAR/QUITAR IMÁGENES PARA LA TIPOLOGÍA A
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
      linkUrl: "https://maps.app.goo.gl/XZmZg2dbMKSggiFF7",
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
    name: "Dúplex Libertad",
    location: "Salta Capital",
    status: "EN OBRA",
    category: "Dúplex Libertad",
    image: DL1,
    logo: LogoDL,
    description:
      "Libertad nace como un punto de partida: un lugar estratégico para quienes eligen construir una nueva etapa, con visión, con acción y con propósito. Estos dúplex están pensados para acompañarte en ese camino, donde cada día suma, cada paso cuenta y el futuro se construye desde el presente.",
    brochureUrl: DuplexLibertadBrochure,
    themeClass: "theme-duplex",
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
        tipo: "DÚPLEX LIBERTAD",
        subtitle: "Dúplex 2 Plantas",
        sup: "87,37 m²",
        img: DL5,
        typologyLogo: CRLOGOa, // <-- ACÁ ES DONDE VA, ADENTRO DE LA TIPOLOGÍA
        specsImages: [DL9, DL10], // <-- Puse 2 fotos porque el dúplex tiene Planta Baja y Alta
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
        "Ubicado en la zona del Hiper Libertad, este proyecto es el punto de proyección perfecto. Te conecta rápido, sin depender del centro. Ideal para quienes están en etapa de crecimiento.",
      mapImage: DL8, // <--- IMAGEN DEL MAPA DUPLEX LIBERTAD (Cambiala luego)
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://maps.app.goo.gl/UsiLAWKudGtk7sfaA",
      points: [
        { name: "Hiper Libertad", time: "2 min", icon: "ShoppingBag" },
        { name: "Jockey Club", time: "5 min", icon: "MapPin" },
        { name: "Centro de Convenciones", time: "5 min", icon: "Users" },
        { name: "Paseo Libertad", time: "2 min", icon: "Users" },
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
    description:
      "Ubicado en una zona privilegiada de Salta, Mitre 2695 redefine el concepto de vivir en la ciudad. Un desarrollo diseñado con altos estándares de calidad, espacios luminosos y terminaciones exclusivas para quienes buscan confort, seguridad y cercanía a todo.",
    brochureUrl: EdificioMitreBrochure,
    themeClass: "theme-mitre",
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
        tipo: "MITRE 2695",
        subtitle: "General del Edificio",
        sup: "Múltiples",
        img: EM1,
        specsImages: [EM1, EM1], // Fotos para Planta Baja y Terraza
        carouselImages: [EM2, EM5, EM3, EM4],
        axonometriaImages: [EM8, EM8] /* [0: Planta Baja, 1: Terraza] */,
        planoImages: [EM9, EM10] /* [0: Planta Baja, 1: Terraza] */,
        typologyLogo: EMLOGO,
        leftTitle: "Espacios",
        rightTitle: "Terminaciones",
        floorData: [
          {
            tabLabel: "Planta Baja",
            subtitle: "Planta Baja",
            features: [
              { text: "Excelente Ubicación", icon: "Sun" },
              { text: "Hall de Ingreso", icon: "Sofa" },
              { text: "8 Cocheras Cubiertas", icon: "Car" },
              { text: "Local Comercial", icon: "Storefront" },
            ],
          },
          {
            tabLabel: "Terraza",
            subtitle: "Terraza",

            typologyLogo: EMLOGO,
            features: [{ text: "18 Bauleras", icon: "Warehouse" }],
          },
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
    ],
    mapData: {
      locationDesc:
        "Situado en la calle Bartolomé Mitre 2695, este edificio se encuentra en una zona estratégica de la ciudad, con accesos rápidos y conexión directa a las principales avenidas. A solo 5 minutos de supermercados, farmacias, estaciones de servicio, shoppings, clubes sociales deportivos y reconocidas universidades.",
      mapImage: EM22, // <--- IMAGEN DEL MAPA EDIFICIO MITRE
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Salta+Centro",
      points: [
        { name: "UNSA", time: "3 min", icon: "GraduationCap" },
        { name: "UCASAL", time: "5 min", icon: "BookOpen" },
        { name: "Polo Club", time: "3 min", icon: "GraduationCap" },
        { name: "BAL SALTA", time: "5 min", icon: "BookOpen" },
      ],
    },
  },
];

export const Projects = ({ isViewingProject, onProjectView }) => {
  const [viewingProject, setViewingProject] = useState(null);
  const carouselRef = useRef(null);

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

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 430; // 400px de la tarjeta + 30px del espacio (gap)
      carouselRef.current.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="proyecto"
      className={`projects-section ${viewingProject ? "is-viewing-details " + viewingProject.themeClass : ""}`}
    >
      <div className="projects-container">
        {viewingProject ? (
          <>
            <Plans
              data={viewingProject.planos}
              projectName={viewingProject.name}
              brochureUrl={viewingProject.brochureUrl}
              carouselImages={viewingProject.carouselImages}
              technicalSpecs={viewingProject.technicalSpecs}
              servicios={viewingProject.servicios}
              description={viewingProject.description}
              onBack={handleBack}
              headerImage={viewingProject.headerImage || viewingProject.image}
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
              <span className="subtitle">Portfolio</span>
              <h2 className="title">
                Desarrollos que <span>marcan la diferencia</span>
              </h2>
            </div>
            <div className="projects-carousel-wrapper">
              <button
                className="carousel-nav-btn prev"
                onClick={() => scrollCarousel(-1)}
              >
                <ChevronLeft size={24} />
              </button>
              <div className="projects-grid" ref={carouselRef}>
                {projectsData.map((project) => (
                  <div key={project.id} className="project-card">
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
                ))}
              </div>
              <button
                className="carousel-nav-btn next"
                onClick={() => scrollCarousel(1)}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;
