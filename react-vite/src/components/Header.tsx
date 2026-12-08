import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { NavContent, ThemeMode } from '../types/portfolio'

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
  const menuRef = useRef<HTMLDivElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const wasOpenRef = useRef<boolean>(false)
  const location = useLocation()

  const navLinks: NavLinkItem[] = [
    { id: 'top', to: '/#top', label: nav.home },
    { id: 'about', to: '/#about', label: nav.about },
    { id: 'education', to: '/#education', label: nav.education },
    { id: 'stack', to: '/#stack', label: nav.skills },
    { id: 'projects', to: '/#projects', label: nav.projects },
    { id: 'contact', to: '/#contact', label: nav.contact },
  ]

  // Close mobile menu when route or hash changes
  useEffect(() => {
    onMenuOpenChange(false)
  }, [location.pathname, location.hash, onMenuOpenChange])

  // Lock body scroll and manage Escape / outside click
  useEffect(() => {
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
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [menuOpen, onMenuOpenChange])

  const closeMenu = () => onMenuOpenChange(false)

  return (
    <header id="site-header" ref={headerRef} data-menu={menuOpen ? 'open' : 'closed'}>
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
        <div className="nav-right">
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
        </div>
      </nav>
    </header>
  )
}
