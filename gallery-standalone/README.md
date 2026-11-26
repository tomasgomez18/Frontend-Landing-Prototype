# Gallery Standalone - Componente Reutilizable

Copia lista para usar del componente **Gallery** (acordeón de imágenes + lightbox) sin dependencias del proyecto original.

---

## Estructura de archivos

```
gallery-standalone/
├── src/
│   ├── components/
│   │   └── gallery/
│   │       ├── Gallery.jsx      # Componente principal (autocontenido)
│   │       └── Gallery.css      # Estilos completos (213 líneas)
│   └── utils/                   # (vacío - no se necesita cloudinary)
└── public/
    └── img/
        └── molca1.png           # Watermark del lightbox (reemplazar)
```

---

## Instalación en tu nuevo proyecto

### 1. Copiar archivos
```bash
# Desde la raíz de tu nuevo proyecto:
cp -r gallery-standalone/src/components/gallery src/components/
cp -r gallery-standalone/public/img public/
```

### 2. Instalar dependencia única
```bash
npm i lucide-react
```

### 3. Usar el componente

**Importación directa:**
```jsx
import { Gallery } from "./components/gallery/Gallery";
import "./components/gallery/Gallery.css";

function App() {
  return <Gallery />;
}
```

**Importación lazy (recomendado para performance):**
```jsx
import { Suspense, lazy } from "react";

const Gallery = lazy(() =>
  import("./components/gallery/Gallery").then((m) => ({ default: m.Gallery }))
);

function App() {
  return (
    <Suspense fallback={<div style={{ minHeight: "50vh" }} />}>
      <Gallery />
    </Suspense>
  );
}
```

---

## Personalización obligatoria

### 1. Cambiar las imágenes
Edita `src/components/gallery/Gallery.jsx` → array `galleryImages` (líneas 13-60):

```jsx
const galleryImages = [
  {
    id: 1,
    src: "https://tu-cdn.com/imagen1.jpg",   // URL directa (sin cloudinary)
    title: "Mi Proyecto",
    size: "large",                            // "large" | "wide" | "small"
    logo: "https://tu-cdn.com/logo1.png",     // opcional
    logoClass: "mi-clase-custom",             // opcional
  },
  // ... más objetos
];
```

**Tamaños disponibles:**
| size | Comportamiento |
|------|----------------|
| `large` | Se expande más al activar (flex: 6) |
| `wide`  | Ancho medio |
| `small` | Más estrecho |

### 2. Reemplazar watermark
Sustituye `public/img/molca1.png` por tu logo (mismo nombre o actualiza la línea 123 en Gallery.jsx):
```jsx
<img src="/img/tu-logo.png" alt="Tu Marca" className="lightbox-watermark" />
```

### 3. Cambiar título de la sección (opcional)
Línea 95 en Gallery.jsx:
```jsx
<h2 className="gallery-title">
  Descubre <span>Tus Espacios</span>
</h2>
```

---

## Qué NO necesitas del proyecto original

| Archivo/Dependencia | ¿Se usa? | Acción |
|---------------------|----------|--------|
| `src/utils/cloudinary.js` | ❌ | **Eliminado** - usa URLs directas |
| `Lenis` / scroll suave | ❌ | No requerido |
| `framer-motion` / `motion` | ❌ | No requerido |
| `react-router` | ❌ | No requerido |
| Context / estado global | ❌ | Componente autónomo |

---

## Funcionalidades incluidas

- ✅ Acordeón horizontal (desktop) / vertical (mobile <900px)
- ✅ Auto-rotación cada 4s (pausa en hover)
- ✅ Lightbox con backdrop blur + botón cerrar (X)
- ✅ Watermark en lightbox (esquina inferior derecha)
- ✅ IntersectionObserver: auto-rotación solo cuando es visible
- ✅ Clase `.lightbox-active` en `<body>` para ocultar nav/extras
- ✅ Responsive completo (breakpoints 900px y 600px)
- ✅ Lazy loading nativo en imágenes (`loading="lazy"`)
- ✅ Accesibilidad: `aria-label` en botón cerrar, `alt` en imágenes

---

## Estructura CSS clave (para ajustes)

```css
.gallery-section         /* Contenedor principal - fondo #0f3b62 */
.gallery-container       /* Max-width 1300px + padding 40px */
.gallery-accordion       /* Flex container - height 550px (700px mobile) */
.gallery-accordion-item  /* Flex: 1 base, flex: 6 activo */
.gallery-overlay         /* Gradiente oscuro + contenido */
.lightbox                /* Fixed full-screen, z-index 999999 */
body.lightbox-active     /* Oculta .nav-desktop, .nav-mobile, .whatsapp-float-btn */
```

---

## Nota sobre z-index

El componente original se montaba dentro de un wrapper con `z-index: 2` y `margin-top: -80px` (en `Home.jsx`). Si necesitas ese solapamiento, envuelve `<Gallery />` así:

```jsx
<div style={{ marginTop: "-80px", position: "relative", zIndex: 2 }}>
  <Gallery />
</div>
```

---

## Licencia

Código extraído del proyecto MOLCA Landing. Libre para reutilizar y modificar.