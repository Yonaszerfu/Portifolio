import FadeIn from './FadeIn'
import InfoCards from './InfoCards'
import SectionHeadingIcon from './SectionHeadingIcon'
import type { AboutContent, Language } from '../types/portfolio'

interface AboutProps {
  about: AboutContent
  lang?: Language
}

export default function About({ about, lang = 'en' }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading">
      <FadeIn className="wrap about">
        <h2 id="about-heading" className="section-heading">
          <SectionHeadingIcon icon="about.png" alt="About me icon" />
          <span>{about.heading}</span>
        </h2>
        <div className="about-body">
          <p>{about.p1}</p>
        </div>
        <InfoCards lang={lang} />
      </FadeIn>
    </section>
  )
}
