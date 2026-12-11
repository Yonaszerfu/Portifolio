import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import translations from './data/translations'
import Header from './components/Header'
import Footer from './components/Footer'
import NotFound from './components/NotFound'
import ScrollNav from './components/ScrollNav'
import Dots from './components/Dots'
import IntroLoader from './components/IntroLoader'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import type { Language, ThemeMode } from './types/portfolio'

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch {}
    return 'dark'
  })
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('lang')
      if (saved === 'en' || saved === 'am') return saved
    } catch {}
    return 'en'
  })
  const [introPhase, setIntroPhase] = useState<'active' | 'leaving' | 'done'>(() =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-intro') === 'active'
      ? 'active'
      : 'done'
  )
  const [activeSection, setActiveSection] = useState<string>('top')
  const [headerActiveSection, setHeaderActiveSection] = useState<string>('top')
  const [menuOpen, setMenuOpen] = useState<boolean>(false)

  const location = useLocation()
  const t = translations[lang]

  const handleActiveSectionChange = useCallback((id: string) => {
    setActiveSection(id)
    const headerAlias: Record<string, string> = {
      university: 'education',
      process: 'work',
      testimonials: 'projects',
    }
    const resolved = headerAlias[id] ?? id
    if (resolved === 'top' || resolved === 'about' || resolved === 'education' || resolved === 'stack' || resolved === 'work' || resolved === 'projects' || resolved === 'contact') {
      setHeaderActiveSection(resolved)
    }
  }, [])

  const handleIntroLeave = () => {
    document.documentElement.setAttribute('data-intro', 'leaving')
    setIntroPhase('leaving')
  }

  const handleIntroDone = () => {
    document.documentElement.removeAttribute('data-intro')
    setIntroPhase('done')
    const main = document.querySelector('main')
    if (main instanceof HTMLElement) {
      if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1')
      main.focus({ preventScroll: true })
    }
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    const { pathname } = location
    if (pathname === '/') {
      document.title = t.meta.title
    } else if (pathname === '/projects') {
      document.title = `${t.projects.heading} – ${t.nav.logo}`
    } else if (pathname.startsWith('/projects/')) {
      const id = pathname.slice('/projects/'.length)
      const match = t.projects.items.find((item) => item.id === id)
      document.title = match ? `${match.title} – ${t.nav.logo}` : t.notFound.title
    } else {
      document.title = t.notFound.title
    }
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', t.meta.description)
  }, [lang, t, location])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (location.hash === '#top') {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      return
    }
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light'
      try {
        localStorage.setItem('theme', next)
      } catch {}
      return next
    })
  }

  const toggleLang = () => {
    const next: Language = lang === 'en' ? 'am' : 'en'
    try {
      localStorage.setItem('lang', next)
    } catch {}
    setLang(next)
  }

  return (
    <MotionConfig reducedMotion="user">
      {introPhase !== 'done' && (
        <IntroLoader intro={t.intro} onLeave={handleIntroLeave} onDone={handleIntroDone} />
      )}
      <Dots theme={theme} active={introPhase === 'done'} />
      <Header
        nav={t.nav}
        theme={theme}
        activeSection={location.pathname.startsWith('/projects') ? 'projects' : headerActiveSection}
        onActiveSectionChange={handleActiveSectionChange}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onToggleLang={toggleLang}
        onToggleTheme={toggleTheme}
      />

      <div className="page-transition" key={location.pathname}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <HomePage
                t={t}
                lang={lang}
                heroVisible={introPhase !== 'active'}
                introDone={introPhase === 'done'}
              />
            }
          />
          <Route path="/projects" element={<ProjectsPage projects={t.projects} />} />
          <Route
            path="/projects/:id"
            element={
              <ProjectDetailPage
                projects={t.projects}
                notFound={t.notFound}
                ctaContact={t.hero.ctaContact}
              />
            }
          />
          <Route path="*" element={<NotFound notFound={t.notFound} />} />
        </Routes>
      </div>

      <Footer footer={t.footer} />
      {location.pathname === '/' && (
        <ScrollNav
          scrollNav={t.scrollNav}
          activeSection={activeSection}
          onActiveSectionChange={handleActiveSectionChange}
          menuOpen={menuOpen}
        />
      )}
    </MotionConfig>
  )
}
