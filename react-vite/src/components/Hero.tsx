import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import SocialLinks from './SocialLinks'
import { useTypewriter } from '../hooks/useTypewriter'
import type { CSSVarStyle, HeroContent } from '../types/portfolio'

interface TypedRoleProps {
  words: string[]
  active?: boolean
  reducedMotion?: boolean
}

function TypedRole({ words, active = true, reducedMotion = false }: TypedRoleProps) {
  const { text, fullWord } = useTypewriter(words, { active, reducedMotion })

  if (reducedMotion) {
    return (
      <span id="typed" className="role-static">
        {fullWord}
      </span>
    )
  }

  return (
    <span className="role-type-wrap">
      <span className="role-outline" aria-hidden="true">
        {fullWord}
      </span>
      <span id="typed" className="role-filled">
        {text}
        <span className="caret" aria-hidden="true" />
      </span>
    </span>
  )
}

interface StatusPillProps {
  status: string
  prefix: string
  words: string[]
  active?: boolean
  reducedMotion?: boolean
}

const STATUS_STAY_MS = 1200
const STATUS_ANIM_MS = 250

function StatusPill({
  status,
  prefix,
  words,
  active = true,
  reducedMotion = false,
}: StatusPillProps) {
  const [wordIndex, setWordIndex] = useState<number>(0)
  const [phase, setPhase] = useState<'idle' | 'exiting' | 'entering'>('idle')
  const [wordWidth, setWordWidth] = useState<number | undefined>(undefined)
  const sizerRef = useRef<HTMLSpanElement | null>(null)

  const currentWord = words.length > 0 ? (words[wordIndex % words.length] ?? '') : ''

  useLayoutEffect(() => {
    const sizer = sizerRef.current
    if (!sizer) return
    const nextWidth = Math.ceil(sizer.getBoundingClientRect().width)
    if (nextWidth > 0) {
      setWordWidth(nextWidth)
    }
  }, [currentWord])

  useEffect(() => {
    setWordIndex(0)
    setPhase('idle')
  }, [words])

  useEffect(() => {
    if (!active || reducedMotion || words.length < 2) {
      return undefined
    }

    let stayTimer = 0
    let swapTimer = 0
    let rafId = 0

    const clearTimers = () => {
      if (stayTimer) window.clearTimeout(stayTimer)
      if (swapTimer) window.clearTimeout(swapTimer)
      if (rafId) window.cancelAnimationFrame(rafId)
      stayTimer = 0
      swapTimer = 0
      rafId = 0
    }

    const scheduleNext = () => {
      clearTimers()
      if (document.hidden) return
      stayTimer = window.setTimeout(() => {
        if (document.hidden) return
        setPhase('exiting')
        swapTimer = window.setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % words.length)
          setPhase('entering')
          rafId = window.requestAnimationFrame(() => {
            rafId = window.requestAnimationFrame(() => {
              setPhase('idle')
              scheduleNext()
            })
          })
        }, STATUS_ANIM_MS)
      }, STATUS_STAY_MS)
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearTimers()
        setPhase('idle')
      } else {
        scheduleNext()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    scheduleNext()

    return () => {
      clearTimers()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [active, reducedMotion, words])

  const wordClass =
    phase === 'exiting'
      ? 'status-word is-exiting'
      : phase === 'entering'
        ? 'status-word is-entering'
        : 'status-word'

  return (
    <span className="status-pill" aria-live="off">
      <span className="status-dot" aria-hidden="true" />
      <span className="sr-only">{status}</span>
      <span className="status-text" aria-hidden="true">
        <span className="status-prefix">{prefix}</span>
        <span
          className="status-word-wrap"
          style={wordWidth !== undefined ? { width: `${wordWidth}px` } : undefined}
        >
          <span ref={sizerRef} className="status-word-sizer">
            {currentWord}
          </span>
          <span className={wordClass}>{currentWord}</span>
        </span>
      </span>
    </span>
  )
}

function renderNameChars(fullName: string): ReactNode[] {
  const tokens: ReactNode[] = []
  const chars = Array.from(fullName.trim())
  let wordLetters: ReactNode[] = []
  let wordIndex = 0
  let letterIndex = 0

  const flushWord = () => {
    if (wordLetters.length === 0) return
    tokens.push(
      <span key={`word-${wordIndex}`} className="hero-word" aria-hidden="true">
        {wordLetters}
      </span>
    )
    wordLetters = []
    wordIndex += 1
  }

  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i]
    if (ch === ' ') {
      flushWord()
      tokens.push(
        <span key={`space-${i}`} className="char is-space" aria-hidden="true">
          &nbsp;
        </span>
      )
      tokens.push(<wbr key={`wbr-${i}`} />)
    } else {
      const idx = letterIndex
      wordLetters.push(
        <span
          key={`char-${idx}`}
          className="char"
          aria-hidden="true"
          style={{ '--li': idx, '--i': idx } as CSSVarStyle}
        >
          {ch}
        </span>
      )
      letterIndex += 1
    }
  }

  flushWord()
  return tokens
}

