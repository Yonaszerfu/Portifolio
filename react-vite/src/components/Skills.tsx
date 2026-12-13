import { useEffect, useRef, useState } from 'react'
import FadeIn from './FadeIn'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CSSVarStyle, SkillsContent } from '../types/portfolio'

interface SkillsProps {
  skills: SkillsContent
}

export default function Skills({ skills }: SkillsProps) {
  const [visible, setVisible] = useState<boolean>(() => (
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))
  ))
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
      { threshold: 0.2 }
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
    <section id="stack" ref={sectionRef} data-reveal={visible ? 'visible' : 'pending'}>
      <FadeIn className="wrap">
        <h2 className="section-heading">
          <SectionHeadingIcon icon="skills.png" alt="Skills icon" />
          <span>{skills.heading}</span>
        </h2>
        <div className="skills-grid">
          {skills.groups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-list">
                {group.items.map((skill, idx) => {
                  const style: CSSVarStyle = { '--level': `${skill.level}%`, '--i': idx }
                  return (
                    <li className="skill-item" key={skill.name} style={style}>
                      <div className="skill-head">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-pct">{skill.level}%</span>
                      </div>
                      <div
                        className="skill-track"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} ${skill.level}%`}
                      >
                        <span className="skill-fill" />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
