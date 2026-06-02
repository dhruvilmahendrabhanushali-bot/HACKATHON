import { Hono } from "hono"
import type { Env } from "../../lib/turnstile"

type Bindings = Env

const projectsRouter = new Hono<{ Bindings: Bindings }>()

projectsRouter.get("/", async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT id, slug, title, summary, url, created_at
     FROM projects
     ORDER BY id DESC`
  ).all()

  return c.json({ data: results ?? [] })
})

export { projectsRouter }