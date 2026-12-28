import { useEffect, useState } from 'react'

export interface ProgressBarProps {
  label: string
  ariaLabel: string
  target: number
  active?: boolean
  duration?: number
  delay?: number
}

export default function ProgressBar({
  label,
  ariaLabel,
  target,
  active = true,
  duration = 1600,
  delay = 800,
}: ProgressBarProps) {
  const clampedTarget = Math.max(0, Math.min(100, Number(target) || 0))

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))

  const [displayPct, setDisplayPct] = useState<number>(() =>
    prefersReducedMotion() ? clampedTarget : 0
  )
  const [fillScale, setFillScale] = useState<number>(() =>
    prefersReducedMotion() ? 1 : 0
  )

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setFillScale(1)
      setDisplayPct(clampedTarget)
      return
    }

    if (!active) {
      setFillScale(0)
      setDisplayPct(0)
      return
    }

    let delayTimer = 0
    let frameId = 0
    let startTime: number | null = null

    setFillScale(0)
    setDisplayPct(0)

    const step = (timestamp: number) => {
      if (motionQuery.matches) {
        setFillScale(1)
        setDisplayPct(clampedTarget)
        return
      }
      if (startTime === null) {
        startTime = timestamp
      }
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setFillScale(eased)
      setDisplayPct(Math.round(clampedTarget * eased))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      } else {
        setFillScale(1)
        setDisplayPct(clampedTarget)
      }
    }

    delayTimer = window.setTimeout(() => {
      delayTimer = 0
      frameId = window.requestAnimationFrame(step)
    }, delay)

    const onMotionChange = () => {
      if (motionQuery.matches) {
        if (delayTimer) window.clearTimeout(delayTimer)
        if (frameId) window.cancelAnimationFrame(frameId)
        setFillScale(1)
        setDisplayPct(clampedTarget)
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      if (delayTimer) window.clearTimeout(delayTimer)
      if (frameId) window.cancelAnimationFrame(frameId)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [active, clampedTarget, delay, duration])

  return (
    <>
      <div className="uni-progress-head">
        <span className="uni-progress-label">{label}</span>
        <span className="uni-progress-pct">{displayPct}%</span>
      </div>
      <div
        className="uni-progress-track"
        role="progressbar"
        aria-valuenow={clampedTarget}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
      >
        <div
          className="uni-progress-fill"
          style={{ width: `${clampedTarget}%`, transform: `scaleX(${fillScale})` }}
        />
      </div>
    </>
  )
}
