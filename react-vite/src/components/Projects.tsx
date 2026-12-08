import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import FadeIn from './FadeIn'
import type { ProjectsContent } from '../types/portfolio'

interface ProjectsProps {
  projects: ProjectsContent
  showAllLink?: boolean
  headingTag?: 'h1' | 'h2'
}

export default function Projects({
  projects,
  showAllLink = false,
  headingTag = 'h2',
}: ProjectsProps) {
  const Heading = headingTag
  const reduce = useReducedMotion()
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  return (
    <section id="projects" className={showAllLink ? undefined : 'page-section'}>
      <FadeIn className="wrap">
        <div className="projects-head">
          <div>
            <Heading>{projects.heading}</Heading>
            {!showAllLink && projects.subtitle && <p className="page-sub">{projects.subtitle}</p>}
          </div>
          {showAllLink && (
            <Link className="btn" to="/projects">
              {projects.viewAll} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        {projects.items.map((project) => {
          const showImage = Boolean(project.image && !failedImages[project.id])
          return (
            <motion.article
              className="proj"
              key={project.id}
              whileHover={reduce ? undefined : { y: -4, scale: 1.008 }}
              whileTap={reduce ? undefined : { scale: 0.995 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            >
              <Link
                className="proj-media"
                to={`/projects/${project.id}`}
                tabIndex={-1}
              >
                {showImage ? (
                  <img
                    className="proj-img"
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) =>
                        prev[project.id] ? prev : { ...prev, [project.id]: true }
                      )
                    }
                  />
                ) : (
                  <div className="proj-placeholder">
                    <svg
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <circle cx="8.5" cy="9.5" r="1.5" />
                      <path d="M21 15l-5-5L5 20" />
                    </svg>
                    <span>{project.title}</span>
                  </div>
                )}
              </Link>
              <div className="proj-body">
                <h3>
                  <Link className="proj-title-link" to={`/projects/${project.id}`}>
                    {project.title}
                  </Link>
                </h3>
                <p>{project.text}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link className="proj-more" to={`/projects/${project.id}`}>
                  {projects.viewDetails} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.article>
          )
        })}
        {projects.note && <p className="note">{projects.note}</p>}
      </FadeIn>
    </section>
  )
}
