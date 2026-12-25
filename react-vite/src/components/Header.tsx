import { useEffect, useRef, useState } from 'react'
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
  const navBarRef = useRef<HTMLElement | null>(null)
  const logoRef = useRef<HTMLAnchorElement | null>(null)
  const actionsRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const moreRef = useRef<HTMLDivElement | null>(null)
  const moreToggleRef = useRef<HTMLButtonElement | null>(null)
  const restoreFocusRef = useRef<boolean>(false)
  const menuOpenRef = useRef<boolean>(menuOpen)
  menuOpenRef.current = menuOpen
  const prevOverflowRef = useRef<{ overflow: string; paddingRight: string }>({
    overflow: '',
    paddingRight: '',
  })
  const [linksReady, setLinksReady] = useState<boolean>(false)
  const [navCollapsed, setNavCollapsed] = useState<boolean>(false)
  const [moreOpen, setMoreOpen] = useState<boolean>(false)
  const location = useLocation()

  const primaryNavLinks: NavLinkItem[] = [
    { id: 'top', to: '/#top', label: nav.home },
    { id: 'about', to: '/#about', label: nav.about },
    { id: 'education', to: '/#education', label: nav.education },
    { id: 'stack', to: '/#stack', label: nav.skills },
    { id: 'work', to: '/#work', label: nav.services },
  ]
  const moreNavLinks: NavLinkItem[] = [
    { id: 'projects', to: '/#projects', label: nav.projects },
    { id: 'certifications', to: '/#certifications', label: nav.certifications },
    { id: 'testimonials', to: '/#testimonials', label: nav.testimonials },
    { id: 'contact', to: '/#contact', label: nav.contact },
  ]
  const isMoreActive = moreNavLinks.some((item) => item.id === activeSection)

  // Close mobile menu and More dropdown when route or hash changes
  useEffect(() => {
    restoreFocusRef.current = false
    setMoreOpen(false)
    onMenuOpenChange(false)
  }, [location.pathname, location.hash, onMenuOpenChange])

  // Close More dropdown on Escape, outside click, or automatically after 3 seconds
  useEffect(() => {
    if (!moreOpen) return
    const autoCloseTimer = window.setTimeout(() => {
      const activeEl = document.activeElement
      if (activeEl instanceof HTMLElement && moreRef.current?.contains(activeEl)) {
        activeEl.blur()
      }
      setMoreOpen(false)
    }, 3000)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false)
        try {
          moreToggleRef.current?.focus({ preventScroll: true })
        } catch {
          moreToggleRef.current?.focus()
        }
      }
    }
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (target && !moreRef.current?.contains(target)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onDocClick)
    return () => {
      window.clearTimeout(autoCloseTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onDocClick)
    }
  }, [moreOpen])

  // Switch to hamburger menu if desktop links cannot fit on one line
  useEffect(() => {
    let rafId = 0

    const syncNavLayout = () => {
      rafId = 0
      const header = headerRef.current
      const navEl = navBarRef.current
      const primaryNav = menuRef.current
      const logoEl = logoRef.current
      const actionsEl = actionsRef.current
      if (!header || !navEl || !primaryNav || !logoEl || !actionsEl) return

      if (window.innerWidth < 900) {
        header.classList.remove('nav-collapsed')
        setNavCollapsed(false)
        return
      }

      header.classList.remove('nav-collapsed')
      const firstLink = primaryNav.querySelector(':scope > a[data-section]')
      const lastEl = moreRef.current ?? primaryNav.querySelector(':scope > a[data-section]:last-of-type')
      let overflows =
        primaryNav.scrollWidth > primaryNav.clientWidth + 1 ||
        navEl.scrollWidth > navEl.clientWidth + 1

      if (!overflows && firstLink && lastEl) {
        const logoRect = logoEl.getBoundingClientRect()
        const actionsRect = actionsEl.getBoundingClientRect()
        const firstRect = firstLink.getBoundingClientRect()
        const lastRect = lastEl.getBoundingClientRect()
        if (
          firstRect.left < logoRect.right + 8 ||
          lastRect.right > actionsRect.left - 8 ||
          firstRect.height > 44
        ) {
          overflows = true
        }
      }

      header.classList.toggle('nav-collapsed', overflows)
      setNavCollapsed(overflows)
      if (overflows) {
        setMoreOpen(false)
      }
      if (!overflows && menuOpenRef.current) {
        restoreFocusRef.current = false
        onMenuOpenChange(false)
      }
    }

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncNavLayout)
    }

    syncNavLayout()
    window.addEventListener('resize', schedule, { passive: true })
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(schedule, () => {})
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', schedule)
    }
  }, [nav, onMenuOpenChange])

  // Close mobile menu if viewport widens to desktop nav (>= 900px) and links fit
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 900px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches && menuOpen && !headerRef.current?.classList.contains('nav-collapsed')) {
        restoreFocusRef.current = false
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
      if (location.pathname === '/') {
        const triggerY = window.innerHeight * 0.38
        const certEl = document.getElementById('certifications')
        const testEl = document.getElementById('testimonials')
        if (certEl && testEl && scrollTop >= 80) {
          const certTop = certEl.getBoundingClientRect().top
          const testTop = testEl.getBoundingClientRect().top
          if (certTop <= triggerY && testTop > triggerY) {
            onActiveSectionChange('certifications')
          } else if (certTop > triggerY && activeSection === 'certifications') {
            onActiveSectionChange('projects')
          }
        }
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
  }, [location.pathname, activeSection, onActiveSectionChange])

  // Lock body scroll (without layout shift) and manage focus, Escape, and outside click
  useEffect(() => {
    document.documentElement.classList.toggle('is-menu-open', menuOpen)
    if (!menuOpen) {
      setLinksReady(false)
      document.body.style.overflow = prevOverflowRef.current.overflow
      document.body.style.paddingRight = prevOverflowRef.current.paddingRight
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false
        try {
          toggleRef.current?.focus({ preventScroll: true })
        } catch {
          toggleRef.current?.focus()
        }
      }
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLinksReady(true)
    }

    prevOverflowRef.current = {
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    }
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      const computedPadRight = parseFloat(window.getComputedStyle(document.body).paddingRight) || 0
      document.body.style.paddingRight = `${computedPadRight + scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const menuEl = menuRef.current
      if (menuEl) {
        try {
          menuEl.focus({ preventScroll: true })
        } catch {
          menuEl.focus()
        }
      }
    }, 10)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        restoreFocusRef.current = true
        onMenuOpenChange(false)
      }
    }

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      if (
        menuRef.current?.contains(target) ||
        toggleRef.current?.contains(target) ||
        overlayRef.current?.contains(target)
      ) {
        return
      }
      restoreFocusRef.current = !target.closest('a.logo')
      onMenuOpenChange(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onDocumentClick)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = prevOverflowRef.current.overflow
      document.body.style.paddingRight = prevOverflowRef.current.paddingRight
      document.documentElement.classList.remove('is-menu-open')
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onDocumentClick)
    }
  }, [menuOpen, onMenuOpenChange])

  const closeMenu = (restoreFocus = false) => {
    restoreFocusRef.current = restoreFocus
    onMenuOpenChange(false)
  }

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

  const headerClasses = [
    menuOpen ? 'menu-open' : '',
    menuOpen && linksReady ? 'menu-links-ready' : '',
    navCollapsed ? 'nav-collapsed' : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <>
      <header
        id="site-header"
        ref={headerRef}
        className={headerClasses}
        data-menu={menuOpen ? 'open' : 'closed'}
        style={{ '--delay': '0s' } as CSSVarStyle}
      >
        <a className="skip-link" href="#top">
          {nav.skip}
        </a>
        <nav ref={navBarRef} className="wrap" aria-label={nav.aria}>
          <Link ref={logoRef} className="logo" to="/" onClick={() => closeMenu(false)}>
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
          <div id="primary-nav" ref={menuRef} className="links nav-menu" tabIndex={-1}>
            {primaryNavLinks.map((item) => {
              const isActive = activeSection === item.id
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  data-section={item.id}
                  className={isActive ? 'active' : undefined}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    setMoreOpen(false)
                    onActiveSectionChange(item.id)
                    document.body.style.overflow = prevOverflowRef.current.overflow
                    document.body.style.paddingRight = prevOverflowRef.current.paddingRight
                    closeMenu(false)
                    scrollToSectionOnHome(item.id)
                  }}
                >
                  {item.label}
                </Link>
              )
            })}
            <div ref={moreRef} id="nav-more" className={`nav-more${moreOpen ? ' is-open' : ''}`}>
              <button
                ref={moreToggleRef}
                id="nav-more-toggle"
                className={`nav-more-btn${isMoreActive ? ' active' : ''}`}
                type="button"
                aria-expanded={moreOpen}
                aria-controls="nav-more-menu"
                onClick={() => setMoreOpen((prev) => !prev)}
              >
                <span>{nav.more}</span>
                <svg
                  className="nav-more-chevron"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div id="nav-more-menu" className="nav-more-menu">
                {moreNavLinks.map((item, idx) => {
                  const isActive = activeSection === item.id
                  const isLast = idx === moreNavLinks.length - 1
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      data-section={item.id}
                      className={isActive ? 'active' : undefined}
                      aria-current={isActive ? 'true' : undefined}
                      onTransitionEnd={
                        isLast
                          ? (e) => {
                              if (e.target === e.currentTarget && e.propertyName === 'opacity' && menuOpen) {
                                setLinksReady(true)
                              }
                            }
                          : undefined
                      }
                      onClick={() => {
                        setMoreOpen(false)
                        onActiveSectionChange(item.id)
                        document.body.style.overflow = prevOverflowRef.current.overflow
                        document.body.style.paddingRight = prevOverflowRef.current.paddingRight
                        closeMenu(false)
                        scrollToSectionOnHome(item.id)
                      }}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </div>
            <div className="menu-email-row">
              <a
                className="menu-email"
                href="mailto:yonaszerfu5@gmail.com"
                onClick={() => closeMenu(false)}
              >
                <span className="menu-email-dot" aria-hidden="true" />
                <span>yonaszerfu5@gmail.com</span>
              </a>
            </div>
          </div>
          <div ref={actionsRef} className="nav-actions">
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
              onClick={() => {
                if (menuOpen) {
                  closeMenu(true)
                } else {
                  onMenuOpenChange(true)
                }
              }}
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
      <div
        id="menu-overlay"
        ref={overlayRef}
        className="menu-overlay"
        aria-hidden="true"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          if (menuOpen) closeMenu(true)
        }}
      />
    </>
  )
}
