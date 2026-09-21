// Contador de visitas (solo en producción real: nunca en desarrollo
// ni en deploy previews de Netlify, que llevan "--" en el hostname).
// Se llama una vez al abrir la web; sessionStorage evita sumar los refresh (F5).
// Si algo falla se ignora en silencio: la página nunca se ve afectada.
const SESSION_FLAG = "molca-visit-counted"

export const trackVisit = () => {
  if (!import.meta.env.PROD || window.location.hostname.includes("--")) return

  try {
    if (sessionStorage.getItem(SESSION_FLAG)) return
    sessionStorage.setItem(SESSION_FLAG, "1")
  } catch {
    return
  }

  fetch("/api/visits", { method: "POST", keepalive: true }).catch(() => {
    // Sin conexión o función no disponible: la visita no se cuenta, nada más.
  })
}
