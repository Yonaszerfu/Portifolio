import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { CSSVarStyle, Language, TestimonialsContent } from '../types/portfolio'

export interface TestimonialEntry {
  quote: string
  name: string
  role: string
}

// Testimonials data — edit, reorder, or add testimonials here (each item has quote, name, and role)
const TESTIMONIALS_DATA: TestimonialEntry[] = [
  {
    quote:
      'During his time with us, Yonas solved many PC and printer problems, from slow computers and software errors to printers that would not connect. He worked carefully in a busy office, treated everyone with respect and taught our staff simple steps to avoid the same problems.',
    name: 'Yusuf Ahmed',
    role: 'Director of Customs Commission',
  },
  {
    quote:
      'Yonas designed our posters and handled the photos and posts for our event. Everything was ready before the deadline, and many people told us it looked professional.',
    name: 'Teshome Getachew',
    role: 'Singer',
  },
  {
    quote:
      'Yonas learns fast and finishes what he starts. His final project showed strong skills in both the back end and the design, and he took feedback well.',
    name: 'Mr. Kumkumo',
    role: 'Lecturer of Dire Dawa University',
  },
]

const SWIPE_THRESHOLD = 45

interface TestimonialsProps {
  testimonials: TestimonialsContent
  lang: Language
}

export default function Testimonials({ testimonials, lang }: TestimonialsProps) {
  const [slide, setSlide] = useState<number>(0)
  const [dragX, setDragX] = useState<number>(0)
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window))
  )
  const sectionRef = useRef<HTMLElement | null>(null)
  const dragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null)

  const items = TESTIMONIALS_DATA

  useEffect(() => {
    const el = sectionRef.current
    if (!el || visible) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)

    const onMotionChange = () => {
      if (motionQuery.matches) {
        setVisible(true)
        observer.disconnect()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [visible])

  const goSlide = (next: number) => {
    setSlide((next + items.length) % items.length)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goSlide(slide + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goSlide(slide - 1)
    }
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    dragStartRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId }
    setIsDragging(false)
    setDragX(0)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    if (!start || start.pointerId !== e.pointerId) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (!isDragging) {
      if (Math.abs(dx) < 8) return
      if (Math.abs(dy) > Math.abs(dx)) {
        dragStartRef.current = null
        return
      }
      setIsDragging(true)
      if (e.currentTarget.setPointerCapture) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // Ignore if capture is unavailable
        }
      }
    }
    setDragX(Math.max(-140, Math.min(140, dx)))
  }

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    if (!start || start.pointerId !== e.pointerId) return
    const dx = e.clientX - start.x
    const wasDragging = isDragging
    dragStartRef.current = null
    setIsDragging(false)
    setDragX(0)

    if (e.currentTarget.releasePointerCapture) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      } catch {
        // Ignore if capture already released
      }
    }

    if (wasDragging) {
      if (dx <= -SWIPE_THRESHOLD) {
        goSlide(slide + 1)
      } else if (dx >= SWIPE_THRESHOLD) {
        goSlide(slide - 1)
      }
    }
  }

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      data-reveal={visible ? 'visible' : 'pending'}
      aria-labelledby="testimonials-heading"
    >
      <div className="wrap testimonials-shell" onKeyDown={onKeyDown}>
        <div className="testimonials-head">
          <h2 id="testimonials-heading" className="section-heading">
            <SectionHeadingIcon icon="testimonials.png" alt="Testimonials icon" />
            <span>{testimonials.heading}</span>
          </h2>
          <div className="slider-controls">
            <button
              className="slider-btn"
              type="button"
              aria-label={testimonials.prevAria}
              onClick={() => goSlide(slide - 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="slider-btn"
              type="button"
              aria-label={testimonials.nextAria}
              onClick={() => goSlide(slide + 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="slider"
          role="region"
          aria-roledescription="carousel"
          aria-label={testimonials.carouselAria}
        >
          <div
            className="slider-stack"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onLostPointerCapture={finishDrag}
          >
            {items.map((item, idx) => {
              const tr = lang === 'am' ? testimonials.items[idx] : undefined
              const quoteText = tr?.quote || item.quote
              const nameText = tr?.name || item.name
              const roleText = tr?.role || item.role
              const pos = (idx - slide + items.length) % items.length
              const isFront = pos === 0
              const stackStyle: CSSVarStyle | undefined = isFront
                ? {
                    '--drag-x': `${dragX}px`,
                    '--drag-rot': `${(dragX * 0.025).toFixed(2)}deg`,
                  }
                : undefined

              return (
                <figure
                  key={item.name}
                  className={`quote-card${isFront && isDragging ? ' is-dragging' : ''}`}
                  data-stack-pos={pos}
                  style={stackStyle}
                  aria-hidden={!isFront}
                  tabIndex={isFront ? 0 : -1}
                  onClick={!isFront ? () => goSlide(idx) : undefined}
                >
                  <blockquote>“{quoteText}”</blockquote>
                  <figcaption>
                    <span className="quote-author">{nameText}</span>
                    <span className="quote-role">{roleText}</span>
                  </figcaption>
                </figure>
              )
            })}
          </div>

          <div className="slider-footer">
            <div className="slider-dots" role="group" aria-label={testimonials.tablistAria}>
              {items.map((item, idx) => (
                <button
                  key={item.name}
                  className={`slider-dot${idx === slide ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={idx === slide}
                  aria-label={`${testimonials.dotLabel} ${idx + 1}`}
                  onClick={() => goSlide(idx)}
                />
              ))}
            </div>
            <span className="slider-status" aria-live="polite">
              {slide + 1} / {items.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
