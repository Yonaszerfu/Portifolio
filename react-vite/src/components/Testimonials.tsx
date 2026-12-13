import { useState, type KeyboardEvent } from 'react'
import FadeIn from './FadeIn'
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

interface TestimonialsProps {
  testimonials: TestimonialsContent
  lang: Language
}

export default function Testimonials({ testimonials, lang }: TestimonialsProps) {
  const [slide, setSlide] = useState<number>(0)
  const items = TESTIMONIALS_DATA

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

  const trackStyle: CSSVarStyle = { '--slide': slide }

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <FadeIn className="wrap">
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
              ‹
            </button>
            <button
              className="slider-btn"
              type="button"
              aria-label={testimonials.nextAria}
              onClick={() => goSlide(slide + 1)}
            >
              ›
            </button>
          </div>
        </div>
        <div
          className="slider"
          role="region"
          aria-roledescription="carousel"
          aria-label={testimonials.carouselAria}
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <div className="slider-viewport">
            <div className="slider-track" style={trackStyle}>
              {items.map((item, idx) => {
                const tr = lang === 'am' ? testimonials.items[idx] : undefined
                const quoteText = tr?.quote || item.quote
                const roleText = tr?.role || item.role

                return (
                  <figure
                    className="quote-card"
                    key={item.name}
                    aria-hidden={idx !== slide}
                    tabIndex={idx === slide ? 0 : -1}
                  >
                    <blockquote>“{quoteText}”</blockquote>
                    <figcaption>
                      <span className="quote-author">{item.name}</span>
                      <span className="quote-role">{roleText}</span>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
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
      </FadeIn>
    </section>
  )
}
