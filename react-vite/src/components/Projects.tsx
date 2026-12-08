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
        {projects.items.map((project) => (
          <motion.article
            className="proj"
            key={project.id}
            whileHover={reduce ? undefined : { y: -4, scale: 1.008 }}
            whileTap={reduce ? undefined : { scale: 0.995 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <div>
              <h3>
                <Link className="proj-title-link" to={`/projects/${project.id}`}>
                  {project.title}
                </Link>
              </h3>
              <p>{project.text}</p>
              <Link className="proj-more" to={`/projects/${project.id}`}>
                {projects.viewDetails} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.article>
        ))}
        {projects.note && <p className="note">{projects.note}</p>}
      </FadeIn>
    </section>
  )
}
