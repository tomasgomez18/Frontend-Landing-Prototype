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
| `framer-motion` | ✅ | Animaciones en `gps/GpsView.jsx`, `Plans.jsx`, `Location.jsx` |
| `motion` (alias `motion/react`) | ✅ | Animaciones en `About.jsx`, `Showcase.jsx`, `WelcomeScreen.jsx`, `gs01/Gs01View.jsx`. **Es el mismo paquete que framer-motion** (API idéntica) |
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
2. Con `isViewingProject=true`: `Navbar` cambia sus secciones a (`inicio-back`, `proyectos-back`, `ubicacion`), `Home` oculta Hero/Gallery/About/Showcase y `Projects` resuelve la vista de detalle desde el **registro `projectViews.js`** (mapeo `themeClass` → componente, ej. `theme-gps` → `GpsView`). **Las vistas son lazy** (`React.lazy`): se descargan solo al abrir el proyecto, y `prefetchView(themeClass)` las precarga al pasar el mouse por la card.
3. Cerrar: `handleBack` → `onProjectView(false)`. Además existe el **evento global** `window.dispatchEvent(new Event("closeProjectView"))` que `Projects` escucha (`window.addEventListener("closeProjectView", ...)`) — es la solución infalible de cierre, usada por el Navbar.

**Regla:** al agregar cualquier forma de navegación, usá `scrollTo` de `src/utils/scroll.js` (centraliza `window.lenis.scrollTo` + fallback a `window.scrollTo`). NO escribas la lógica de lenis a mano en cada componente.

### Lazy loading
`Home.jsx` importa `About`, `Showcase`, `Gallery`, `Footer` con `React.lazy` + `Suspense` (patrón con `.then((module) => ({ default: module.X }))` porque son `export const`). No convertir a import estático sin revisar impacto de bundle. Lo mismo aplica a las vistas de proyecto en `projectViews.js`.

### Componentes compartidos
- `src/components/ui/` — `HeroInfoCard` + `AnimatedCounter` (tarjeta de stats del hero, usada por `Hero` y por `Projects`).
- `src/components/projects/shared/` — `ProjectHeroBanner`, `FeaturesGallery`, `BottomCards` (secciones comunes de las vistas custom GPS/GS01; el prefijo `gps-`/`gs01-` de las clases se pasa por prop).

## 5. Datos de proyectos (dónde se edita el contenido)

### Estructura de carpetas (UN proyecto = UNA carpeta)

```
src/components/projects/
├── Projects.jsx        <- grilla + router (resuelve la vista vía projectViews.js)
├── Projects.css        <- SOLO estilos genéricos (grilla, cards, hero detalle, carrusel)
├── ProjectCard.jsx     <- tarjeta de la grilla (variantes "grid" y "half") + ComingSoonCard
├── StandardProjectView.jsx <- detalle estándar (Plans + mapa), fallback del router
├── projectsData.js     <- agregador: junta los 6 proyectos en un array
├── projectViews.js     <- REGISTRO LAZY (React.lazy): themeClass -> componente de detalle
├── templateTheme.css   <- plantilla .theme-nuevo para proyectos futuros
├── shared/             <- ProjectHeroBanner, FeaturesGallery, BottomCards (vistas custom)
├── gps/                <- data.js + GpsView.jsx + GpsView.css
├── gs01/               <- data.js + Gs01View.jsx + Gs01View.css
├── casasDelRio/        <- data.js + CasasDelRioView.jsx + casasDelRio.css
├── ventus/             <- data.js + VentusView.jsx + ventus.css
├── mitre/              <- data.js + MitreView.jsx + mitre.css
└── osadia/             <- data.js + OsadiaView.jsx + osadia.css
```

**Para agregar un proyecto nuevo:**
1. Copiá `templateTheme.css` a `tuProyecto/tuProyecto.css` y renombrá `theme-nuevo` por tu `themeClass`.
2. Creá `tuProyecto/data.js` (exporta `tuProyectoProject` con `id`, `name`, `themeClass`, `planos[]`, `mapData`, etc.).
3. Creá `tuProyecto/TuProyectoView.jsx` (podés copiar `CasasDelRioView.jsx` si usa el detalle estándar).
4. Registrá el `themeClass` en `projectViews.js` y agregá el proyecto al array de `projectsData.js`.

**Para modificar un proyecto:** tocá SOLO su carpeta (data.js para textos/imágenes, su `.css` para colores, su `View.jsx` para estructura). No toques `Projects.jsx` ni `Plans.jsx`.

### `src/components/projects/projectsData.js`
- Array de proyectos. **El GPS (`id: 4`) NO está acá** — se inserta desde `gps/data.js` con `{ ...gpsProject, viewBrochureOnline: true }`. Igual GS01 (`gs01/data.js`).
- Proyectos con `isComingSoon: true` se renderizan como tarjeta "Próximamente".
- `starProject` = el de `id: 4` (GPS) → se muestra en ancho completo. Los demás en grilla.

