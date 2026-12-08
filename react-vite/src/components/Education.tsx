import { useEffect, useRef, useState } from 'react'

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
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const sectionRef = useRef<HTMLElement | null>(null)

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

    return () => observer.disconnect()
  }, [visible])

  return (
    <section
      id="education"
      ref={sectionRef}
      data-reveal={visible ? 'visible' : 'pending'}
      aria-labelledby="education-heading"
    >
      <div className="wrap">
        <h2 id="education-heading" className="edu-heading">
          <img
            className="edu-icon"
            src={`${import.meta.env.BASE_URL}education-icon.png`}
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
          />
          <span>{heading}</span>
        </h2>
        <ol className="edu-list">
          {EDUCATION_DATA.map((item, idx) => (
            <li
              key={`${item.school}-${item.title}`}
              className={`edu-item${item.current ? ' is-current' : ''}`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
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
