import { Hono } from "hono"
import { cors } from "hono/cors"
import { projectsRouter } from "./domains/projects/routes"
import { contactRouter } from "./domains/contact/routes"
import type { Env } from "./lib/turnstile"

type Bindings = Env

const app = new Hono<{ Bindings: Bindings }>()

app.use(
  "/api/*",
  cors({
    origin: "*",
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  }),
)

app.get("/api/health", (c) => c.json({ status: "ok", date: "2026-02-12" }))
app.route("/api/projects", projectsRouter)
app.route("/api/contact", contactRouter)

app.get("*", async (c) => {
  const url = new URL(c.req.url)

  // Serve built static assets directly when they exist.
  const assetResponse = await c.env.ASSETS.fetch(c.req.raw)
  if (assetResponse.status !== 404) return assetResponse

  // SPA fallback for client-side routes.
  if (!url.pathname.startsWith("/api")) {
    return c.env.ASSETS.fetch(new Request(`${url.origin}/index.html`, c.req.raw))
  }

  return c.notFound()
})

export default app