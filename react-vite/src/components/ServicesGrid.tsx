import { useEffect, useRef, useState, type PointerEvent } from 'react'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CSSVarStyle, ServiceIconName, WorkContent } from '../types/portfolio'

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    width: 20,
    height: 20,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (name) {
    case 'layers':
      return (
        <svg {...sharedProps}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...sharedProps}>
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      )
    case 'brain':
      return (
        <svg {...sharedProps}>
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
          <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
          <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
          <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
          <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
          <path d="M6 18a4 4 0 0 1-1.967-.516" />
          <path d="M19.967 17.484A4 4 0 0 1 18 18" />
        </svg>
      )
    case 'palette':
      return (
        <svg {...sharedProps}>
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
      )
    case 'cart':
      return (
        <svg {...sharedProps}>
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      )
    case 'pencil':
      return (
        <svg {...sharedProps}>
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          <path d="m15 5 4 4" />
        </svg>
      )
    case 'git-branch':
      return (
        <svg {...sharedProps}>
          <line x1="6" y1="3" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
      )
    case 'languages':
      return (
        <svg {...sharedProps}>
          <path d="m5 8 6 6" />
          <path d="m4 14 6-6 2-3" />
          <path d="M2 5h12" />
          <path d="M7 2h1" />
          <path d="m22 22-5-10-5 10" />
          <path d="M14 18h6" />
        </svg>
      )
  }
}

interface ServicesGridProps {
  work: WorkContent
}

export default function ServicesGrid({ work }: ServicesGridProps) {
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const [inView, setInView] = useState<boolean>(() =>
    typeof window !== 'undefined' && !('IntersectionObserver' in window)
  )
  const [tappedCard, setTappedCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const tapTimerRef = useRef<number>(0)
  const tapStartRef = useRef<{ x: number; y: number; id: number } | null>(null)

  const clearTap = (immediate: boolean) => {
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current)
      tapTimerRef.current = 0
    }
    if (immediate) {
      setTappedCard(null)
    } else {
      tapTimerRef.current = window.setTimeout(() => {
        tapTimerRef.current = 0
        setTappedCard(null)
      }, 220)
    }
  }

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    }
  }, [])

  const onGridPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && !window.matchMedia('(hover: none)').matches) return
    const cardEl = (e.target as HTMLElement | null)?.closest('.service-card') as HTMLElement | null
    if (!cardEl) return
    clearTap(true)
    tapStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    setTappedCard(Number(cardEl.dataset.cardIdx))
  }

  const onGridPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const start = tapStartRef.current
    if (!start || start.id !== e.pointerId) return
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) {
      tapStartRef.current = null
      clearTap(true)
    }
  }

  const onGridPointerUp = () => {
    tapStartRef.current = null
    clearTap(false)
  }

  const onGridPointerCancel = () => {
    tapStartRef.current = null
    clearTap(true)
  }

  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }

    const viewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === el) {
            setInView(entry.isIntersecting)
          }
        })
      },
      { threshold: 0.05 }
    )
    viewObserver.observe(el)

    return () => viewObserver.disconnect()
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || visible) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)

    const onMotionChange = () => {
      if (motionQuery.matches) {
        setVisible(true)
        observer.disconnect()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [visible])

  return (
    <section
      id="work"
      ref={sectionRef}
      data-reveal={visible ? 'visible' : 'pending'}
      data-in-view={inView ? 'true' : 'false'}
      aria-labelledby="work-heading"
    >
      <div className="wrap">
        <h2 id="work-heading" className="section-heading">
          <SectionHeadingIcon icon="services.png" alt="Services icon" />
          <span>{work.heading}</span>
        </h2>

        <div
          className="stack-box services-panel"
          role="region"
          aria-labelledby="services-panel-heading"
        >
          <div className="stack-header">
            <div className="stack-title-row">
              <h3 id="services-panel-heading" className="stack-subheading">
                {work.panelHeading}
              </h3>
              <span className="stack-dot" aria-hidden="true" />
            </div>
            <p className="services-panel-sub">{work.subheading}</p>
          </div>

          <div
            className="skills-grid services-grid"
            onPointerDown={onGridPointerDown}
            onPointerMove={onGridPointerMove}
            onPointerUp={onGridPointerUp}
            onPointerCancel={onGridPointerCancel}
          >
            {work.items.map((item, idx) => {
              const cardStyle: CSSVarStyle = { '--i': idx }
              return (
                <article
                  key={item.title}
                  data-card-idx={idx}
                  className={`skill-card service-card${tappedCard === idx ? ' is-tapped' : ''}`}
                  style={cardStyle}
                >
                  <div className="skill-card-head">
                    <span className="skill-card-icon service-card-icon" aria-hidden="true">
                      <ServiceIcon name={item.icon} />
                    </span>
                    <div className="skill-card-titles">
                      <h4 className="skill-card-title service-card-title">{item.title}</h4>
                    </div>
                  </div>
                  <p className="service-card-desc">{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
