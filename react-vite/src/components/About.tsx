import FadeIn from './FadeIn'
import InfoCards from './InfoCards'
import type { AboutContent } from '../types/portfolio'

interface AboutProps {
  about: AboutContent
}

export default function About({ about }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading">
      <FadeIn className="wrap about">
        <h2 id="about-heading" className="section-heading">
          <span>{about.heading}</span>
        </h2>
        <div className="about-body">
          <p>{about.p1}</p>
        </div>
        <InfoCards />
      </FadeIn>
    </section>
  )
}
