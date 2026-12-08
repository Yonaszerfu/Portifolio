import { useEffect, useRef, useState } from 'react'
import type { CSSVarStyle, IntroContent } from '../types/portfolio'

export interface IntroConfig {
  logoInMs: number
  barDelay: number
  duration: number
  pauseAtFull: number
  contentOutMs: number
  exitDuration: number
  minTime: number
  maxTime: number
  logoText: string
  fullName: string
  showOncePerSession: boolean
}

declare global {
  interface Window {
    INTRO_CONFIG?: Partial<IntroConfig>
  }
}

const DEFAULT_CONFIG: IntroConfig = {
  logoInMs: 300,
  barDelay: 250,
  duration: 900,
  pauseAtFull: 100,
  contentOutMs: 350,
  exitDuration: 600,
  minTime: 1300,
  maxTime: 4000,
  logoText: '</> Yonka.',
  fullName: 'Yonas Zerfu',
  showOncePerSession: true,
}

function readNum(v: unknown, fallback: number, allowZero: boolean): number {
  const n = Number(v)
  return Number.isFinite(n) && (allowZero ? n >= 0 : n > 0) ? n : fallback
}

interface IntroLoaderProps {
  intro: IntroContent
  onLeave: () => void
  onDone: () => void
}

export default function IntroLoader({ intro, onLeave, onDone }: IntroLoaderProps) {
  const cfg: IntroConfig = {
    ...DEFAULT_CONFIG,
    ...(typeof window !== 'undefined' ? window.INTRO_CONFIG : undefined),
  }
  const [progress, setProgress] = useState<number>(0)

  const loaderRef = useRef<HTMLDivElement | null>(null)
  const onLeaveRef = useRef(onLeave)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onLeaveRef.current = onLeave
    onDoneRef.current = onDone
  }, [onLeave, onDone])

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const logoInMs = readNum(cfg.logoInMs, DEFAULT_CONFIG.logoInMs, false)
  const barDelay = reduced ? 0 : readNum(cfg.barDelay, DEFAULT_CONFIG.barDelay, true)
  const duration = reduced ? 150 : readNum(cfg.duration, DEFAULT_CONFIG.duration, false)
  const pauseAtFull = reduced ? 0 : readNum(cfg.pauseAtFull, DEFAULT_CONFIG.pauseAtFull, true)
  const contentOutMs = reduced ? 250 : readNum(cfg.contentOutMs, DEFAULT_CONFIG.contentOutMs, true)
  const exitDuration = reduced ? 250 : readNum(cfg.exitDuration, DEFAULT_CONFIG.exitDuration, false)
  const minTime = reduced ? 150 : readNum(cfg.minTime, DEFAULT_CONFIG.minTime, true)
  const maxTime = readNum(cfg.maxTime, DEFAULT_CONFIG.maxTime, false)

  useEffect(() => {
    const root = document.documentElement
    const loaderEl = loaderRef.current
    const prevHtmlOverflow = root.style.overflow
    const prevBodyOverflow = document.body.style.overflow

    const startTime = performance.now()
    let pageLoaded = document.readyState === 'complete'
    let closing = false
    let closed = false
    let rafId = 0
    let t1 = 0
    let t2 = 0

    const onLoad = () => {
      pageLoaded = true
    }
    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true })
    }

    const markSeen = () => {
      if (cfg.showOncePerSession !== false) {
        try {
          sessionStorage.setItem('yonka_intro_seen', '1')
        } catch {}
      }
    }

    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.target === loaderEl && e.propertyName === 'opacity') {
        finish()
      }
    }

    const finish = () => {
      if (closed) return
      closed = true
      if (rafId) window.cancelAnimationFrame(rafId)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(failsafe)
      window.removeEventListener('load', onLoad)
      document.removeEventListener('visibilitychange', onVisibility)
      loaderEl?.removeEventListener('transitionend', onTransitionEnd)
      if (loaderEl) {
        loaderEl.style.visibility = 'hidden'
        loaderEl.style.pointerEvents = 'none'
      }
      markSeen()
      root.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      onDoneRef.current()
    }

    const onVisibility = () => {
      if (performance.now() - startTime >= maxTime) {
        finish()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    const beginLeave = () => {
      if (closing || closed) return
      closing = true
      loaderEl?.addEventListener('transitionend', onTransitionEnd)
      onLeaveRef.current()
      t2 = window.setTimeout(finish, exitDuration + 60)
    }

    const tick = (now: number) => {
      if (closed || closing) return
      if (now - startTime >= maxTime) {
        finish()
        return
      }
      const sinceDelay = now - (startTime + barDelay)
      if (sinceDelay >= 0) {
        const raw = Math.min(sinceDelay / duration, 1)
        const eased = 1 - Math.pow(1 - raw, 3)
        setProgress(eased)
        if (raw >= 1 && now - startTime >= minTime && pageLoaded) {
          setProgress(1)
          t1 = window.setTimeout(beginLeave, pauseAtFull)
          return
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const failsafe = window.setTimeout(finish, maxTime)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      closed = true
      if (rafId) window.cancelAnimationFrame(rafId)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(failsafe)
      window.removeEventListener('load', onLoad)
      document.removeEventListener('visibilitychange', onVisibility)
      loaderEl?.removeEventListener('transitionend', onTransitionEnd)
      root.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [barDelay, cfg.showOncePerSession, duration, exitDuration, maxTime, minTime, pauseAtFull])

  const slashIdx = cfg.logoText.indexOf('/')
  const loaderStyle: CSSVarStyle = {
    '--intro-logo-ms': `${logoInMs}ms`,
    '--intro-content-out-ms': `${contentOutMs}ms`,
    '--intro-exit-ms': `${exitDuration}ms`,
  }
  const fillStyle: CSSVarStyle = { '--progress': progress }

  return (
    <div ref={loaderRef} id="intro-loader" className="intro-loader" style={loaderStyle}>
      <span className="sr-only" role="status" aria-live="polite">
        {intro.loading}
      </span>
      <div className="intro-glow" aria-hidden="true" />
      <div className="intro-inner" aria-hidden="true">
        <p className="intro-logo">
          {slashIdx !== -1 ? (
            <>
              {cfg.logoText.slice(0, slashIdx)}
              <span className="intro-slash">/</span>
              {cfg.logoText.slice(slashIdx + 1)}
            </>
          ) : (
            cfg.logoText
          )}
        </p>
        <p className="intro-name">{cfg.fullName}</p>
        <div className="intro-progress-wrap">
          <div className="intro-track">
            <div className="intro-fill" style={fillStyle} />
          </div>
          <span className="intro-pct">{Math.round(progress * 100)}%</span>
        </div>
      </div>
    </div>
  )
}
