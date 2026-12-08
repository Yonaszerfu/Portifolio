import { useEffect, useRef, useState } from 'react'

export interface ProgressBarProps {
  label: string
  ariaLabel: string
  target: number
  active?: boolean
  duration?: number
}

export default function ProgressBar({
  label,
  ariaLabel,
  target,
  active = true,
  duration = 1200,
}: ProgressBarProps) {
  const clampedTarget = Math.max(0, Math.min(100, Number(target) || 0))

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [displayPct, setDisplayPct] = useState<number>(() =>
    prefersReducedMotion() ? clampedTarget : 0
  )
  const [fillPct, setFillPct] = useState<number>(() =>
    prefersReducedMotion() ? clampedTarget : 0
  )
  const hasAnimatedRef = useRef<boolean>(false)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      hasAnimatedRef.current = true
      setDisplayPct(clampedTarget)
      setFillPct(clampedTarget)
      return
    }

    if (!active || hasAnimatedRef.current) {
      return
    }

    hasAnimatedRef.current = true
    let frameId = 0
    let startTime: number | null = null

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp
      }
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = clampedTarget * eased

      setFillPct(current)
      setDisplayPct(Math.round(current))

      if (progress < 1 && !motionQuery.matches) {
        frameId = window.requestAnimationFrame(step)
      } else {
        setFillPct(clampedTarget)
        setDisplayPct(clampedTarget)
      }
    }

    frameId = window.requestAnimationFrame(step)

    const onMotionChange = () => {
      if (motionQuery.matches) {
        window.cancelAnimationFrame(frameId)
        setFillPct(clampedTarget)
        setDisplayPct(clampedTarget)
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      window.cancelAnimationFrame(frameId)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [active, clampedTarget, duration])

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
        <div className="uni-progress-fill" style={{ width: `${fillPct}%` }} />
      </div>
    </>
  )
}
