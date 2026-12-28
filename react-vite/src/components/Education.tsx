import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSVarStyle } from '../types/portfolio'

export interface EducationEntry {
  date: string
  school: string
  title: string
  detail: string
  current: boolean
}

// Education timeline data (oldest to newest). Add new entries (such as certificates or courses) BEFORE the "current" entry.
const EDUCATION_DATA: EducationEntry[] = [
  {
    date: '',
    school: 'St. Joseph Catholic School',
    title: 'Primary and secondary education',
    detail: '',
    current: false,
  },
  {
    date: '',
    school: 'Rasmi Private School',
    title: 'Studied English and Somali, building strong skills in speaking, reading, and writing in both languages.',
    detail: '',
    current: false,
  },
  {
    date: '',
    school: 'Dire Dawa University',
    title: 'Pursuing a BSc in Information Technology',
    detail: 'School of Computer',
    current: true,
  },
]

interface EducationProps {
  heading?: string
}

export default function Education({ heading = 'Academic Background' }: EducationProps) {
  const [revealState, setRevealState] = useState<'pending' | 'visible' | 'static'>(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return 'static'
    }
    return 'pending'
  })
  const sectionRef = useRef<HTMLElement | null>(null)
  const listRef = useRef<HTMLOListElement | null>(null)

  const updateOrigins = useCallback(() => {
    const listEl = listRef.current
    if (!listEl) return
    const listCs = window.getComputedStyle(listEl)
    const axisX = parseFloat(listCs.getPropertyValue('--edu-axis')) || 220
    const dotY = parseFloat(listCs.getPropertyValue('--edu-dot-y')) || 14.5
    listEl.querySelectorAll<HTMLLIElement>('.edu-item').forEach((li) => {
      const body = li.querySelector<HTMLElement>('.edu-body')
      if (!body) return
      const origX = axisX - body.offsetLeft
      const origY = dotY - body.offsetTop
      body.style.setProperty('--edu-origin', `${origX.toFixed(1)}px ${origY.toFixed(1)}px`)
    })
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    updateOrigins()
    window.addEventListener('resize', updateOrigins, { passive: true })

    if (revealState === 'static') {
      return () => window.removeEventListener('resize', updateOrigins)
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setRevealState('static')
      return () => window.removeEventListener('resize', updateOrigins)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            setRevealState('pending')
          } else if (entry.intersectionRatio >= 0.08) {
            updateOrigins()
            setRevealState('visible')
          }
        })
      },
      { threshold: [0, 0.08] }
    )
    observer.observe(el)

    const onMotionChange = () => {
      if (motionQuery.matches) {
        observer.disconnect()
        setRevealState('static')
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      window.removeEventListener('resize', updateOrigins)
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [revealState === 'static', updateOrigins])

  return (
    <section
      id="education"
      ref={sectionRef}
      data-reveal={revealState === 'static' ? 'visible' : revealState}
      aria-labelledby="education-heading"
    >
      <div className="wrap">
        <h2 id="education-heading" className="edu-heading section-heading">
          <span>{heading}</span>
        </h2>
        <ol className="edu-list" ref={listRef}>
          {EDUCATION_DATA.map((item, idx) => (
            <li
              key={`${item.school}-${item.title}`}
              className={`edu-item${item.current ? ' is-current' : ''}`}
              style={{ '--edu-i': idx } as CSSVarStyle}
            >
              {idx < EDUCATION_DATA.length - 1 && <span className="edu-line" aria-hidden="true" />}
              <span className="edu-ripple" aria-hidden="true" />
              <div className="edu-date-col">
                {item.date && <span className="edu-date">{item.date}</span>}
              </div>
              <div className="edu-body">
                {item.current ? (
                  <div className="edu-body-head">
                    <h3 className="edu-school">{item.school}</h3>
                    <span className="edu-badge">Present</span>
                  </div>
                ) : (
                  <h3 className="edu-school">{item.school}</h3>
                )}
                <p className="edu-title">{item.title}</p>
                {item.detail && <p className="edu-detail">{item.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
