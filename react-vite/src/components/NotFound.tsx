import { Link } from 'react-router-dom'
import type { NotFoundContent } from '../types/portfolio'

interface NotFoundProps {
  notFound: NotFoundContent
}

export default function NotFound({ notFound }: NotFoundProps) {
  return (
    <main className="not-found">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <article className="nf-card">
          <div className="hero-aura" aria-hidden="true" />
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {notFound.eyebrow}
          </span>
          <div className="nf-code" aria-hidden="true">404</div>
          <h1>{notFound.heading}</h1>
          <p>{notFound.text}</p>
          <div className="btns">
            <Link className="btn primary" to="/">
              {notFound.home} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="btn" to="/#contact">{notFound.contact}</Link>
          </div>
        </article>
      </div>
    </main>
  )
}