interface HeroProps {
  hero: HeroContent
  heroAnimated?: boolean
  typingActive?: boolean
}

export default function Hero({ hero, heroAnimated = false, typingActive = true }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const photoRef = useRef<HTMLImageElement | null>(null)
  const [photoVisible, setPhotoVisible] = useState<boolean>(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const img = photoRef.current
    if (img && img.complete && img.naturalWidth === 0) {
      setPhotoVisible(false)
    }
  }, [])

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: fine)')
    let rafId = 0
    let active = false
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0

    const step = () => {
      cx += (tx - cx) * 0.14
      cy += (ty - cy) * 0.14
      el.style.setProperty('--mx', `${cx.toFixed(1)}px`)
      el.style.setProperty('--my', `${cy.toFixed(1)}px`)
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
        rafId = window.requestAnimationFrame(step)
      } else {
        rafId = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      if (motionQuery.matches || !pointerQuery.matches) return
      const rect = el.getBoundingClientRect()
      tx = e.clientX - rect.left
      ty = e.clientY - rect.top
      if (!active) {
        active = true
        cx = tx
        cy = ty
        el.setAttribute('data-glow', 'active')
      }
      if (!rafId) rafId = window.requestAnimationFrame(step)
    }

    const onLeave = () => {
      active = false
      el.removeAttribute('data-glow')
    }

    const onMotionChange = () => {
      if (motionQuery.matches) {
        active = false
        el.removeAttribute('data-glow')
        el.style.removeProperty('--mx')
        el.style.removeProperty('--my')
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      }
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      motionQuery.removeEventListener('change', onMotionChange)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      className={heroAnimated ? 'hero is-animated' : 'hero'}
      aria-labelledby="hero-name"
      ref={heroRef}
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-main">
          <div className="hero-eyebrow" style={{ '--delay': '0.12s' } as CSSVarStyle}>
            <p className="hello">{hero.hello}</p>
            <StatusPill
              status={hero.status}
              prefix={hero.statusPrefix}
              words={hero.statusWords}
              active={typingActive}
              reducedMotion={Boolean(reduce)}
            />
          </div>
          <div className="hero-title-wrap">
            <div className="hero-aura" aria-hidden="true" />
            <h1 id="hero-name" aria-label={hero.name}>
              {renderNameChars(hero.name)}
            </h1>
          </div>
          {photoVisible && (
            <div className="hero-photo-wrap" style={{ '--delay': '0.9s' } as CSSVarStyle}>
              <div className="hero-photo-float">
                <div className="photo">
                  <img
                    ref={photoRef}
                    className="hero-photo"
                    src={`${import.meta.env.BASE_URL}yonas.jpg`}
                    alt="Photo of Yonas Zerfu"
                    width={240}
                    height={240}
                    onError={() => setPhotoVisible(false)}
                  />
                  <svg className="photo-rings" viewBox="0 0 200 200" aria-hidden="true">
                    <circle
                      className="photo-ring photo-ring-yellow"
                      cx={100}
                      cy={100}
                      r={84}
                      pathLength={360}
                      fill="none"
                      stroke="#f5c518"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeDasharray="70 110"
                      strokeDashoffset={35}
                    />
                    <circle
                      className="photo-ring photo-ring-orange"
                      cx={100}
                      cy={100}
                      r={92}
                      pathLength={360}
                      fill="none"
                      stroke="#b85a16"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeDasharray="80 100"
                      strokeDashoffset={-50}
                    />
                    <circle className="photo-pulse" cx={171} cy={171} r={6} fill="#00c853" />
                    <circle className="photo-dot" cx={171} cy={171} r={6} fill="#00c853" />
                  </svg>
                </div>
              </div>
            </div>
          )}
          <p className="role" aria-live="off" style={{ '--delay': '1.1s' } as CSSVarStyle}>
            <TypedRole
              words={hero.roles}
              active={typingActive}
              reducedMotion={Boolean(reduce)}
            />
          </p>
          <p className="lede" style={{ '--delay': '1.25s' } as CSSVarStyle}>
            {hero.lede}
          </p>
          <SocialLinks staggered />
          <div className="btns" style={{ '--delay': '1.7s' } as CSSVarStyle}>
            <Link className="btn primary" to="/projects">
              {hero.ctaWork} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <a
              className="btn"
              href={`${import.meta.env.BASE_URL}assets/Yonas_Zerfu_CV.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Yonas Zerfu's CV (opens in a new tab)"
            >
              {hero.ctaCv} <span aria-hidden="true">↗</span>
            </a>
            <Link className="btn" to="/#contact">{hero.ctaContact}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
