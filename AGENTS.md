# AGENTS.md — Guía del Proyecto MOLCA Landing

> Lee este archivo completo ANTES de hacer cualquier modificación. Contiene las reglas que evitan romper la web.

## 1. Identidad del proyecto

- **Qué es:** Landing page corporativa de **MOLCA** (constructora y desarrolladora inmobiliaria de Salta, Argentina).
- **Stack:** React 19 + Vite 8, **JavaScript puro (JSX, sin TypeScript)**.
- **Sin router:** la navegación entre "inicio" y "detalle de proyecto" se maneja con estado en React, NO con react-router.
- **Sin Tailwind:** cada componente tiene su propio archivo CSS (`.css` plano, sin módulos).
- **Idioma de código:** comentarios y textos visibles en español.

## 2. Comandos

```bash
npm run dev      # servidor de desarrollo (vite)
npm run build    # build de producción (vite build -> dist/)
npm run lint     # eslint .  (no-unused-vars es ERROR)
npm run preview  # previsualizar el build
```

- `dist/` está en `.gitignore` (no editar, no commitejar).
- Después de un build se puede regenerar `dist/` solo si el usuario lo pide.

## 3. Dependencias (qué se usa y qué NO)

| Paquete | Estado | Uso |
|---|---|---|
| `react` / `react-dom` ^19 | ✅ | Framework |
| `vite` + `@vitejs/plugin-react` | ✅ | Build/dev |
| `@studio-freight/lenis` | ✅ | Scroll suave global. **La instancia vive en `window.lenis`** |
| `framer-motion` | ✅ | Animaciones en `Projects.jsx`, `Plans.jsx`, `Location.jsx` |
| `motion` (alias `motion/react`) | ✅ | Animaciones en `About.jsx`, `Showcase.jsx`, `WelcomeScreen.jsx`. **Es el mismo paquete que framer-motion** (API idéntica) |
| `lucide-react` | ✅ | Iconos |
| `sweetalert2` | ⚠️ | **Instalado pero NO se usa en ningún componente.** No importarlo |
| `eslint`, plugins | ✅ | Solo lint |

### Regla de motion
No mezclar nuevos imports de `framer-motion` y `motion/react` en el MISMO archivo. Al crear un archivo nuevo, usá `motion/react` (es el estándar más nuevo del repo). Al editar uno existente, respetá lo que ya importa ese archivo.

## 4. Arquitectura y flujo de navegación

```
index.html
└── src/main.jsx
    └── App.jsx            <- crea Lenis (window.lenis), estado isViewingProject
        ├── Navbar.jsx     <- nav inferior, scroll-spy por sección
        └── Home.jsx       <- ordena las secciones; lazy-load de About/Showcase/Gallery/Footer
```

### Secciones y sus IDs (usados por el scroll-spy y la navegación)
| ID | Componente | Notas |
|---|---|---|
| `inicio` | Hero | Video de Cloudinary de fondo |
| `proyecto` | Projects | Contiene la grilla y la vista de detalle |
| `galeria` | Gallery | Con `margin-top: -80px`, `z-index: 2` |
| `nosotros` | About | Constructora + Desarrolladora |
| `showcase` | Showcase | Obras terminadas (coverflow) + clientes |
| `ubicacion` | Location | Solo visible en vista de proyecto |

### Flujo de "Ver Detalles" (MUY IMPORTANTE, es el corazón del proyecto)
1. `Projects.handleViewProject(project)` setea `viewingProject` y llama `onProjectView(true)` → `isViewingProject = true` en `App`.
2. Con `isViewingProject=true`: `Navbar` cambia sus secciones a (`inicio-back`, `proyectos-back`, `ubicacion`), `Home` oculta Hero/Gallery/About/Showcase y `Projects` muestra el detalle (`Plans` o `GpsCustomView`).
3. Cerrar: `handleBack` → `onProjectView(false)`. Además existe el **evento global** `window.dispatchEvent(new Event("closeProjectView"))` que `Projects` escucha (`window.addEventListener("closeProjectView", ...)`) — es la solución infalible de cierre, usada por el Navbar.

