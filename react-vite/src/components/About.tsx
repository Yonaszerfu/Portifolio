import FadeIn from './FadeIn'
import InfoCards from './InfoCards'
import type { AboutContent, Language } from '../types/portfolio'

interface AboutProps {
  about: AboutContent
  lang?: Language
}

export default function About({ about, lang = 'en' }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading">
      <FadeIn className="wrap about">
        <h2 id="about-heading">{about.heading}</h2>
        <div className="about-body">
          <p>{about.p1}</p>
        </div>
        <InfoCards lang={lang} />
      </FadeIn>
    </section>
  )
}
