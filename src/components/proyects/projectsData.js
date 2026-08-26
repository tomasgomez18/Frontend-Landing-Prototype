import { getImageUrl } from "../../utils/cloudinary";
import { gpsProject } from "./gpsData";
import { gs01Project } from "./gs01Data";

const CasasDelRioBrochure = "/pdf/MOLCA_CasasdelRio.pdf";
const DuplexVentusBrochure = "/pdf/MOLCA_DuplexVentus.pdf";
const EdificioMitreBrochure = "/pdf/MOLCA_EdificioMitre.pdf";
const OsadiaBrochure = "/pdf/MOLCA-BrochureOSADÍA.pdf";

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