**Regla:** al agregar cualquier forma de navegación, usá `window.lenis.scrollTo` SIEMPRE con fallback a `scrollIntoView`/`window.scrollTo` (mismo patrón que `Navbar.scrollToSection`, `Plans.scrollToViewer`, `Projects.handleBack`).

### Lazy loading
`Home.jsx` importa `About`, `Showcase`, `Gallery`, `Footer` con `React.lazy` + `Suspense` (patrón con `.then((module) => ({ default: module.X }))` porque son `export const`). No convertir a import estático sin revisar impacto de bundle.

## 5. Datos de proyectos (dónde se edita el contenido)

### `src/components/proyects/Projects.jsx`
- Constantes de imágenes Cloudinary (CR1..CR21, DL1..DL8, EM1..EM22, logos, fotos de cards) al inicio.
- `projectsData` (exportado): array de proyectos. **El GPS (`id: 4`) NO está en este archivo** — se inserta desde `gpsData.js` con `{ ...gpsProject, viewBrochureOnline: true }`.
- Proyectos con `isComingSoon: true` (ids 5, 6, 7) se renderizan como tarjeta "Próximamente".
- `starProject` = el de `id: 4` (GPS) → se muestra en ancho completo. Los demás en grilla.

### `src/components/proyects/gpsData.js`
- `gpsProject` con `themeClass: "theme-gps"` → dispara `GpsCustomView` (vista industrial custom con etapas, bottomCards, featuresGallery, modales con `createPortal`).

### `src/components/proyects/Projects.jsx` → `Plans` (detalle general)
Props clave de `Plans`: `data` (planos/tipologías), `projectName`, `brochureUrl`, `viewBrochureOnline`, `carouselImages`, `technicalSpecs`, `servicios`, `description`, `onBack`, `headerImage`.

**Estructura de una tipología (`planos[]`) — campos que lee `Plans.jsx`:**
- `id`, `tipo`, `subtitle`, `sup` / `supLabel`, `sup2` / `sup2Label`
- `img`, `typologyLogo`, `specsImages[]` (foto de la card azul, indexada por planta), `carouselImages[]`, `axonometriaImages[]` (por planta), `planoImages[]` (por planta)
- `floorData[]` (por planta: `subtitle`, `sup`, `features[]`, `tabLabel`)
- `features[]` con `{ text, icon }` (icon = string, ver §8)
- `technicalSpecs[]` con `{ icon, title, features[] }`
- Flags: `vendida` (pinta "VENDIDA"), `hideServicios`, `hideTerminaciones`, `hideAmbientes`, `hideLeftTitle`, `leftTitle`, `rightTitle`

**`mapData`** por proyecto: `locationDesc`, `mapImage`, `embedUrl` (iframe Google Maps), `linkUrl`, `points[]` (`{ name, time, icon }`).

### Brochures PDF
En `public/pdf/` (MOLCA_Brochure Institucional.pdf, MOLCA_CasasdelRio.pdf, MOLCA_DuplexVentus.pdf, MOLCA_EdificioMitre.pdf, MOLCA_GPS.pdf). Referencias con rutas absolutas `/pdf/...`.

## 6. Cloudinary (REGLAS DE ORO)

- **Todas** las imágenes remotas pasan por `getImageUrl()` de `src/utils/cloudinary.js`.
- Acepta URL completa (inyecta `f_auto,q_auto` automáticamente) o publicId.
- Cloud name: `da1hje3a1`.
- **No** pegar URLs de Cloudinary directo en `src`/`href` (excepto el video del Hero y las URLs de `etapas[].icon` en gpsData.js, que ya están crudas).
- Imágenes locales del proyecto: `public/img/` (se referencian como `/img/...`) y `src/assets/` (se importan como módulo, ej. logos de clientes y logos constructora/desarrolladora).
- Algunas URLs ya traen `c_scale,w_1200` o `c_scale,w_800` (optimización de ancho) — respetar el patrón existente al agregar imágenes grandes.

## 7. Archivos que NO se tocan (basura o huérfanos)

