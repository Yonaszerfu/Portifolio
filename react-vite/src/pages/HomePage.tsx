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
import type { TranslationContent } from '../types/portfolio'

interface HomePageProps {
  t: TranslationContent
  heroAnimated?: boolean
  introDone?: boolean
}

export default function HomePage({ t, heroAnimated = false, introDone = true }: HomePageProps) {
  return (
    <main id="top" tabIndex={-1}>
      <Hero hero={t.hero} heroAnimated={heroAnimated} typingActive={introDone} />
      <About about={t.about} introDone={introDone} />
      <Education heading={t.education.heading} />
      <UniversityCard university={t.university} />
      <Skills skills={t.skills} />
      <ServicesGrid work={t.work} />
      <ProcessSection process={t.process} />
      <Projects projects={t.projects} />
      <Certifications certifications={t.certifications} />
      <Testimonials testimonials={t.testimonials} />
      <Contact contact={t.contact} />
    </main>
  )
}
