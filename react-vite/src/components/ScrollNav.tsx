import { useEffect, useRef, useState } from 'react'
import type { ScrollNavContent } from '../types/portfolio'

type ScrollNavIconName =
  | 'home'
  | 'user'
  | 'cap'
  | 'code'
  | 'briefcase'
  | 'folder'
  | 'quote'
  | 'envelope'

interface ScrollNavSectionItem {
  id: string
  label: string
  icon: ScrollNavIconName
}

// Scroll navigator sections — edit, reorder, add, or remove { id, label, icon } items in page order.
// Supported icons: 'home', 'user', 'cap', 'code', 'briefcase', 'folder', 'quote', 'envelope'.
const SCROLL_NAV_SECTIONS: ScrollNavSectionItem[] = [
  { id: 'top', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'education', label: 'Education', icon: 'cap' },
  { id: 'stack', label: 'Skills', icon: 'code' },
  { id: 'work', label: 'Services', icon: 'briefcase' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'testimonials', label: 'Testimonials', icon: 'quote' },
  { id: 'contact', label: 'Contact', icon: 'envelope' },
]

const ICON_PATHS: Record<ScrollNavIconName, string[]> = {
  home: ['M3 10.5L12 3l9 7.5', 'M5 9.5V20h5v-6h4v6h5V9.5'],
  user: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  cap: ['M22 10L12 5 2 10l10 5 10-5z', 'M6 12.5v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5'],
  code: ['M8 8l-5 4 5 4', 'M16 8l5 4-5 4'],
  briefcase: ['M3 7h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  folder: ['M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v2H2V6z', 'M2 10h20l-2 9a2 2 0 0 1-2 1H6a2 2 0 0 1-2-1l-2-9z'],
  quote: ['M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v6a5 5 0 0 1-5 5', 'M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v6a5 5 0 0 1-5 5'],
  envelope: ['M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M2 7l10 6 10-6'],
}

function SectionIcon({ name }: { name: ScrollNavIconName }) {
  return (
    <svg
      className="scroll-nav-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

interface ScrollNavProps {
  scrollNav: ScrollNavContent
  activeSection: string
  onActiveSectionChange: (id: string) => void
  menuOpen: boolean
}

export default function ScrollNav({
  scrollNav,
  activeSection,
  onActiveSectionChange,
  menuOpen,
}: ScrollNavProps) {
  const [progress, setProgress] = useState<number>(0)
  const [scrolledPast, setScrolledPast] = useState<boolean>(false)
  const [photoVisible, setPhotoVisible] = useState<boolean>(true)
  const photoRef = useRef<HTMLImageElement | null>(null)
  const activeRef = useRef<string>(activeSection)
  activeRef.current = activeSection

  useEffect(() => {
    const img = photoRef.current
    if (img && img.complete && img.naturalWidth === 0) {
      setPhotoVisible(false)
    }
  }, [])

  useEffect(() => {
    const targets = SCROLL_NAV_SECTIONS.map((item) => {
      const el =
        item.id === 'top'
          ? document.querySelector('.hero') || document.getElementById('top')
          : document.getElementById(item.id)
      return el ? { id: item.id, el } : null
    }).filter((entry): entry is { id: string; el: Element } => entry !== null)

    if (targets.length === 0) return

    const visibleRatios: Record<string, number> = {}
    let observer: IntersectionObserver | null = null

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const match = targets.find((item) => item.el === entry.target)
            if (!match) return
            if (entry.isIntersecting) {
              visibleRatios[match.id] = entry.intersectionRatio
            } else {
              delete visibleRatios[match.id]
            }
          })

          if (window.scrollY < 80) {
            if (activeRef.current !== 'top') onActiveSectionChange('top')
            return
          }

          const maxScroll = document.documentElement.scrollHeight - window.innerHeight
          if (maxScroll > 0 && window.scrollY >= maxScroll - 4) {
            const lastId = targets[targets.length - 1].id
            if (activeRef.current !== lastId) onActiveSectionChange(lastId)
            return
          }

          let bestId: string | null = null
          let bestRatio = -1
          targets.forEach((item) => {
            const ratio = visibleRatios[item.id]
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio
              bestId = item.id
            }
          })

          if (bestId && bestId !== activeRef.current) {
            onActiveSectionChange(bestId)
          }
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.1, 0.25, 0.5] }
      )

      targets.forEach((item) => observer?.observe(item.el))
    }

    let rafId = 0
    const syncScroll = () => {
      rafId = 0
      const y = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
      setProgress(ratio * 100)
      setScrolledPast(y > 200)

      if (y < 80 && activeRef.current !== 'top') {
        onActiveSectionChange('top')
      } else if (maxScroll > 0 && y >= maxScroll - 4) {
        const lastId = targets[targets.length - 1].id
        if (activeRef.current !== lastId) onActiveSectionChange(lastId)
      }
    }

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll)
      }
    }

    syncScroll()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      observer?.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [onActiveSectionChange])

  const scrollToSection = (id: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior })
    } else {
      const target = document.getElementById(id)
      target?.scrollIntoView({ behavior })
    }
    onActiveSectionChange(id)
  }

  const activeIdx = Math.max(
    0,
    SCROLL_NAV_SECTIONS.findIndex((item) => item.id === activeSection)
  )

  return (
    <nav
      id="scroll-nav"
      className="scroll-nav"
      aria-label={scrollNav.aria}
      data-scrolled={scrolledPast ? 'true' : 'false'}
      data-menu-open={menuOpen ? 'true' : 'false'}
    >
      <div className="scroll-nav-list-wrap">
        <div className="scroll-nav-track" aria-hidden="true">
          <span className="scroll-nav-progress" style={{ height: `${progress.toFixed(2)}%` }} />
        </div>
        <ol className="scroll-nav-list">
          {SCROLL_NAV_SECTIONS.map((item, idx) => {
            const label = scrollNav.sections[item.id] || item.label
            const isActive = idx === activeIdx
            const isPassed = idx < activeIdx
            const isFar = Math.abs(idx - activeIdx) > 2

            return (
              <li
                key={item.id}
                className={`scroll-nav-item${isActive ? ' is-active' : ''}${isPassed ? ' is-passed' : ''}`}
                data-far={isFar ? 'true' : undefined}
              >
                <a
                  className="scroll-nav-link"
                  href={`#${item.id}`}
                  aria-label={label}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                >
                  <SectionIcon name={item.icon} />
                </a>
                <span className="scroll-nav-tooltip" aria-hidden="true">
                  {label}
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="scroll-nav-top-wrap">
        <button
          type="button"
          className="scroll-nav-top"
          aria-label={scrollNav.backTopAria}
          onClick={() => scrollToSection('top')}
        >
          <span className="scroll-nav-top-ring" aria-hidden="true" />
          <span className="scroll-nav-avatar">
            {photoVisible ? (
              <img
                ref={photoRef}
                src={`${import.meta.env.BASE_URL}yonas.jpg`}
                alt="Photo of Yonas Zerfu"
                width={52}
                height={52}
                onError={() => setPhotoVisible(false)}
              />
            ) : (
              <span className="scroll-nav-initials" aria-hidden="true">
                YZ
              </span>
            )}
          </span>
          <span className="scroll-nav-status" title={scrollNav.available} aria-hidden="true" />
          <span className="sr-only">{scrollNav.available}</span>
        </button>
      </div>
    </nav>
  )
}