### `src/components/projects/gps/GpsView.jsx` (y `gs01/Gs01View.jsx`)
- Vistas custom (industrial brutalista) con etapas, bottomCards, featuresGallery, modales con `createPortal`. `Gs01View` embebe `Plans` adentro y oculta el hero propio con CSS.

### `Plans` (motor de detalle estándar, compartido)
Props clave de `Plans`: `data` (planos/tipologías), `projectName`, `brochureUrl`, `viewBrochureOnline`, `carouselImages`, `technicalSpecs`, `servicios`, `description`, `onBack`, `headerImage`, `hideHeroTabs`, `useDropdownTabs`.

`Plans.jsx` es un orquestador: sus secciones viven en `src/components/plans/`:
- `ProjectCarousel.jsx` — carrusel cover-flow con botoneras adentro
- `TypologySpecs.jsx` — specs horizontales (logo, m², ambientes, servicios, terminaciones)
- `TechnicalViewer.jsx` — visor técnico (foto card azul + plano + axonometría + tabs de planta)
- `Lightbox.jsx` — modal de ampliación de imágenes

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
- **No** pegar URLs de Cloudinary directo en `src`/`href` (excepto el video del Hero y las URLs de `etapas[].icon` en gps/data.js, que ya están crudas).
- Imágenes locales del proyecto: `public/img/` (se referencian como `/img/...`) y `src/assets/` (se importan como módulo, ej. logos de clientes y logos constructora/desarrolladora).
- Algunas URLs ya traen `c_scale,w_1200` o `c_scale,w_800` (optimización de ancho) — respetar el patrón existente al agregar imágenes grandes.

## 7. Archivos que NO se tocan (basura o huérfanos)

- `dist/`, `node_modules/` — generados.

## 8. Iconos de datos (strings, no componentes)

Los datos usan nombres de iconos como strings. **Todos los mapeos viven en `src/utils/icons.jsx`** (un solo lugar, un solo switch por categoría):

- `getStatIcon` (heroStats de proyectos): `Maximize`, `Home`, `Layers`, `MapPin`, `Store`, `Warehouse`, `Car`, `BedDouble`, `Sprout`, `Sun`, `KeyRound`, `CircleDollarSign`, `Pickaxe`, `TreeDeciduous`
- `getFeatureIcon` (features de tipologías): `Sofa`, `Utensils`, `BedDouble`, `Bath`, `Flame`, `Droplets`, `Sun`, `Car`, `SunSnow`, `FlameKindling`, `WashingMachine`, `Warehouse`, `Sprout`, `Armchair`, `Storefront` (→ Store), `CloudSun`, `Coffee`
- `getPointIcon` (points de mapas): `MapPin`, `Clock`, `Car` (y strings de gps/data.js: `Navigation`, `Factory` — caen al default)
- `getBottomCardIcon` (cards flip-3D): `Store`, `Warehouse`, `Maximize`, o URL de imagen de logo (GPS agrega zoom propio en `GpsView`)

**Regla:** si agregás un icono nuevo en datos, agregá su caso en `utils/icons.jsx` o el default lo reemplaza.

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
4. **`GpsView`** inyecta el iframe de Google Maps con `createPortal` sobre `.map-frame` con un `setTimeout(200ms)` — no cambiar el selector `.gps-master-container .map-frame`.
5. **Navbar en modo proyecto** usa ids `inicio-back`/`proyectos-back` que NO existen en el DOM (mapeo especial en el scroll-spy) — no "corregirlo" a menos que se cambie la lógica completa.
6. **Imágenes en galería de clientes**: `Showcase.jsx` carga `src/assets/clientes/*.png` con `import.meta.glob` y las **ordena numéricamente por nombre** (`1.png`...`35.png`). Al agregar un logo nuevo, nombrarlo con número correlativo.
7. **IDs duplicados**: `Hero` y la sección `#inicio`; `Gallery` también usa `id="galeria"` — las secciones de Home envuelven componentes que YA tienen su id; no agregar ids repetidos.
8. **`#root` tiene `overflow-x: hidden`** — animaciones que se salgan del viewport horizontal quedarán recortadas.
9. Fuente global: `Inter` (index.html + index.css con `!important`).
10. Fondo base del body: `#0d2f49`; el CSS por componente define sus propios fondos (ej. `#0f172a` en secciones oscuras).

## 11. Contador de visitas (Netlify Function + Upstash Redis)

- `netlify/functions/visits.mjs` (ruta `/api/visits`): `POST` suma 1 visita con `INCR`; `GET ?key=...` devuelve el total solo con la clave secreta (página HTML para los dueños; JSON si el cliente no acepta HTML).
- `src/utils/visits.js` (`trackVisit`) se llama desde un `useEffect` de `App.jsx`: solo corre en producción real (no en `npm run dev` ni en deploy previews, que tienen `--` en el hostname) y usa `sessionStorage` para no contar los refresh (F5).
- Variables de entorno en Netlify (NO van en el repo): `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `VISITS_KEY`.
- No romper: si Upstash o la función fallan, la web sigue igual (todo va en `try/catch` y el `POST` público nunca revela el número). No agregar redirects catch-all que tapen `/api/visits`.