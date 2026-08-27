import { lazy } from "react";

// Carga diferida: cada vista se descarga solo cuando se abre ese proyecto.
const GpsView = lazy(() =>
  import("./gps/GpsView").then((m) => ({ default: m.GpsView })),
);
const Gs01View = lazy(() =>
  import("./gs01/Gs01View").then((m) => ({ default: m.Gs01View })),
);
const CasasDelRioView = lazy(() =>
  import("./casasDelRio/CasasDelRioView").then((m) => ({
    default: m.CasasDelRioView,
  })),
);
const VentusView = lazy(() =>
  import("./ventus/VentusView").then((m) => ({ default: m.VentusView })),
);
const MitreView = lazy(() =>
  import("./mitre/MitreView").then((m) => ({ default: m.MitreView })),
);
const OsadiaView = lazy(() =>
  import("./osadia/OsadiaView").then((m) => ({ default: m.OsadiaView })),
);

// Registro de vistas: cada themeClass apunta a su componente de detalle.
// Para agregar un proyecto nuevo:
//   1. Crear carpeta <proyecto>/ con data.js, <Proyecto>View.jsx y <proyecto>.css
//   2. Registrar acá el themeClass -> vista
//   3. Agregar el proyecto al array de projectsData.js
export const projectViews = {
  "theme-gps": GpsView,
  "theme-gs01": Gs01View,
  "theme-casadelrio": CasasDelRioView,
  "theme-duplex": VentusView,
  "theme-mitre": MitreView,
  "theme-osadia": OsadiaView,
};