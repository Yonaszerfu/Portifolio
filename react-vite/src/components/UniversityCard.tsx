import { useEffect, useRef, useState, type PointerEvent } from 'react'
import FadeIn from './FadeIn'
import ProgressBar from './ProgressBar'
import CoursesCard from './CoursesCard'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CoursesContent, Language, UniversityContent } from '../types/portfolio'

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
  courses: CoursesContent
  lang: Language
}

export default function UniversityCard({ university, courses, lang }: UniversityCardProps) {
  const [hasEntered, setHasEntered] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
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
    if (!el || hasEntered) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setHasEntered(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [hasEntered])

  const useEnglishData = lang === 'en'
  const titleText = useEnglishData ? UNIVERSITY_DATA.university : university.university
  const subtitleText = useEnglishData
    ? `${UNIVERSITY_DATA.institute} | ${UNIVERSITY_DATA.school}`
    : university.subtitle
  const degreeText = useEnglishData ? UNIVERSITY_DATA.degree : university.degree
  const focusText = useEnglishData ? UNIVERSITY_DATA.focus : university.focus
  const statusText = useEnglishData ? UNIVERSITY_DATA.status : university.status
  const graduationText = useEnglishData ? UNIVERSITY_DATA.graduation : university.graduation
  const gpaText = useEnglishData ? UNIVERSITY_DATA.gpa : university.gpa

  return (
    <section id="university" ref={sectionRef} aria-labelledby="university-heading">
      <FadeIn className="wrap">
        <h2 id="university-heading" className="uni-heading section-heading">
          <SectionHeadingIcon icon="graduation-hat.png" alt="Education icon" />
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
              active={hasEntered}
              duration={1200}
            />
            <div className="uni-footer">
              <span>{graduationText}</span>
              <span>{gpaText}</span>
            </div>
          </div>
        </article>
        <CoursesCard courses={courses} />
        </div>
      </FadeIn>
    </section>
  )
}
