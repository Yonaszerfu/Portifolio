import { useEffect, useRef, useState } from 'react'
import type { CSSVarStyle, Language } from '../types/portfolio'

export interface InfoCardItem {
  icon: string
  label: string
  labelAm: string
  title: string
  titleAm: string
  description: string
  descriptionAm: string
}

// About info cards — edit, add, or remove items below to update the 2x2 grid in About
export const INFO_CARDS: InfoCardItem[] = [
  {
    icon: 'location.png',
    label: 'LOCATION',
    labelAm: 'አድራሻ',
    title: 'Dire Dawa',
    titleAm: 'ድሬዳዋ',
    description: 'Ethiopia',
    descriptionAm: 'ኢትዮጵያ',
  },
  {
    icon: 'language.png',
    label: 'LANGUAGES',
    labelAm: 'ቋንቋዎች',
    title: 'English · Amharic',
    titleAm: 'እንግሊዝኛ · አማርኛ',
    description: 'Af-Somali · Oromifa',
    descriptionAm: 'Af-Somali · Oromifa',
  },
  {
    icon: 'graduation-hat.png',
    label: 'EDUCATION',
    labelAm: 'ትምህርት',
    title: 'Dire Dawa University',
    titleAm: 'ድሬዳዋ ዩኒቨርሲቲ',
    description: 'BSc in Information Technology',
    descriptionAm: 'በኢንፎርሜሽን ቴክኖሎጂ BSc ዲግሪ',
  },
  {
    icon: 'status.png',
    label: 'STATUS',
    labelAm: 'ሁኔታ',
    title: 'Open to Work',
    titleAm: 'ለሥራ ዝግጁ',
    description: 'Freelance & full-time · Remote',
    descriptionAm: 'ፍሪላንስ እና የሙሉ ጊዜ · የርቀት ሥራ',
  },
]

interface InfoCardsProps {
  lang?: Language
}

export default function InfoCards({ lang = 'en' }: InfoCardsProps) {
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

  const isAm = lang === 'am'

  return (
    <ul
      ref={listRef}
      id="info-cards"
      className="info-cards"
      data-reveal={revealed ? 'visible' : 'pending'}
    >
      {INFO_CARDS.map((item, idx) => {
        const label = isAm ? item.labelAm : item.label
        const title = isAm ? item.titleAm : item.title
        const description = isAm ? item.descriptionAm : item.description
        const itemStyle: CSSVarStyle = { '--i': idx }

        return (
          <li
            key={`${item.icon}-${idx}`}
            className={`info-card${item.icon === 'language.png' ? ' is-language' : ''}`}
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
            <span className="info-card-label">{label}</span>
            <h3 className="info-card-title">{title}</h3>
            <p className="info-card-desc">{description}</p>
          </li>
        )
      })}
    </ul>
  )
}
