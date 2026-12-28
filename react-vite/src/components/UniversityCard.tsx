import { useEffect, useRef, useState, type PointerEvent } from 'react'
import ProgressBar from './ProgressBar'
import type { UniversityContent } from '../types/portfolio'

export interface UniversityCardData {
  university: string
  institute: string
  school: string
  degree: string
  focus: string
  status: string
  progress: number
  graduation: string
  gpa: string
}

// Current Studies card data — edit university details and progress percentage here
const UNIVERSITY_DATA: UniversityCardData = {
  university: 'Dire Dawa University',
  institute: 'Institute of Technology',
  school: 'School of Computing',
  degree: 'BSc in Information Technology',
  focus: 'Focusing on Computer Network, Operating System, OOP, AI, ML&NLP and Web/Mobile Development.',
  status: '4th Year, 1st Semester (Completing)',
  progress: 90,
  graduation: 'Expected Graduation: July 2027',
  gpa: 'GPA: Excellent Standing',
}

interface UniversityCardProps {
  university: UniversityContent
}

export default function UniversityCard({ university }: UniversityCardProps) {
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
  const [cardTapped, setCardTapped] = useState<boolean>(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const tapTimerRef = useRef<number>(0)
  const tapStartRef = useRef<{ x: number; y: number; id: number } | null>(null)

  const clearUniTap = (immediate: boolean) => {
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current)
      tapTimerRef.current = 0
    }
    if (immediate) {
      setCardTapped(false)
    } else {
      tapTimerRef.current = window.setTimeout(() => {
        tapTimerRef.current = 0
        setCardTapped(false)
      }, 220)
    }
  }

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    }
  }, [])

  const onUniPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && !window.matchMedia('(hover: none)').matches) return
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current)
      tapTimerRef.current = 0
    }
    tapStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    setCardTapped(true)
  }

  const onUniPointerMove = (e: PointerEvent<HTMLElement>) => {
    const start = tapStartRef.current
    if (!start || start.id !== e.pointerId) return
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) {
      tapStartRef.current = null
      clearUniTap(true)
    }
  }

  const onUniPointerUp = () => {
    tapStartRef.current = null
    clearUniTap(false)
  }

  const onUniPointerCancel = () => {
    tapStartRef.current = null
    clearUniTap(true)
  }

  useEffect(() => {
    const el = sectionRef.current
    if (!el || revealState === 'static') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setRevealState('static')
      return
    }

    let observer: IntersectionObserver | null = null
    const startObserving = () => {
      if (observer) return
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              setRevealState('pending')
            } else if (entry.intersectionRatio >= 0.08) {
              setRevealState('visible')
            }
          })
        },
        { threshold: [0, 0.08] }
      )
      observer.observe(el)
    }

    startObserving()

    const onMotionChange = () => {
      if (motionQuery.matches) {
        if (observer) {
          observer.disconnect()
          observer = null
        }
        setRevealState('static')
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      if (observer) observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [revealState === 'static'])

  const titleText = UNIVERSITY_DATA.university
  const subtitleText = `${UNIVERSITY_DATA.institute} | ${UNIVERSITY_DATA.school}`
  const degreeText = UNIVERSITY_DATA.degree
  const focusText = UNIVERSITY_DATA.focus
  const statusText = UNIVERSITY_DATA.status
  const graduationText = UNIVERSITY_DATA.graduation
  const gpaText = UNIVERSITY_DATA.gpa

  return (
    <section
      id="university"
      ref={sectionRef}
      data-uni-reveal={revealState === 'static' ? 'visible' : revealState}
      aria-labelledby="university-heading"
    >
      <div className="wrap">
        <h2 id="university-heading" className="uni-heading section-heading">
          <span>{university.heading}</span>
        </h2>
        <div className="uni-grid">
          <article
            className={`uni-card${cardTapped ? ' is-tapped' : ''}`}
            onPointerDown={onUniPointerDown}
            onPointerMove={onUniPointerMove}
            onPointerUp={onUniPointerUp}
            onPointerCancel={onUniPointerCancel}
          >
          <div className="uni-header">
            <div className="uni-head-icon-wrap" aria-hidden="true">
              <img
                className="uni-head-icon"
                src={`${import.meta.env.BASE_URL}uni-grad-icon.png`}
                alt=""
                width={34}
                height={34}
              />
            </div>
            <div className="uni-head-text">
              <h3 className="uni-title">{titleText}</h3>
              <p className="uni-subtitle">{subtitleText}</p>
            </div>
          </div>

          <div className="uni-divider" aria-hidden="true" />

          <div className="uni-details">
            <div className="uni-detail-block">
              <h4 className="uni-subhead">
                <img
                  className="uni-inline-icon"
                  src={`${import.meta.env.BASE_URL}uni-crystal-icon.png`}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span>{degreeText}</span>
              </h4>
              <p className="uni-desc">{focusText}</p>
            </div>

            <div className="uni-detail-block">
              <h4 className="uni-subhead">
                <img
                  className="uni-inline-icon"
                  src={`${import.meta.env.BASE_URL}uni-calendar-icon.png`}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span>{university.statusHeading}</span>
              </h4>
              <p className="uni-desc">{statusText}</p>
            </div>
          </div>

          <div className="uni-divider" aria-hidden="true" />

          <div className="uni-progress">
            <ProgressBar
              label={university.progressLabel}
              ariaLabel={university.progressAria}
              target={UNIVERSITY_DATA.progress}
              active={revealState === 'visible' || revealState === 'static'}
              duration={1600}
              delay={800}
            />
            <div className="uni-footer">
              <span>{graduationText}</span>
              <span>{gpaText}</span>
            </div>
          </div>
        </article>
        </div>
      </div>
    </section>
  )
}
