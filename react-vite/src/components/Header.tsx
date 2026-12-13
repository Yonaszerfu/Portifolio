import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { CSSVarStyle, NavContent, ThemeMode } from '../types/portfolio'

interface NavLinkItem {
  id: string
  to: string
  label: string
}

interface HeaderProps {
  nav: NavContent
  theme: ThemeMode
  activeSection: string
  onActiveSectionChange: (id: string) => void
  menuOpen: boolean
  onMenuOpenChange: (open: boolean) => void
  onToggleLang: () => void
  onToggleTheme: () => void
}

export default function Header({
  nav,
  theme,
  activeSection,
  onActiveSectionChange,
  menuOpen,
  onMenuOpenChange,
  onToggleLang,
  onToggleTheme,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const wasOpenRef = useRef<boolean>(false)
  const location = useLocation()

  const navLinks: NavLinkItem[] = [
    { id: 'top', to: '/#top', label: nav.home },
    { id: 'about', to: '/#about', label: nav.about },
    { id: 'education', to: '/#education', label: nav.education },
    { id: 'stack', to: '/#stack', label: nav.skills },
    { id: 'work', to: '/#work', label: nav.services },
    { id: 'projects', to: '/#projects', label: nav.projects },
    { id: 'contact', to: '/#contact', label: nav.contact },
  ]

  // Close mobile menu when route or hash changes
  useEffect(() => {
    onMenuOpenChange(false)
  }, [location.pathname, location.hash, onMenuOpenChange])

  // Close mobile menu if viewport widens to desktop nav (>= 900px)
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 900px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches && menuOpen) {
        onMenuOpenChange(false)
      }
    }
    desktopQuery.addEventListener('change', onChange)
    return () => desktopQuery.removeEventListener('change', onChange)
  }, [menuOpen, onMenuOpenChange])

  // Track scroll state for transparent top header + 3px progress bar
  useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = 0
      const header = headerRef.current
      if (!header) return
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0
      const scrolled = scrollTop > 80
      header.classList.toggle('header--scrolled', scrolled)
      document.documentElement.classList.toggle('is-header-scrolled', scrolled)
      const bar = progressRef.current
      if (bar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0
        bar.style.transform = `scaleX(${progress.toFixed(4)})`
      }
    }
    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [location.pathname])

  // Lock body scroll and manage Escape / outside click
  useEffect(() => {
    document.documentElement.classList.toggle('is-menu-open', menuOpen)
    if (!menuOpen) {
      document.body.style.overflow = ''
      if (wasOpenRef.current) {
        toggleRef.current?.focus()
        wasOpenRef.current = false
      }
      return
    }

    wasOpenRef.current = true
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a')
      firstLink?.focus()
    }, 10)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onMenuOpenChange(false)
      }
    }

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        onMenuOpenChange(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown, { passive: true })

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = ''
      document.documentElement.classList.remove('is-menu-open')
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [menuOpen, onMenuOpenChange])

  const closeMenu = () => onMenuOpenChange(false)

  const scrollToSectionOnHome = (id: string) => {
    if (location.pathname !== '/') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior })
    }
  }

  return (
    <header
      id="site-header"
      ref={headerRef}
      data-menu={menuOpen ? 'open' : 'closed'}
      style={{ '--delay': '0s' } as CSSVarStyle}
    >
      <a className="skip-link" href="#top">
        {nav.skip}
      </a>
      <nav className="wrap" aria-label={nav.aria}>
        <Link className="logo" to="/" onClick={closeMenu}>
          <img
            className="logo-icon"
            src={`${import.meta.env.BASE_URL}logo-icon.png`}
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
          />
          <span>{nav.logo}</span>
        </Link>
        <div id="primary-nav" ref={menuRef} className="links nav-menu">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id
            return (
              <Link
                key={item.id}
                to={item.to}
                className={isActive ? 'active' : undefined}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  onActiveSectionChange(item.id)
                  scrollToSectionOnHome(item.id)
                  closeMenu()
                }}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
        <div className="nav-actions">
          <button id="lang" type="button" aria-label={nav.langAria} onClick={onToggleLang}>
            {nav.langLabel}
          </button>
          <button
            id="theme"
            type="button"
            aria-label={nav.themeAria}
            aria-pressed={theme === 'dark'}
            onClick={onToggleTheme}
          >
            ◐
          </button>
          <button
            id="menu-toggle"
            ref={toggleRef}
            className="menu-btn"
            type="button"
            aria-label={menuOpen ? nav.menuCloseAria : nav.menuOpenAria}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => onMenuOpenChange(!menuOpen)}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>
      <div ref={progressRef} id="header-progress" className="header-progress" aria-hidden="true" />
    </header>
  )
}
