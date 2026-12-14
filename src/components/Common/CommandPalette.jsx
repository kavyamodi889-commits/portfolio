import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { projects, profile } from '../../data/portfolioData'
import './CommandPalette.css'

export default function CommandPalette() {
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
        setQuery('')
        setActiveIndex(0)
      } else if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    const onOpenEvent = () => {
      setOpen(true)
      setQuery('')
      setActiveIndex(0)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('km:open-command-palette', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('km:open-command-palette', onOpenEvent)
    }
  }, [open])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [open])

  if (!open) return null

  const staticCommands = [
    { id: 'cmd-home', group: 'Navigation', label: 'Go to Hero & Overview', hint: '#hero', run: () => scrollToSection('#hero') },
    { id: 'cmd-skills', group: 'Navigation', label: 'Skills & Technology Matrix', hint: '#skills', run: () => scrollToSection('#skills') },
    { id: 'cmd-edu', group: 'Navigation', label: 'Experience, Education & Certificates', hint: '#education', run: () => scrollToSection('#education') },
    { id: 'cmd-proj', group: 'Navigation', label: 'Featured Projects & GitHub Repos', hint: '#projects', run: () => scrollToSection('#projects') },
    { id: 'cmd-contact', group: 'Navigation', label: 'Contact & Inquiry Form', hint: '#contact', run: () => scrollToSection('#contact') },
    { id: 'cmd-resume', group: 'Actions', label: 'Open AI Résumé Studio', hint: '/resume', run: () => navigate('/resume') },
    {
      id: 'cmd-pdf',
      group: 'Actions',
      label: 'Download Verified A4 PDF Résumé',
      hint: 'PDF',
      run: () => {
        const a = document.createElement('a')
        a.href = '/Kavya-Modi-Resume.pdf'
        a.download = profile.resumeFilename || 'Kavya-Modi-Resume.pdf'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      },
    },
    { id: 'cmd-ai', group: 'Actions', label: 'Open KAVYA AI Assistant', hint: 'Alt+C', run: () => window.dispatchEvent(new CustomEvent('km:open-concierge')) },
    { id: 'cmd-intro', group: 'Actions', label: 'Replay Branded Luxury Intro', hint: 'Film', run: () => window.dispatchEvent(new CustomEvent('km:replay-intro')) },
  ]

  const projectCommands = projects.map((p) => ({
    id: `proj-${p.id}`,
    group: 'Projects',
    label: p.title,
    hint: p.live ? 'Live' : p.github ? 'GitHub' : p.category,
    run: () => {
      if (p.live) window.open(p.live, '_blank', 'noopener,noreferrer')
      else if (p.github) window.open(p.github, '_blank', 'noopener,noreferrer')
      else scrollToSection('#projects')
    },
  }))

  function scrollToSection(hash) {
    if (location.pathname !== '/') {
      navigate(`/${hash}`)
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const allItems = [...staticCommands, ...projectCommands]
  const q = query.trim().toLowerCase()
  const filtered = q
    ? allItems.filter((item) => `${item.label} ${item.group} ${item.hint}`.toLowerCase().includes(q))
    : allItems.slice(0, 12)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      filtered[activeIndex].run()
      setOpen(false)
    }
  }

  return (
    <div className="cmdk-backdrop" role="dialog" aria-modal="true" aria-label="Command Palette" onClick={() => setOpen(false)}>
      <div className="cmdk-modal" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="cmdk-search">
          <span className="cmdk-search-icon" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Search sections, 17 projects, Résumé Studio, or KAVYA AI..."
            aria-label="Command palette search"
          />
          <kbd className="cmdk-esc font-mono">ESC</kbd>
        </div>

        <div className="cmdk-list">
          {filtered.length === 0 ? (
            <div className="cmdk-empty">No matching commands or projects found.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmdk-item ${idx === activeIndex ? 'cmdk-item--active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.run()
                  setOpen(false)
                }}
              >
                <div className="cmdk-item-left">
                  <span className="cmdk-item-group font-mono">{item.group}</span>
                  <span className="cmdk-item-label">{item.label}</span>
                </div>
                <span className="cmdk-item-hint font-mono">{item.hint}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmdk-footer font-mono">
          <span>↑↓ Navigate</span>
          <span>↵ Execute</span>
          <span>Ctrl+K Toggle</span>
        </div>
      </div>
    </div>
  )
}
