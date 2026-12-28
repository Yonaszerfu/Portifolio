import { Fragment, useEffect, useRef, useState, type PointerEvent } from 'react'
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
  const isStaticEnv = () =>
    typeof window === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)

  const [isMobileView, setIsMobileView] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches
  )
  const [headVisible, setHeadVisible] = useState<boolean>(() => isStaticEnv())
  const [sectionCardsVisible, setSectionCardsVisible] = useState<boolean>(() => isStaticEnv())
  const [mobileCardsVisible, setMobileCardsVisible] = useState<boolean[]>(() =>
    PROCESS_CARDS.map(() => isStaticEnv())
  )
  const [inView, setInView] = useState<boolean>(() =>
    typeof window !== 'undefined' && !('IntersectionObserver' in window)
  )
  const [tappedCard, setTappedCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const headRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<Array<HTMLLIElement | null>>([])
  const headDoneRef = useRef<boolean>(isStaticEnv())
  const sectionDoneRef = useRef<boolean>(isStaticEnv())
  const cardsDoneRef = useRef<boolean[]>(PROCESS_CARDS.map(() => isStaticEnv()))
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
    const mobileMq = window.matchMedia('(max-width: 899px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMqChange = () => {
      setIsMobileView(mobileMq.matches)
    }
    setIsMobileView(mobileMq.matches)
    mobileMq.addEventListener('change', onMqChange)

    const markAllVisible = () => {
      headDoneRef.current = true
      sectionDoneRef.current = true
      cardsDoneRef.current = PROCESS_CARDS.map(() => true)
      setHeadVisible(true)
      setSectionCardsVisible(true)
      setMobileCardsVisible(PROCESS_CARDS.map(() => true))
    }

    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      markAllVisible()
      return () => mobileMq.removeEventListener('change', onMqChange)
    }

    const sectionEl = sectionRef.current
    const headEl = headRef.current
    let sectionObs: IntersectionObserver | null = null
    let headObs: IntersectionObserver | null = null
    let cardsObs: IntersectionObserver | null = null

    if (mobileMq.matches) {
      if (!headDoneRef.current && headEl) {
        headObs = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.2)) {
              headDoneRef.current = true
              setHeadVisible(true)
              if (headObs) headObs.disconnect()
            }
          },
          { threshold: [0, 0.2] }
        )
        headObs.observe(headEl)
      }

      const pendingCards = cardRefs.current.filter(
        (cardEl, idx): cardEl is HTMLLIElement => Boolean(cardEl && !cardsDoneRef.current[idx])
      )
      if (pendingCards.length) {
        cardsObs = new IntersectionObserver(
          (entries) => {
            setMobileCardsVisible((prev) => {
              let next = prev
              entries.forEach((entry) => {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
                  const idx = Number((entry.target as HTMLElement).dataset.cardIdx)
                  if (!Number.isNaN(idx)) {
                    cardsDoneRef.current[idx] = true
                    if (!next[idx]) {
                      if (next === prev) next = prev.slice()
                      next[idx] = true
                    }
                  }
                  if (cardsObs) cardsObs.unobserve(entry.target)
                }
              })
              return next
            })
          },
          { threshold: [0, 0.2] }
        )
        pendingCards.forEach((cardEl) => cardsObs && cardsObs.observe(cardEl))
      }
    } else if (sectionEl && !sectionDoneRef.current) {
      sectionObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.2)) {
            markAllVisible()
            if (sectionObs) sectionObs.disconnect()
          }
        },
        { threshold: [0, 0.2] }
      )
      sectionObs.observe(sectionEl)
    }

    const onMotionChange = () => {
      if (motionQuery.matches) {
        if (sectionObs) sectionObs.disconnect()
        if (headObs) headObs.disconnect()
        if (cardsObs) cardsObs.disconnect()
        markAllVisible()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      mobileMq.removeEventListener('change', onMqChange)
      motionQuery.removeEventListener('change', onMotionChange)
      if (sectionObs) sectionObs.disconnect()
      if (headObs) headObs.disconnect()
      if (cardsObs) cardsObs.disconnect()
    }
  }, [isMobileView])

  const headingWords = process.heading.trim().split(/\s+/)

  return (
    <section
      id="process"
      ref={sectionRef}
      data-head-reveal={headVisible ? 'visible' : 'pending'}
      data-reveal={isMobileView ? undefined : sectionCardsVisible ? 'visible' : 'pending'}
      data-in-view={inView ? 'true' : 'false'}
      aria-labelledby="process-heading"
    >
      <div className="wrap process-layout">
        <div className="process-head" ref={headRef}>
          <h2 id="process-heading" className="process-heading has-underline-target">
            {headingWords.map((word, wIdx) => {
              const wordStyle: CSSVarStyle = { '--w': wIdx }
              const span = (
                <span className="process-word" style={wordStyle}>
                  {word}
                </span>
              )
              if (wIdx === headingWords.length - 1) {
                return (
                  <span key={`${word}-${wIdx}`} className="title-underline-target">
                    {span}
                  </span>
                )
              }
              return (
                <Fragment key={`${word}-${wIdx}`}>
                  {span}{' '}
                </Fragment>
              )
            })}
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
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className={`process-card${tappedCard === idx ? ' is-tapped' : ''}`}
                  data-card-idx={idx}
                  data-card-reveal={
                    isMobileView ? (mobileCardsVisible[idx] ? 'visible' : 'pending') : undefined
                  }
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
