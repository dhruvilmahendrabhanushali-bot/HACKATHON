import { FormEvent, useEffect, useMemo, useState } from "react"
import { submitContact } from "../api"

export function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [token, setToken] = useState("")
  const [status, setStatus] = useState<string>("")
  const [pending, setPending] = useState(false)

  const disabled = useMemo(() => pending || !token, [pending, token])

  useEffect(() => {
    ;(window as Window & { onTurnstileSuccess?: (t: string) => void }).onTurnstileSuccess = (t: string) => {
      setToken(t)
    }

    return () => {
      ;(window as Window & { onTurnstileSuccess?: (t: string) => void }).onTurnstileSuccess = undefined
    }
  }, [])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setStatus("")

    try {
      await submitContact({ name, email, message, turnstileToken: token })
      setStatus("Message sent successfully.")
      setName("")
      setEmail("")
      setMessage("")
      setToken("")
      if ((window as any).turnstile?.reset) {
        ;(window as any).turnstile.reset()
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="card">
      <h2>Contact</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={80} required />
        </label>

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          Message
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} minLength={10} maxLength={2000} required />
        </label>

        <div
          className="cf-turnstile"
          data-sitekey={import.meta.env.VITE_TURNSTILE_SITE_KEY || "1x00000000000000000000AA"}
          data-callback="onTurnstileSuccess"
        />

        <button type="submit" disabled={disabled}>
          {pending ? "Sending..." : "Send Message"}
        </button>
      </form>

      {status && <p className={status.includes("success") ? "success" : "error"}>{status}</p>}
    </section>
  )
}