import { useEffect, useRef, useState } from 'react'
import InfoCards from './InfoCards'
import type { AboutContent } from '../types/portfolio'

interface AboutProps {
  about: AboutContent
  introDone?: boolean
}

export default function About({ about, introDone = true }: AboutProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [revealed, setRevealed] = useState<boolean>(false)
  const [ready, setReady] = useState<boolean>(false)

  useEffect(() => {
    if (!introDone) return
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setReady(true)
      setRevealed(true)
      return
    }
    const el = sectionRef.current
    if (!el) return

    setReady(true)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            setRevealed(false)
          } else if (entry.intersectionRatio >= 0.08) {
            setRevealed(true)
          }
        })
      },
      { threshold: [0, 0.08] }
    )
    observer.observe(el)

    const onMotionChange = () => {
      if (motionQuery.matches) {
        setRevealed(true)
        observer.disconnect()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [introDone])

  const revealAttr = ready ? (revealed ? 'visible' : 'pending') : undefined

  return (
    <section
      id="about"
      ref={sectionRef}
      data-about-reveal={revealAttr}
      aria-labelledby="about-heading"
    >
      <div className="wrap about">
        <h2 id="about-heading" className="section-heading">
          <span>{about.heading}</span>
        </h2>
        <div className="about-body">
          <p>{about.p1}</p>
        </div>
        <InfoCards />
      </div>
    </section>
  )
}
