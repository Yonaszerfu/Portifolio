import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import FadeIn from './FadeIn'
import SectionHeadingIcon from './SectionHeadingIcon'
import { GitHubIcon } from './SocialLinks'
import type { CSSVarStyle, ProjectItem, ProjectsContent } from '../types/portfolio'

interface ProjectsProps {
  projects: ProjectsContent
  isSubpage?: boolean
  headingTag?: 'h1' | 'h2'
}

const MODAL_CLOSE_MS = 220

export default function Projects({
  projects,
  isSubpage = false,
  headingTag = 'h2',
}: ProjectsProps) {
  const Heading = headingTag
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 599px)').matches
  )
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [closing, setClosing] = useState<boolean>(false)

  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLAnchorElement | null>(null)
  const closeTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 599px)')
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches)
      if (!e.matches) {
        if (closeTimerRef.current !== undefined) {
          window.clearTimeout(closeTimerRef.current)
          closeTimerRef.current = undefined
        }
        setClosing(false)
        setActiveProject(null)
      }
    }
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== undefined) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  const closeModal = useCallback((restoreFocus = true) => {
    if (!activeProject) return
    if (closeTimerRef.current !== undefined) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = undefined
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finishClose = () => {
      setClosing(false)
      setActiveProject(null)
      if (restoreFocus) {
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus()
        })
      }
    }
    if (reduced) {
      finishClose()
      return
    }
    setClosing(true)
    closeTimerRef.current = window.setTimeout(finishClose, MODAL_CLOSE_MS)
  }, [activeProject])

  useEffect(() => {
    if (!activeProject) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFrame = window.requestAnimationFrame(() => {
      if (closeBtnRef.current) {
        closeBtnRef.current.focus()
      } else {
        dialogRef.current?.focus()
      }
    })

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeModal(true)
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        if (focusables.length === 0) {
          e.preventDefault()
          return
        }
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [activeProject, closeModal])

  const handleCardClick = (project: ProjectItem) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!isMobile) return
    e.preventDefault()
    if (closeTimerRef.current !== undefined) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = undefined
    }
    triggerRef.current = e.currentTarget
    setClosing(false)
    setActiveProject(project)
  }

  const activeModalProject = activeProject
    ? (projects.items.find((item) => item.id === activeProject.id) ?? activeProject)
    : null

  return (
    <section
      id="projects"
      className={isSubpage ? 'page-section' : undefined}
      aria-labelledby="projects-heading"
    >
      <FadeIn className="wrap">
        <Heading id="projects-heading" className="projects-heading section-heading">
          <SectionHeadingIcon icon="projects.png" alt="Projects icon" />
          <span className="section-heading-text">
            <span className="projects-title-lead">{projects.headingLead}</span>{' '}
            <span className="projects-title-accent">{projects.headingAccent}</span>
          </span>
        </Heading>
        {isSubpage && projects.subtitle && (
          <p className="page-sub projects-sub">{projects.subtitle}</p>
        )}
        <div className="projects-grid">
          {projects.items.map((project, idx) => {
            const showImage = Boolean(project.image && !failedImages[project.id])
            const cardStyle: CSSVarStyle = { '--i': idx }
            return (
              <article
                key={project.id}
                className="project-card"
                style={cardStyle}
              >
                <Link
                  className="project-card-hit"
                  to={`/projects/${project.id}`}
                  aria-label={project.title}
                  onClick={handleCardClick(project)}
                />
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
                {project.github && (
                  <a
                    className="project-github-btn"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    title={`View ${project.title} on GitHub`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GitHubIcon size={15} />
                    <span>{projects.githubLabel}</span>
                  </a>
                )}
                <div className="project-overlay" aria-hidden="true">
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
              </article>
            )
          })}
        </div>
        {projects.note && <p className="note">{projects.note}</p>}
      </FadeIn>

      {activeModalProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="project-modal-backdrop"
            data-state={closing ? 'closing' : 'open'}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal(true)
            }}
          >
            <div
              ref={dialogRef}
              className="project-modal-sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              tabIndex={-1}
              data-state={closing ? 'closing' : 'open'}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="project-modal-close"
                aria-label={projects.closeLabel}
                onClick={() => closeModal(true)}
              >
                ✕
              </button>

              <div className="project-modal-media">
                {activeModalProject.image && !failedImages[activeModalProject.id] ? (
                  <img
                    className="project-modal-img"
                    src={activeModalProject.image}
                    alt={activeModalProject.title}
                    onError={() =>
                      setFailedImages((prev) =>
                        prev[activeModalProject.id]
                          ? prev
                          : { ...prev, [activeModalProject.id]: true }
                      )
                    }
                  />
                ) : (
                  <div className="project-placeholder" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width={34}
                      height={34}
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
              </div>

              <div className="project-modal-content">
                <h3 id="project-modal-title" className="project-modal-title">
                  {activeModalProject.title}
                </h3>
                <p className="project-modal-desc">{activeModalProject.text}</p>
                {activeModalProject.tags.length > 0 && (
                  <div className="project-modal-tags">
                    {activeModalProject.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
                <div className="project-modal-footer">
                  {activeModalProject.badge ? (
                    <span className="project-modal-badge">{activeModalProject.badge}</span>
                  ) : (
                    <Link
                      className="btn primary project-modal-link"
                      to={`/projects/${activeModalProject.id}`}
                      onClick={() => closeModal(false)}
                    >
                      {projects.viewDetails} <span className="btn-arrow" aria-hidden="true">→</span>
                    </Link>
                  )}
                  {activeModalProject.github && (
                    <a
                      className="btn btn-github project-modal-github"
                      href={activeModalProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${activeModalProject.title} on GitHub`}
                    >
                      <GitHubIcon size={18} />
                      <span>{projects.githubLabel}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
