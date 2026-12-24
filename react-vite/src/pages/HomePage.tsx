import Hero from '../components/Hero'
import About from '../components/About'
import Education from '../components/Education'
import UniversityCard from '../components/UniversityCard'
import ProcessSection from '../components/ProcessSection'
import Skills from '../components/Skills'
import ServicesGrid from '../components/ServicesGrid'
import Projects from '../components/Projects'
import Certifications from '../components/Certifications'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import type { Language, TranslationContent } from '../types/portfolio'

interface HomePageProps {
  t: TranslationContent
  lang: Language
  heroAnimated?: boolean
  introDone?: boolean
}

export default function HomePage({ t, lang, heroAnimated = false, introDone = true }: HomePageProps) {
  return (
    <main id="top" tabIndex={-1}>
      <Hero hero={t.hero} heroAnimated={heroAnimated} typingActive={introDone} />
      <About about={t.about} lang={lang} />
      <Education heading={t.education.heading} lang={lang} />
      <UniversityCard university={t.university} courses={t.courses} lang={lang} />
      <Skills skills={t.skills} />
      <ServicesGrid work={t.work} lang={lang} />
      <ProcessSection process={t.process} lang={lang} />
      <Projects projects={t.projects} />
      <Certifications certifications={t.certifications} lang={lang} />
      <Testimonials testimonials={t.testimonials} lang={lang} />
      <Contact contact={t.contact} lang={lang} />
    </main>
  )
}
