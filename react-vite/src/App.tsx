import { useCallback, useEffect, useRef, useState } from 'react'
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
import type { ThemeMode } from './types/portfolio'

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch {}
    return 'dark'
  })
  const [introPhase, setIntroPhase] = useState<'active' | 'leaving' | 'done'>(() =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-intro') === 'active'
      ? 'active'
      : 'done'
  )
  const [activeSection, setActiveSection] = useState<string>('top')
  const [headerActiveSection, setHeaderActiveSection] = useState<string>('top')
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [heroAnimated, setHeroAnimated] = useState<boolean>(false)
  const heroIntroStartedRef = useRef<boolean>(false)
  const heroIntroTimerRef = useRef<number>(0)

  const location = useLocation()
  const t = translations

  const finishHeroIntroNow = useCallback(() => {
    if (heroIntroTimerRef.current) {
      window.clearTimeout(heroIntroTimerRef.current)
      heroIntroTimerRef.current = 0
    }
    document.documentElement.setAttribute('data-hero-intro', 'done')
  }, [])

  useEffect(() => {
    if (introPhase !== 'done' || heroIntroStartedRef.current) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches || location.pathname !== '/') {
      heroIntroStartedRef.current = true
      finishHeroIntroNow()
      return
    }

    let cancelled = false
    let fontsReady = !(document.fonts && document.fonts.ready)
    let loadReady = document.readyState === 'complete'
    let fontFallback = 0
    let loadFallback = 0
    let rafId = 0

    const startHeroIntro = () => {
      if (cancelled || heroIntroStartedRef.current) return
      heroIntroStartedRef.current = true
      if (motionQuery.matches) {
        finishHeroIntroNow()
        return
      }
      if (document.documentElement.getAttribute('data-hero-intro') === 'done') return
      document.documentElement.setAttribute('data-hero-intro', 'play')
      setHeroAnimated(true)
      if (heroIntroTimerRef.current) window.clearTimeout(heroIntroTimerRef.current)
      heroIntroTimerRef.current = window.setTimeout(finishHeroIntroNow, 2600)
    }

    const tryLaunch = () => {
      if (cancelled || heroIntroStartedRef.current || !fontsReady || !loadReady) return
      if (loadFallback) {
        window.clearTimeout(loadFallback)
        loadFallback = 0
      }
      rafId = window.requestAnimationFrame(startHeroIntro)
    }

    const armLoadFallback = () => {
      if (!loadReady && fontsReady && !loadFallback) {
        loadFallback = window.setTimeout(() => {
          loadReady = true
          tryLaunch()
        }, 250)
      }
    }

    const onLoad = () => {
      loadReady = true
      tryLaunch()
    }

    if (!loadReady) {
      window.addEventListener('load', onLoad, { once: true })
      armLoadFallback()
    }

    if (!fontsReady && document.fonts && document.fonts.ready) {
      fontFallback = window.setTimeout(() => {
        fontsReady = true
        armLoadFallback()
        tryLaunch()
      }, 1200)
      document.fonts.ready.then(
        () => {
          if (fontFallback) window.clearTimeout(fontFallback)
          fontsReady = true
          armLoadFallback()
          tryLaunch()
        },
        () => {
          if (fontFallback) window.clearTimeout(fontFallback)
          fontsReady = true
          armLoadFallback()
          tryLaunch()
        }
      )
    }

    const onMotionChange = () => {
      if (motionQuery.matches) finishHeroIntroNow()
    }
    motionQuery.addEventListener('change', onMotionChange)

    tryLaunch()

    return () => {
      cancelled = true
      if (fontFallback) window.clearTimeout(fontFallback)
      if (loadFallback) window.clearTimeout(loadFallback)
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('load', onLoad)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [introPhase, location.pathname, finishHeroIntroNow])

  useEffect(() => {
    return () => {
      if (heroIntroTimerRef.current) {
        window.clearTimeout(heroIntroTimerRef.current)
      }
    }
  }, [])

  const handleActiveSectionChange = useCallback((id: string) => {
    setActiveSection(id)
    const headerAlias: Record<string, string> = {
      university: 'education',
      process: 'work',
    }
    let resolved = headerAlias[id] ?? id
    if (resolved === 'projects') {
      const triggerY = window.innerHeight * 0.38
      const certEl = document.getElementById('certifications')
      const testEl = document.getElementById('testimonials')
      if (
        certEl &&
        testEl &&
        certEl.getBoundingClientRect().top <= triggerY &&
        testEl.getBoundingClientRect().top > triggerY
      ) {
        resolved = 'certifications'
      }
    }
    if (
      resolved === 'top' ||
      resolved === 'about' ||
      resolved === 'education' ||
      resolved === 'stack' ||
      resolved === 'work' ||
      resolved === 'projects' ||
      resolved === 'certifications' ||
      resolved === 'testimonials' ||
      resolved === 'contact'
    ) {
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
    document.documentElement.setAttribute('lang', 'en')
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
  }, [t, location])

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

  useEffect(() => {
    if (introPhase !== 'done') return
    const titleEls = document.querySelectorAll<HTMLElement>(
      'section > .wrap > h2:not(#about-heading):not(#process-heading):not(#testimonials-heading), .section-heading:not(#about-heading):not(#process-heading):not(#testimonials-heading), #contact h2'
    )
    if (!titleEls.length) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      titleEls.forEach((el) => el.classList.add('is-title-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-title-visible', entry.isIntersecting)
        })
      },
      { threshold: 0 }
    )
    titleEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [introPhase, location.pathname])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light'
      try {
        localStorage.setItem('theme', next)
      } catch {}
      return next
    })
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
        onToggleTheme={toggleTheme}
      />

      <div className="page-transition" key={location.pathname}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <HomePage
                t={t}
                heroAnimated={heroAnimated}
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
