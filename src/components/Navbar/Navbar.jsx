import { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { href: '#hero',      label: 'Home' },
  { href: '#about',     label: 'About' },
  { href: '#skills',    label: 'Skills' },
  { href: '#education', label: 'Experience' },
  { href: '#projects',  label: 'Projects' },
  { href: '#contact',   label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const isResumePage = location.pathname === '/resume' || location.pathname === '/resume-studio'

  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const drawerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (menuOpen && drawerRef.current && !drawerRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (isResumePage) return null

  return (
    <nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
      ref={drawerRef}
    >
      <div className="navbar__inner">
        <a
          href="/"
          className="navbar__logo"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              window.dispatchEvent(new CustomEvent('km:replay-intro'))
            }
          }}
        >
          <div className="navbar__logo-mark" aria-hidden="true">KM</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Kavya Modi</span>
            <span className="navbar__logo-role">Kavya OS · Developer</span>
          </div>
        </a>

        <ul className="navbar__links" role="list">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`navbar__link ${activeId === href.slice(1) ? 'navbar__link--active' : ''}`}
                onClick={(e) => handleNav(e, href)}
                aria-current={activeId === href.slice(1) ? 'page' : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a href="/Kavya-Modi-Resume.pdf" download="Kavya-Modi-Resume.pdf" className="navbar__cv-pill">
            <span>CV</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
          <a href="/resume" className="navbar__cta">
            Resume Studio ✦
          </a>
          <button
            className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((p) => !p)}
            type="button"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div
        id="mobile-drawer"
        className={`navbar__mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__mobile-links" role="list">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`navbar__mobile-link ${activeId === href.slice(1) ? 'navbar__mobile-link--active' : ''}`}
                onClick={(e) => handleNav(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="navbar__mobile-actions">
          <a href="/resume" className="navbar__quick-pill navbar__quick-pill--primary">
            Resume Studio ✦
          </a>
          <a href="/Kavya-Modi-Resume.pdf" download="Kavya-Modi-Resume.pdf" className="navbar__quick-pill">
            Download PDF CV
          </a>
          <a href="mailto:kavyamodi746@gmail.com" className="navbar__quick-pill">
            Email Me
          </a>
        </div>
      </div>
    </nav>
  )
}
