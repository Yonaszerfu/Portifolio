import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

interface BackToTopProps {
  label: string
}

export default function BackToTop({ label }: BackToTopProps) {
  const [visible, setVisible] = useState<boolean>(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let rafId = 0

    const updateVisibility = () => {
      rafId = 0
      const scrollTop =
        window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const isAtEnd = maxScroll > 40 && scrollTop >= maxScroll - 40
      setVisible(isAtEnd)
    }

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVisibility)
      }
    }

    updateVisibility()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [pathname])

  const handleClick = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      id="back-to-top"
      type="button"
      className={visible ? 'back-to-top is-visible' : 'back-to-top'}
      aria-label={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleClick}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}
