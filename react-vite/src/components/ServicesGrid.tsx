import { useEffect, useRef, useState } from 'react'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CSSVarStyle, Language, ServiceItem, WorkContent } from '../types/portfolio'

// Services tiles — edit, add, or remove { name, offer } items below to update the Services grid
const SERVICES_DATA: ServiceItem[] = [
  {
    name: 'Full-stack product build',
    offer: 'From idea to working product: the interface, the back end, the database and putting it online.',
  },
  {
    name: 'Mobile apps',
    offer: 'Mobile applications for Android, built from the design to a working app.',
  },
  {
    name: 'AI integration',
    offer: 'Adding smart features to applications, such as chatbots and automation.',
  },
  {
    name: 'Graphic design',
    offer: 'Logos, posters and social media visuals with a consistent look.',
  },
]

interface ServicesGridProps {
  work: WorkContent
  lang: Language
}

export default function ServicesGrid({ work, lang }: ServicesGridProps) {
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
      id="work"
      ref={sectionRef}
      data-reveal={visible ? 'visible' : 'pending'}
      aria-labelledby="work-heading"
    >
      <div className="wrap">
        <h2 id="work-heading" className="section-heading">
          <SectionHeadingIcon icon="services.png" alt="Services icon" />
          <span>{work.heading}</span>
        </h2>

        <div className="services-card" role="group" aria-label={work.servicesLabel}>
          <p className="services-label" aria-hidden="true">
            {work.servicesLabel}
          </p>
          <ul className="services-grid-list">
            {SERVICES_DATA.map((item, idx) => {
              const tr = lang === 'am' ? work.items[idx] : undefined
              const name = tr?.name || item.name
              const offer = tr?.offer || item.offer
              const tileStyle: CSSVarStyle = { '--i': idx }

              return (
                <li
                  key={item.name}
                  className="services-tile"
                  tabIndex={0}
                  style={tileStyle}
                >
                  <h3>{name}</h3>
                  <p className="services-offer">{offer}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
