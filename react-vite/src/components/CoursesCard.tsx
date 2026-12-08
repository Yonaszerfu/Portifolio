import { useEffect, useRef, useState } from 'react'
import type { CoursesContent } from '../types/portfolio'

export interface CourseItem {
  name: string
  grade: string
}

// Key Courses Completed data — add, remove, or edit course names and grades here
const COURSES_DATA: CourseItem[] = [
  { name: 'Internet Programming', grade: 'A' },
  { name: 'Object Oriented Programming', grade: 'A-' },
  { name: 'Java Programming', grade: 'B+' },
  { name: 'Advanced Database System', grade: 'A' },
  { name: 'Mobile/Web Development', grade: 'A-' },
  { name: 'Data Structure&Algorithm', grade: 'B' },
  { name: 'Operating System', grade: 'B+' },
]

interface CoursesCardProps {
  courses: CoursesContent
}

export default function CoursesCard({ courses }: CoursesCardProps) {
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const cardRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = cardRef.current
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

    return () => observer.disconnect()
  }, [visible])

  return (
    <article
      className="courses-card"
      ref={cardRef}
      data-reveal={visible ? 'visible' : 'pending'}
      aria-labelledby="courses-heading"
    >
      <div className="courses-header">
        <div className="courses-title-row">
          <img
            className="courses-icon"
            src={`${import.meta.env.BASE_URL}courses-icon.png`}
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
          />
          <h3 id="courses-heading" className="courses-title">
            {courses.title}
          </h3>
          <span className="courses-dot" aria-hidden="true" />
        </div>
        <p className="courses-desc">{courses.description}</p>
      </div>

      <ul className="courses-list">
        {COURSES_DATA.map((item, idx) => {
          const translatedName = courses.names[item.name] ?? item.name
          return (
            <li
              key={item.name}
              className="course-row"
              tabIndex={0}
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <span className="course-name">{translatedName}</span>
              <span className="course-grade">
                <span className="sr-only">
                  {courses.gradeSrPrefix} {item.grade}
                </span>
                <span aria-hidden="true">{item.grade}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
