export interface Env {
  DB: D1Database
  ASSETS: Fetcher
  TURNSTILE_SECRET_KEY: string
  TURNSTILE_VERIFY_URL?: string
}

export interface TurnstileResponse {
  success: boolean
  "error-codes"?: string[]
}

export async function verifyTurnstileToken(
  env: Env,
  token: string,
  remoteIp?: string,
): Promise<TurnstileResponse> {
  const verifyUrl = env.TURNSTILE_VERIFY_URL || "https://challenges.cloudflare.com/turnstile/v0/siteverify"

  const body = new URLSearchParams()
  body.set("secret", env.TURNSTILE_SECRET_KEY)
  body.set("response", token)
  if (remoteIp) body.set("remoteip", remoteIp)

  const response = await fetch(verifyUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  })

  if (!response.ok) {
    return { success: false, "error-codes": ["turnstile_unreachable"] }
  }

  return (await response.json()) as TurnstileResponse
}