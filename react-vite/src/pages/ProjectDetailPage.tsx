import { Link, useParams } from 'react-router-dom'
import NotFound from '../components/NotFound'
import { GitHubIcon } from '../components/SocialLinks'
import type { NotFoundContent, ProjectsContent } from '../types/portfolio'

interface ProjectDetailPageProps {
  projects: ProjectsContent
  notFound: NotFoundContent
  ctaContact: string
}

export default function ProjectDetailPage({
  projects,
  notFound,
  ctaContact,
}: ProjectDetailPageProps) {
  const { id } = useParams<{ id: string }>()
  const index = projects.items.findIndex((item) => item.id === id)
  const project = index >= 0 ? projects.items[index] : null

  if (!project) {
    return <NotFound notFound={notFound} />
  }

  const nextProject = projects.items[(index + 1) % projects.items.length]

  return (
    <main id="top" className="project-detail">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <div className="page-crumb">
          <Link className="crumb-link" to="/projects">
            ← {projects.backToProjects}
          </Link>
        </div>

        <article className="detail-card">
          <div className="hero-aura" aria-hidden="true" />
          <div className="detail-meta">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {projects.roleLabel}: {project.role}
            </span>
          </div>
          <h1>{project.title}</h1>
          <p className="detail-lead">{project.text}</p>

          <div className="detail-grid">
            <div className="detail-block">
              <h2>{projects.overviewLabel}</h2>
              <p>{project.overview}</p>
            </div>

            <div className="detail-block">
              <h2>{projects.highlightsLabel}</h2>
              <ul className="facts">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="detail-tech">
            <span className="detail-tech-label">{projects.techLabel}</span>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <Link className="btn primary" to="/#contact">
              {ctaContact} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            {project.github && (
              <a
                className="btn btn-github"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <GitHubIcon size={18} />
                <span>{projects.githubLabel}</span>
              </a>
            )}
            {nextProject && nextProject.id !== project.id && (
              <Link className="btn" to={`/projects/${nextProject.id}`}>
                {projects.nextProject}: {nextProject.title} →
              </Link>
            )}
          </div>
        </article>
      </div>
    </main>
  )
}
