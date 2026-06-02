import { Hono } from "hono"
import type { Env } from "../../lib/turnstile"
import { verifyTurnstileToken } from "../../lib/turnstile"

type Bindings = Env

interface ContactPayload {
  name: string
  email: string
  message: string
  turnstileToken: string
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const contactRouter = new Hono<{ Bindings: Bindings }>()

contactRouter.post("/", async (c) => {
  const payload = (await c.req.json().catch(() => null)) as ContactPayload | null

  if (!payload) return c.json({ error: "Invalid JSON payload." }, 400)

  const name = payload.name?.trim()
  const email = payload.email?.trim()
  const message = payload.message?.trim()
  const token = payload.turnstileToken?.trim()

  if (!name || name.length < 2 || name.length > 80) {
    return c.json({ error: "Name must be between 2 and 80 characters." }, 400)
  }
  if (!email || !emailRegex.test(email)) {
    return c.json({ error: "A valid email is required." }, 400)
  }
  if (!message || message.length < 10 || message.length > 2000) {
    return c.json({ error: "Message must be between 10 and 2000 characters." }, 400)
  }
  if (!token) {
    return c.json({ error: "Turnstile token is required." }, 400)
  }

  const remoteIp = c.req.header("CF-Connecting-IP") || undefined
  const turnstile = await verifyTurnstileToken(c.env, token, remoteIp)

  if (!turnstile.success) {
    return c.json({ error: "Bot verification failed.", details: turnstile["error-codes"] ?? [] }, 403)
  }

  const ipHash = remoteIp ? await sha256(remoteIp) : null

  const insert = await c.env.DB.prepare(
    `INSERT INTO messages (name, email, message, ip_hash)
     VALUES (?, ?, ?, ?)`
  )
    .bind(name, email, message, ipHash)
    .run()

  return c.json({ data: { id: insert.meta.last_row_id, received: true } }, 201)
})

async function sha256(input: string): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input))
  const bytes = Array.from(new Uint8Array(hash))
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("")
}

export { contactRouter }