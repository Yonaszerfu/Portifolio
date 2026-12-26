import { useEffect, useRef, useState } from 'react'
import type { CSSVarStyle } from '../types/portfolio'

export interface InfoCardItem {
  icon: string
  label: string
  title: string
  description: string
}

// About info cards — edit, add, or remove items below to update the 2x2 grid in About
export const INFO_CARDS: InfoCardItem[] = [
  {
    icon: 'location.png',
    label: 'LOCATION',
    title: 'Dire Dawa',
    description: 'Ethiopia',
  },
  {
    icon: 'language.png',
    label: 'LANGUAGES',
    title: 'English · Amharic',
    description: 'Af-Somali · Oromifa',
  },
  {
    icon: 'graduation-hat.png',
    label: 'EDUCATION',
    title: 'Dire Dawa University',
    description: 'BSc in Information Technology',
  },
  {
    icon: 'status.png',
    label: 'STATUS',
    title: 'Open to Work',
    description: 'Freelance & full-time · Remote',
  },
]

export default function InfoCards() {
  const listRef = useRef<HTMLUListElement | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [hiddenIcons, setHiddenIcons] = useState<Record<number, boolean>>({})

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setRevealed(true)
      return
    }
    const el = listRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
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
  }, [])

  return (
    <ul
      ref={listRef}
      id="info-cards"
      className="info-cards"
      data-reveal={revealed ? 'visible' : 'pending'}
    >
      {INFO_CARDS.map((item, idx) => {
        const itemStyle: CSSVarStyle = { '--i': idx }

        return (
          <li
            key={`${item.icon}-${idx}`}
            className="info-card"
            tabIndex={0}
            style={itemStyle}
          >
            <img
              className="info-card-icon"
              src={`${import.meta.env.BASE_URL}icons/${item.icon}`}
              alt=""
              width={36}
              height={36}
              aria-hidden="true"
              style={hiddenIcons[idx] ? { visibility: 'hidden' } : undefined}
              onError={() =>
                setHiddenIcons((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }))
              }
            />
            <span className="info-card-label">{item.label}</span>
            <h3 className="info-card-title">{item.title}</h3>
            <p className="info-card-desc">{item.description}</p>
          </li>
        )
      })}
    </ul>
  )
}
