// Contador de visitas de la landing (MOLCA).
//
// - POST /api/visits              -> suma 1 visita (lo llama la web en producción)
// - GET  /api/visits?key=CLAVE    -> devuelve el total (solo para los dueños)
//
// Variables de entorno requeridas en Netlify:
//   UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, VISITS_KEY
const COUNTER_KEY = "molca:visits"

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  })

// Envía un comando a Upstash Redis por su API REST (sin SDK, sin dependencias).
const redisCommand = async (command) => {
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env

  const res = await fetch(UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  })

  const data = await res.json()
  if (!res.ok || data.error) {
    throw new Error(data.error || `Upstash respondió ${res.status}`)
  }
  return data.result
}

// Página que ven los dueños al abrir su link privado (se refresca sola).
const statsPage = (visits) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<meta http-equiv="refresh" content="60" />
<title>Visitas — MOLCA</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0d2f49; color: #fff; font-family: Inter, system-ui, sans-serif; }
  main { text-align: center; padding: 2rem; }
  p { margin: 0 0 1rem; letter-spacing: 0.2em; text-transform: uppercase; font-size: 0.75rem; opacity: 0.7; }
  strong { font-size: clamp(3rem, 12vw, 6rem); font-weight: 700; line-height: 1; }
  small { display: block; margin-top: 1.5rem; opacity: 0.5; }
</style>
</head>
<body>
<main>
  <p>Visitas a molca.netlify.app</p>
  <strong>${visits.toLocaleString("es-AR")}</strong>
  <small>Se actualiza solo cada 60 segundos</small>
</main>
</body>
</html>`

export default async (req) => {
  // Visita nueva: suma 1 y no revela el total a nadie.
  if (req.method === "POST") {
    try {
      await redisCommand(["INCR", COUNTER_KEY])
      return json({ ok: true })
    } catch (error) {
      console.error("No se pudo incrementar el contador de visitas:", error)
      return json({ error: "No disponible" }, 500)
    }
  }

  // Consulta privada: solo con la clave de los dueños.
  if (req.method === "GET") {
    const key = new URL(req.url).searchParams.get("key")
    if (!process.env.VISITS_KEY || key !== process.env.VISITS_KEY) {
      return json({ error: "No autorizado" }, 401)
    }

    try {
      const total = Number(await redisCommand(["GET", COUNTER_KEY])) || 0

      if ((req.headers.get("accept") || "").includes("text/html")) {
        return new Response(statsPage(total), {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
          },
        })
      }
      return json({ visits: total })
    } catch (error) {
      console.error("No se pudo leer el contador de visitas:", error)
      return json({ error: "No disponible" }, 500)
    }
  }

  return json({ error: "Método no permitido" }, 405)
}

export const config = {
  path: "/api/visits",
}
