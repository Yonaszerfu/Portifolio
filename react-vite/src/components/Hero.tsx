import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import SocialLinks from './SocialLinks'
import type { HeroContent } from '../types/portfolio'

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
}

interface TypedProps {
  words: string[]
  active?: boolean
}

function Typed({ words, active = true }: TypedProps) {
  const [text, setText] = useState<string>(words[0] ?? '')

  useEffect(() => {
    setText(words[0] ?? '')
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    let c = 0
    let del = false
    let timer: number | undefined

    const tick = () => {
      const w = words[i] ?? ''
      setText(w.slice(0, c))
      if (!del && c === w.length) {
        del = true
        timer = window.setTimeout(tick, 1400)
        return
      }
      if (del && c === 0) {
        del = false
        i = (i + 1) % words.length
      }
      c += del ? -1 : 1
      timer = window.setTimeout(tick, del ? 35 : 70)
    }

    tick()
    return () => {
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [words, active])

  return <span id="typed">{text}</span>
}

interface HeroProps {
  hero: HeroContent
  heroVisible?: boolean
  typingActive?: boolean
}

export default function Hero({ hero, heroVisible = true, typingActive = true }: HeroProps) {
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
    <section className="hero" aria-labelledby="hero-name" ref={heroRef}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-inner">
        <motion.div
          className="hero-main"
          variants={heroContainer}
          initial={reduce ? false : 'hidden'}
          animate={heroVisible || reduce ? 'visible' : 'hidden'}
        >
          <motion.div className="hero-eyebrow" variants={heroItem}>
            <p className="hello">{hero.hello}</p>
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {hero.status}
            </span>
          </motion.div>
          <motion.div className="hero-title-wrap" variants={heroItem}>
            <div className="hero-aura" aria-hidden="true" />
            <h1 id="hero-name">{hero.name}</h1>
          </motion.div>
          {photoVisible && (
            <motion.img
              ref={photoRef}
              className="hero-photo"
              src={`${import.meta.env.BASE_URL}yonas.jpg`}
              alt="Photo of Yonas Zerfu"
              width={240}
              height={240}
              variants={heroItem}
              whileHover={reduce ? undefined : { scale: 1.03 }}
              onError={() => setPhotoVisible(false)}
            />
          )}
          <motion.p className="role" aria-live="off" variants={heroItem}>
            <Typed words={hero.roles} active={typingActive} />
            <span className="caret" aria-hidden="true" />
          </motion.p>
          <motion.p className="lede" variants={heroItem}>{hero.lede}</motion.p>
          <motion.div variants={heroItem}>
            <SocialLinks />
          </motion.div>
          <motion.div className="btns" variants={heroItem}>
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
