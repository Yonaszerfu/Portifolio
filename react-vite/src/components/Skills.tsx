import { useEffect, useRef, useState, type PointerEvent } from 'react'
import FadeIn from './FadeIn'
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
  const [inView, setInView] = useState<boolean>(() =>
    typeof window !== 'undefined' && !('IntersectionObserver' in window)
  )
  const [delays, setDelays] = useState<number[]>(() => Array.from({ length: count }, () => 0))
  const [tappedCard, setTappedCard] = useState<number | null>(null)
  const [tappedTag, setTappedTag] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const tapTimerRef = useRef<number>(0)
  const tapStartRef = useRef<{ x: number; y: number; id: number } | null>(null)

  const clearTap = (immediate: boolean) => {
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current)
      tapTimerRef.current = 0
    }
    if (immediate) {
      setTappedCard(null)
      setTappedTag(null)
    } else {
      tapTimerRef.current = window.setTimeout(() => {
        tapTimerRef.current = 0
        setTappedCard(null)
        setTappedTag(null)
      }, 360)
    }
  }

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    }
  }, [])

  const onStackPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && !window.matchMedia('(hover: none)').matches) return
    const target = e.target as HTMLElement | null
    const cardEl = target?.closest('.skill-card') as HTMLElement | null
    const tagEl = target?.closest('.skill-tag') as HTMLElement | null
    if (!cardEl && !tagEl) return
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current)
      tapTimerRef.current = 0
    }
    tapStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    setTappedCard(cardEl ? Number(cardEl.dataset.cardIdx) : null)
    setTappedTag(tagEl?.dataset.tagKey ?? null)
  }

  const onStackPointerMove = (e: PointerEvent<HTMLElement>) => {
    const start = tapStartRef.current
    if (!start || start.id !== e.pointerId) return
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) {
      tapStartRef.current = null
      clearTap(true)
    }
  }

  const onStackPointerUp = () => {
    tapStartRef.current = null
    clearTap(false)
  }

  const onStackPointerCancel = () => {
    tapStartRef.current = null
    clearTap(true)
  }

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
            next[cardIdx] = order * 0.14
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

  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }

    const viewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === el) {
            setInView(entry.isIntersecting)
          }
        })
      },
      { threshold: 0.05 }
    )
    viewObserver.observe(el)

    return () => viewObserver.disconnect()
  }, [])

  return (
    <section
      id="stack"
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      aria-labelledby="stack-heading"
      onPointerDown={onStackPointerDown}
      onPointerMove={onStackPointerMove}
      onPointerUp={onStackPointerUp}
      onPointerCancel={onStackPointerCancel}
    >
      <FadeIn className="wrap">
        <h2 id="stack-heading" className="section-heading">
          <span>{skills.heading}</span>
        </h2>

        <div className="stack-box">
          <div className="stack-header">
            <div className="stack-title-row">
              <h3 className="stack-subheading">{skills.subheading}</h3>
            </div>
            <p className="stack-intro">{skills.intro}</p>
          </div>

          <div className="skills-grid">
            {skills.groups.map((group, idx) => {
              const isVisible = revealed[idx] ?? false
              const cardStyle: CSSVarStyle = {
                '--card-delay': `${(delays[idx] ?? 0).toFixed(2)}s`,
                '--skill-i': idx,
              }
              return (
                <article
                  key={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  tabIndex={0}
                  data-card-idx={idx}
                  data-reveal={isVisible ? 'visible' : 'pending'}
                  className={`skill-card${tappedCard === idx ? ' is-tapped' : ''}`}
                  style={cardStyle}
                >
                  <span className="skill-card-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="skill-card-head">
                    <span className="skill-card-icon" aria-hidden="true">
                      <span className="skill-card-glyph">{group.icon}</span>
                    </span>
                    <div className="skill-card-titles">
                      <h4 className="skill-card-title">{group.title}</h4>
                      <p className="skill-card-label">{group.label}</p>
                    </div>
                  </div>
                  <ul className="skill-tags">
                    {group.tags.map((tag, tagIdx) => {
                      const tagKey = `${idx}-${tag}`
                      const tagStyle: CSSVarStyle = { '--tag-i': tagIdx }
                      return (
                        <li
                          className={`skill-tag${tappedTag === tagKey ? ' is-tapped' : ''}`}
                          key={tag}
                          data-tag-key={tagKey}
                          style={tagStyle}
                        >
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