- **`MOLDES.md`** — archivo scratch con CSS/JSX viejo de una versión anterior del Showcase. **Ignorarlo, no copiar nada de ahí.**
- **`src/components/proyects/TechnicalSpecs.jsx`** + `.css` — huérfano, no se importa.
- **`src/components/plans/TipologiaCarousel.jsx`** + `.css` — huérfano, no se importa.
- `dist/`, `node_modules/` — generados.

## 8. Iconos de datos (strings, no componentes)

Los datos usan nombres de iconos como strings. Mapeos existentes:

- `Projects.jsx` `getStatIcon` (heroStats): `Maximize`, `Home`, `Layers`, `MapPin`, `Store`, `Warehouse`, `Car`, `BedDouble`, `Sprout`, `Sun`
- `Plans.jsx` `getFeatureIcon` (features): `Sofa`, `Utensils`, `BedDouble`, `Bath`, `Flame`, `Droplets`, `Sun`, `Car`, `SunSnow`, `FlameKindling`, `WashingMachine`, `Warehouse`, `Sprout`, `Armchair`, `Storefront` (→ Store), `CloudSun`, `Coffee`
- `Plans.jsx` `getIcon` (specs): `Settings`, `Grid`, `Droplets`, `Award`
- `Location.jsx` `getIcon` (points): `MapPin`, `Clock`, `Car` (y strings de gpsData: `Navigation`, `Factory`)
- `GpsCustomView` `getBottomCardIcon`: `Store`, `Warehouse`, `Maximize`, o URL de imagen de logo

**Regla:** si agregás un icono nuevo en datos, agregá su caso al switch correspondiente o el default lo reemplaza.

## 9. Convenciones de código

- Comillas **dobles**, **sin punto y coma** al final (estilo del repo).
- Componentes: `export const Nombre = () => {...}` (excepto `Plans.jsx` que exporta `Plans` con `export` + `default` al final; los demás también tienen `export default` al final).
- ESLint: `no-unused-vars` es **error** (`varsIgnorePattern: '^[A-Z_]'`). Importar solo lo que se usa.
- Comentarios en español; el repo usa `// --- SECCIÓN ---` y `<-- COMENTARIO -->` dentro de datos.
- Estados con `useState`, refs con `useRef`, animaciones al entrar en viewport con `whileInView` + `viewport={{ once: true, margin: "-50px" }}` (patrón estándar del repo).
- Ease estándar: `[0.2, 0.8, 0.2, 1]`.

## 10. Detalles que suelen romperse (checklist al modificar)

1. **`window.lenis` puede ser null** (ej. tras desmontar App) — siempre con fallback.
2. **`scrollRestoration = 'manual'`** en App — no quitar.
3. **`WelcomeScreen`** bloquea scroll 2.5s al montar — si se testea rápido, esperar.
4. **`GpsCustomView`** inyecta el iframe de Google Maps con `createPortal` sobre `.map-frame` con un `setTimeout(200ms)` — no cambiar el selector `.gps-master-container .map-frame`.
5. **Navbar en modo proyecto** usa ids `inicio-back`/`proyectos-back` que NO existen en el DOM (mapeo especial en el scroll-spy) — no "corregirlo" a menos que se cambie la lógica completa.
6. **Imágenes en galería de clientes**: `Showcase.jsx` carga `src/assets/clientes/*.png` con `import.meta.glob` y las **ordena numéricamente por nombre** (`1.png`...`35.png`). Al agregar un logo nuevo, nombrarlo con número correlativo.
7. **IDs duplicados**: `Hero` y la sección `#inicio`; `Gallery` también usa `id="galeria"` — las secciones de Home envuelven componentes que YA tienen su id; no agregar ids repetidos.
8. **`#root` tiene `overflow-x: hidden`** — animaciones que se salgan del viewport horizontal quedarán recortadas.
9. Fuente global: `Inter` (index.html + index.css con `!important`).
10. Fondo base del body: `#0d2f49`; el CSS por componente define sus propios fondos (ej. `#0f172a` en secciones oscuras).