export type Project = {
  id: number
  slug: string
  title: string
  summary: string
  url: string
  created_at: string
}

export interface ProjectsResponse {
  data: Project[]
}

export async function getProjects(): Promise<Project[]> {
  const response = await fetch("/api/projects")
  if (!response.ok) throw new Error("Failed to load projects")
  const payload = (await response.json()) as ProjectsResponse
  return payload.data
}

export interface ContactPayload {
  name: string
  email: string
  message: string
  turnstileToken: string
}

export async function submitContact(payload: ContactPayload): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Submission failed" }))
    throw new Error(error.error || "Submission failed")
  }
}