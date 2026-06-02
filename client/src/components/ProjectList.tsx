import type { Project } from "../api"

interface ProjectListProps {
  projects: Project[]
  loading: boolean
  error: string
}

export function ProjectList({ projects, loading, error }: ProjectListProps) {
  if (loading) return <p>Loading projects...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <section className="card">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((project) => (
          <article key={project.id} className="project">
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <a href={project.url} target="_blank" rel="noreferrer">
              View Project
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}