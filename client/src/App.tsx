import { useEffect, useState } from "react"
import { ContactForm } from "./components/ContactForm"
import { ProjectList } from "./components/ProjectList"
import { getProjects, type Project } from "./api"

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    getProjects()
      .then((data) => {
        setProjects(data)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load projects")
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="container">
      <header className="hero card">
        <p className="eyebrow">Cloudflare Edge App</p>
        <h1>Projects + Contact Form</h1>
        <p>This SPA talks to a Hono Worker API backed by D1 and Turnstile validation.</p>
      </header>

      <ProjectList projects={projects} loading={loading} error={error} />
      <ContactForm />
    </main>
  )
}