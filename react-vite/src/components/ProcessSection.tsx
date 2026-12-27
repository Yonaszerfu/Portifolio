import { useEffect, useRef, useState, type PointerEvent } from 'react'
import HeadingLastWord from './HeadingLastWord'
import type { CSSVarStyle, ProcessCardItem, ProcessContent } from '../types/portfolio'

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
}

export default function ProcessSection({ process }: ProcessSectionProps) {
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const [inView, setInView] = useState<boolean>(() =>
    typeof window !== 'undefined' && !('IntersectionObserver' in window)
  )
  const [tappedCard, setTappedCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const tapTimerRef = useRef<number>(0)
  const tapStartRef = useRef<{ x: number; y: number; id: number } | null>(null)

  const clearTap = (immediate: boolean) => {
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current)
      tapTimerRef.current = 0
    }
    if (immediate) {
      setTappedCard(null)
    } else {
      tapTimerRef.current = window.setTimeout(() => {
        tapTimerRef.current = 0
        setTappedCard(null)
      }, 220)
    }
  }

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    }
  }, [])

  const onListPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType === 'mouse' && !window.matchMedia('(hover: none)').matches) return
    const cardEl = (e.target as HTMLElement | null)?.closest('.process-card') as HTMLElement | null
    if (!cardEl) return
    clearTap(true)
    tapStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    setTappedCard(Number(cardEl.dataset.cardIdx))
  }

  const onListPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const start = tapStartRef.current
    if (!start || start.id !== e.pointerId) return
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) {
      tapStartRef.current = null
      clearTap(true)
    }
  }

  const onListPointerUp = () => {
    tapStartRef.current = null
    clearTap(false)
  }

  const onListPointerCancel = () => {
    tapStartRef.current = null
    clearTap(true)
  }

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
      data-in-view={inView ? 'true' : 'false'}
      aria-labelledby="process-heading"
    >
      <div className="wrap process-layout">
        <div className="process-head">
          <h2 id="process-heading" className="process-heading has-underline-target">
            <HeadingLastWord text={process.heading} />
          </h2>
        </div>

        <div className="process-content">
          <ul
            className="process-cards"
            onPointerDown={onListPointerDown}
            onPointerMove={onListPointerMove}
            onPointerUp={onListPointerUp}
            onPointerCancel={onListPointerCancel}
          >
            {PROCESS_CARDS.map((card, idx) => {
              const style: CSSVarStyle = { '--i': idx }
              return (
                <li
                  className={`process-card${tappedCard === idx ? ' is-tapped' : ''}`}
                  data-card-idx={idx}
                  key={card.title}
                  tabIndex={0}
                  style={style}
                >
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
