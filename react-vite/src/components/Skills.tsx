import { useEffect, useRef, useState } from 'react'
import FadeIn from './FadeIn'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CSSVarStyle, SkillsContent } from '../types/portfolio'

interface SkillsProps {
  skills: SkillsContent
}

export default function Skills({ skills }: SkillsProps) {
  const count = skills.groups.length
  const getInstantReveal = () =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))

  const [revealed, setRevealed] = useState<boolean[]>(() => {
    const instant = getInstantReveal()
    return Array.from({ length: count }, () => instant)
  })
  const [delays, setDelays] = useState<number[]>(() => Array.from({ length: count }, () => 0))
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setRevealed(Array.from({ length: count }, () => true))
      setDelays(Array.from({ length: count }, () => 0))
      return
    }

    const done = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        const newlyVisible: number[] = []
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const idxAttr = (entry.target as HTMLElement).dataset.cardIdx
          const idx = idxAttr ? Number(idxAttr) : -1
          if (idx >= 0 && !done.has(idx)) {
            newlyVisible.push(idx)
          }
        })

        if (newlyVisible.length === 0) return
        newlyVisible.sort((a, b) => a - b)

        setDelays((prev) => {
          const next = [...prev]
          newlyVisible.forEach((cardIdx, order) => {
            next[cardIdx] = order * 0.2
          })
          return next
        })
        setRevealed((prev) => {
          const next = [...prev]
          newlyVisible.forEach((cardIdx) => {
            next[cardIdx] = true
            done.add(cardIdx)
            const el = cardRefs.current[cardIdx]
            if (el) observer.unobserve(el)
          })
          return next
        })

        if (done.size >= count) {
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    const onMotionChange = () => {
      if (motionQuery.matches) {
        setRevealed(Array.from({ length: count }, () => true))
        setDelays(Array.from({ length: count }, () => 0))
        observer.disconnect()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [count])

  return (
    <section id="stack" aria-labelledby="stack-heading">
      <FadeIn className="wrap">
        <h2 id="stack-heading" className="section-heading">
          <SectionHeadingIcon icon="skills.png" alt="Skills icon" />
          <span>{skills.heading}</span>
        </h2>

        <div className="stack-box">
          <div className="stack-header">
            <div className="stack-title-row">
              <h3 className="stack-subheading">{skills.subheading}</h3>
              <span className="stack-dot" aria-hidden="true" />
            </div>
            <p className="stack-intro">{skills.intro}</p>
          </div>

          <div className="skills-grid">
            {skills.groups.map((group, idx) => {
              const isVisible = revealed[idx] ?? false
              const cardStyle: CSSVarStyle = { '--card-delay': `${(delays[idx] ?? 0).toFixed(1)}s` }
              return (
                <article
                  key={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  data-card-idx={idx}
                  data-reveal={isVisible ? 'visible' : 'pending'}
                  className="skill-card"
                  style={cardStyle}
                >
                  <div className="skill-card-head">
                    <span className="skill-card-icon" aria-hidden="true">
                      {group.icon}
                    </span>
                    <div className="skill-card-titles">
                      <h4 className="skill-card-title">{group.title}</h4>
                      <p className="skill-card-label">{group.label}</p>
                    </div>
                  </div>
                  <ul className="skill-tags">
                    {group.tags.map((tag, tagIdx) => {
                      const tagStyle: CSSVarStyle = { '--tag-i': tagIdx }
                      return (
                        <li className="skill-tag" key={tag} style={tagStyle}>
                          <span className="skill-tag-dot" aria-hidden="true" />
                          <span>{tag}</span>
                        </li>
                      )
                    })}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
