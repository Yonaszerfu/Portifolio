import { useEffect, useRef, useState } from 'react'
import type { Language } from '../types/portfolio'

export interface EducationEntry {
  date: string
  school: string
  schoolAm: string
  title: string
  titleAm: string
  detail: string
  detailAm: string
  current: boolean
}

// Education timeline data (oldest to newest). Add new entries (such as certificates or courses) BEFORE the "current" entry.
const EDUCATION_DATA: EducationEntry[] = [
  {
    date: '',
    school: 'St. Joseph Catholic School',
    schoolAm: 'ቅዱስ ዮሴፍ ካቶሊክ ትምህርት ቤት',
    title: 'Primary and secondary education',
    titleAm: 'የመጀመሪያና የሁለተኛ ደረጃ ትምህርት',
    detail: '',
    detailAm: '',
    current: false,
  },
  {
    date: '',
    school: 'Rasmi Private School',
    schoolAm: 'ራስሚ የግል ትምህርት ቤት',
    title: 'Studied English and Somali, building strong skills in speaking, reading, and writing in both languages.',
    titleAm: 'እንግሊዝኛ እና ሶማሊኛ በመማር በሁለቱም ቋንቋዎች የመናገር፣ የማንበብ እና የመጻፍ ጠንካራ ክህሎት ገንብቻለሁ።',
    detail: '',
    detailAm: '',
    current: false,
  },
  {
    date: '',
    school: 'Dire Dawa University',
    schoolAm: 'ድሬዳዋ ዩኒቨርሲቲ',
    title: 'Pursuing a BSc in Information Technology',
    titleAm: 'በኢንፎርሜሽን ቴክኖሎጂ የBSc ዲግሪ በመከታተል ላይ',
    detail: 'School of Computer',
    detailAm: 'የኮምፒውተር ትምህርት ቤት',
    current: true,
  },
]

interface EducationProps {
  heading?: string
  lang?: Language
}

export default function Education({ heading = 'Academic Background', lang = 'en' }: EducationProps) {
  const isAm = lang === 'am'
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
          {EDUCATION_DATA.map((item, idx) => {
            const school = (isAm && item.schoolAm) || item.school
            const title = (isAm && item.titleAm) || item.title
            const detail = (isAm && item.detailAm) || item.detail
            return (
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
                      <h3 className="edu-school">{school}</h3>
                      <span className="edu-badge">{isAm ? 'አሁን' : 'Present'}</span>
                    </div>
                  ) : (
                    <h3 className="edu-school">{school}</h3>
                  )}
                  <p className="edu-title">{title}</p>
                  {detail && <p className="edu-detail">{detail}</p>}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
