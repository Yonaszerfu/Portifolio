import { useEffect, useRef, useState } from 'react'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CSSVarStyle, Language, TestimonialsContent } from '../types/portfolio'

export interface TestimonialEntry {
  quote: string
  name: string
  role: string
}

// Testimonials data — edit, reorder, or add testimonials here (each item has quote, name, and role)
const TESTIMONIALS_DATA: TestimonialEntry[] = [
  {
    quote:
      'During his time with us, Yonas solved many PC and printer problems, from slow computers and software errors to printers that would not connect. He worked carefully in a busy office, treated everyone with respect and taught our staff simple steps to avoid the same problems.',
    name: 'Yusuf Ahmed',
    role: 'Director of Customs Commission',
  },
  {
    quote:
      'Yonas designed our posters and handled the photos and posts for our event. Everything was ready before the deadline, and many people told us it looked professional.',
    name: 'Teshome Getachew',
    role: 'Singer',
  },
  {
    quote:
      'Yonas learns fast and finishes what he starts. His final project showed strong skills in both the back end and the design, and he took feedback well.',
    name: 'Mr. Kumkumo',
    role: 'Lecturer of Dire Dawa University',
  },
]

interface TestimonialsProps {
  testimonials: TestimonialsContent
  lang: Language
}

export default function Testimonials({ testimonials, lang }: TestimonialsProps) {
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
      id="testimonials"
      ref={sectionRef}
      data-reveal={visible ? 'visible' : 'pending'}
      aria-labelledby="testimonials-heading"
    >
      <div className="wrap">
        <div className="testimonials-head">
          <h2 id="testimonials-heading" className="section-heading">
            <SectionHeadingIcon icon="testimonials.png" alt="Testimonials icon" />
            <span>{testimonials.heading}</span>
          </h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((item, idx) => {
            const tr = lang === 'am' ? testimonials.items[idx] : undefined
            const quoteText = tr?.quote || item.quote
            const nameText = tr?.name || item.name
            const roleText = tr?.role || item.role
            const cardStyle: CSSVarStyle = { '--i': idx }

            return (
              <figure className="quote-card" key={item.name} tabIndex={0} style={cardStyle}>
                <blockquote>“{quoteText}”</blockquote>
                <figcaption>
                  <span className="quote-author">{nameText}</span>
                  <span className="quote-role">{roleText}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
