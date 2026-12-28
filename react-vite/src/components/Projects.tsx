import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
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
  const [cols, setCols] = useState<1 | 2 | 3>(() => {
    if (typeof window === 'undefined') return 3
    if (window.matchMedia('(max-width: 599px)').matches) return 1
    if (window.matchMedia('(max-width: 899px)').matches) return 2
    return 3
  })
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [closing, setClosing] = useState<boolean>(false)

  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLAnchorElement | null>(null)
  const closeTimerRef = useRef<number | undefined>(undefined)
  const rowElsRef = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const mqPhone = window.matchMedia('(max-width: 599px)')
    const mqTablet = window.matchMedia('(max-width: 899px)')
    const syncLayout = () => {
      const mobile = mqPhone.matches
      setIsMobile(mobile)
      setCols(mobile ? 1 : mqTablet.matches ? 2 : 3)
      if (!mobile) {
        if (closeTimerRef.current !== undefined) {
          window.clearTimeout(closeTimerRef.current)
          closeTimerRef.current = undefined
        }
        setClosing(false)
        setActiveProject(null)
      }
    }
    syncLayout()
    mqPhone.addEventListener('change', syncLayout)
    mqTablet.addEventListener('change', syncLayout)
    return () => {
      mqPhone.removeEventListener('change', syncLayout)
      mqTablet.removeEventListener('change', syncLayout)
    }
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

  const rows: ProjectItem[][] = []
  for (let i = 0; i < projects.items.length; i += cols) {
    rows.push(projects.items.slice(i, i + cols))
  }

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const rowEntries = rowElsRef.current
      .slice(0, rows.length)
      .filter((el): el is HTMLDivElement => el !== null)
      .map((el) => ({ el, scale: '1', dim: '0' }))

    if (!rowEntries.length) return undefined

    let rowTops: number[] = []
    let rafId = 0

    const measureRowTops = () => {
      rowTops = rowEntries.map((entry) => {
        const parsed = parseFloat(window.getComputedStyle(entry.el).top)
        return Number.isFinite(parsed) ? parsed : 90
      })
    }

    const resetStack = () => {
      rowEntries.forEach((entry) => {
        if (entry.scale !== '1') {
          entry.scale = '1'
          entry.el.style.setProperty('--stack-scale', '1')
        }
        if (entry.dim !== '0') {
          entry.dim = '0'
          entry.el.style.setProperty('--stack-dim', '0')
        }
      })
    }

    const updateStack = () => {
      rafId = 0
      if (motionMq.matches) {
        resetStack()
        return
      }
      const rects = rowEntries.map((entry) => entry.el.getBoundingClientRect())
      const pairProgress: number[] = []
      for (let i = 0; i < rects.length - 1; i++) {
        const curr = rects[i]
        const next = rects[i + 1]
        const topI = rowTops[i] ?? 90
        const topJ = rowTops[i + 1] ?? 90
        const denom = Math.max(1, topI + curr.height - topJ)
        const raw = (curr.bottom - next.top) / denom
        pairProgress.push(Math.max(0, Math.min(1, raw)))
      }
      for (let r = 0; r < rowEntries.length; r++) {
        const entry = rowEntries[r]
        const pNext = r < pairProgress.length ? pairProgress[r] : 0
        let extraDepth = 0
        for (let k = r + 1; k < pairProgress.length; k++) {
          extraDepth += pairProgress[k]
        }
        const scaleNum = pNext <= 0 ? 1 : Math.max(0.86, 1 - (pNext * 0.055 + extraDepth * 0.022))
        const dimNum = pNext <= 0 ? 0 : Math.min(0.66, pNext * 0.44 + extraDepth * 0.08)
        const scaleStr = scaleNum === 1 ? '1' : scaleNum.toFixed(4)
        const dimStr = dimNum === 0 ? '0' : dimNum.toFixed(3)
        if (entry.scale !== scaleStr) {
          entry.scale = scaleStr
          entry.el.style.setProperty('--stack-scale', scaleStr)
        }
        if (entry.dim !== dimStr) {
          entry.dim = dimStr
          entry.el.style.setProperty('--stack-dim', dimStr)
        }
      }
    }

    const scheduleStack = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateStack)
    }

    const onResize = () => {
      measureRowTops()
      scheduleStack()
    }

    const onMotionChange = () => {
      if (motionMq.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
        resetStack()
      } else {
        measureRowTops()
        scheduleStack()
      }
    }

    measureRowTops()
    updateStack()

    window.addEventListener('scroll', scheduleStack, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    motionMq.addEventListener('change', onMotionChange)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleStack)
      window.removeEventListener('resize', onResize)
      motionMq.removeEventListener('change', onMotionChange)
    }
  }, [rows.length, cols])

  return (
    <section
      id="projects"
      className={isSubpage ? 'page-section' : undefined}
      aria-labelledby="projects-heading"
    >
      <div className="wrap">
        <Heading id="projects-heading" className="projects-heading section-heading">
          <span className="section-heading-text">
            <span className="projects-title-lead">{projects.headingLead}</span>{' '}
            <span className="projects-title-accent">{projects.headingAccent}</span>
          </span>
        </Heading>
        {isSubpage && projects.subtitle && (
          <p className="page-sub projects-sub">{projects.subtitle}</p>
        )}
        <div className="projects-grid">
          {rows.map((rowItems, rowIdx) => (
            <div
              key={`${cols}-${rowIdx}`}
              ref={(el) => {
                rowElsRef.current[rowIdx] = el
              }}
              className="projects-row"
              style={{ '--row-i': rowIdx } as CSSVarStyle}
            >
              {rowItems.map((project, itemOffset) => {
                const idx = rowIdx * cols + itemOffset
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
          ))}
        </div>
        {projects.note && <p className="note">{projects.note}</p>}
      </div>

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
