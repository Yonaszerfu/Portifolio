import { useState } from 'react'
import { Link } from 'react-router-dom'
import FadeIn from './FadeIn'
import type { CSSVarStyle, ProjectsContent } from '../types/portfolio'

interface ProjectsProps {
  projects: ProjectsContent
  isSubpage?: boolean
  headingTag?: 'h1' | 'h2'
}

export default function Projects({
  projects,
  isSubpage = false,
  headingTag = 'h2',
}: ProjectsProps) {
  const Heading = headingTag
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  return (
    <section
      id="projects"
      className={isSubpage ? 'page-section' : undefined}
      aria-labelledby="projects-heading"
    >
      <FadeIn className="wrap">
        <Heading id="projects-heading" className="projects-heading">
          <span className="projects-title-lead">{projects.headingLead}</span>{' '}
          <span className="projects-title-accent">{projects.headingAccent}</span>
        </Heading>
        {isSubpage && projects.subtitle && (
          <p className="page-sub projects-sub">{projects.subtitle}</p>
        )}
        <div className="projects-grid">
          {projects.items.map((project, idx) => {
            const showImage = Boolean(project.image && !failedImages[project.id])
            const cardStyle: CSSVarStyle = { '--i': idx }
            return (
              <Link
                key={project.id}
                className="project-card"
                to={`/projects/${project.id}`}
                style={cardStyle}
              >
                {showImage ? (
                  <img
                    className="project-img"
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) =>
                        prev[project.id] ? prev : { ...prev, [project.id]: true }
                      )
                    }
                  />
                ) : (
                  <div className="project-placeholder" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <circle cx="8.5" cy="9.5" r="1.5" />
                      <path d="M21 15l-5-5L5 20" />
                    </svg>
                  </div>
                )}
                {project.badge && <span className="project-badge">{project.badge}</span>}
                <div className="project-overlay">
                  <h3 className="project-title" style={{ '--item-i': 0 } as CSSVarStyle}>
                    {project.title}
                  </h3>
                  <p className="project-desc" style={{ '--item-i': 1 } as CSSVarStyle}>
                    {project.text}
                  </p>
                  {project.tags.length > 0 && (
                    <div className="project-tags" style={{ '--item-i': 2 } as CSSVarStyle}>
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                  <span className="project-more" style={{ '--item-i': 3 } as CSSVarStyle}>
                    {projects.viewDetails} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
        {projects.note && <p className="note">{projects.note}</p>}
      </FadeIn>
    </section>
  )
}
