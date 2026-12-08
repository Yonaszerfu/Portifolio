import { useEffect, useRef, useState } from 'react'
import type { CSSVarStyle, Language, ProcessCardItem, ProcessContent } from '../types/portfolio'

// Stack & Process cards — add, remove, or edit card titles and descriptions here
const PROCESS_CARDS: ProcessCardItem[] = [
  {
    title: 'Design with intention',
    text: 'I start with structure, hierarchy and a clear story, so the interface supports the message instead of just decorating it.',
  },
  {
    title: 'Build for clarity',
    text: 'I write code that stays readable, scalable and practical, so it is easy to improve and maintain in the future.',
  },
  {
    title: 'Ship with purpose',
    text: 'Every section, animation and interaction should add to the experience and never distract from it.',
  },
]

interface ProcessSectionProps {
  process: ProcessContent
  lang: Language
}

export default function ProcessSection({ process, lang }: ProcessSectionProps) {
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
      id="process"
      ref={sectionRef}
      data-reveal={visible ? 'visible' : 'pending'}
      aria-labelledby="process-heading"
    >
      <div className="wrap process-layout">
        <div className="process-head">
          <p className="process-eyebrow">{process.eyebrow}</p>
          <h2 id="process-heading" className="process-heading">
            {process.heading}
          </h2>
        </div>

        <div className="process-content">
          <ul className="process-cards">
            {PROCESS_CARDS.map((card, idx) => {
              const tr = lang === 'am' ? process.cards[idx] : undefined
              const style: CSSVarStyle = { '--i': idx }
              return (
                <li className="process-card" key={card.title} tabIndex={0} style={style}>
                  <h3>{tr?.title || card.title}</h3>
                  <p>{tr?.text || card.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
