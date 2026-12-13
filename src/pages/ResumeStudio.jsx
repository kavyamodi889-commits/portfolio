import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  profile, skills, projects, education, experience,
  certifications, achievements, languages, contactLinks, resumeSections
} from '../data/portfolioData'
import ResumeATS from '../components/Resume/ResumeATS'
import ResumeModern from '../components/Resume/ResumeModern'
import ResumeMinimal from '../components/Resume/ResumeMinimal'
import './ResumeStudio.css'

const TEMPLATES = [
  {
    id: 'modern',
    label: 'Modern Developer',
    badge: 'RECOMMENDED',
    description: 'Two-column editorial A4 layout with slate-blue & gold accents and refined typography.',
    component: ResumeModern,
  },
  {
    id: 'ats',
    label: 'ATS Professional',
    badge: 'RECRUITER SAFE',
    description: 'Clean single-column format optimized for applicant tracking systems.',
    component: ResumeATS,
  },
  {
    id: 'minimal',
    label: 'Minimal Editorial',
    badge: 'CLASSIC',
    description: 'Ultra-clean typographic layout with generous whitespace and hierarchy.',
    component: ResumeMinimal,
  },
]

const TOGGLEABLE_SECTIONS = [
  { key: 'summary',        label: 'Professional Summary' },
  { key: 'skills',         label: 'Skills' },
  { key: 'projects',       label: 'Projects' },
  { key: 'education',      label: 'Education' },
  { key: 'experience',     label: 'Experience' },
  { key: 'certifications', label: 'Certifications' },
  { key: 'achievements',   label: 'Achievements' },
  { key: 'languages',      label: 'Languages' },
]

const ZOOM_LEVELS = [
  { value: 0.8, label: '80%' },
  { value: 0.9, label: '90%' },
  { value: 1,   label: '100%' },
]

function hasSectionData(key) {
  switch (key) {
    case 'summary':        return !!profile.summary
    case 'skills':         return skills.some((g) => g.items.length > 0)
    case 'projects':       return projects.length > 0
    case 'education':      return education.length > 0
    case 'experience':     return experience.length > 0
    case 'certifications': return certifications.length > 0
    case 'achievements':   return achievements.length > 0
    case 'languages':      return languages.length > 0
    default:               return false
  }
}

export default function ResumeStudio() {
  const [activeTemplate, setActiveTemplate] = useState('modern')
  const [sectionVisibility, setSectionVisibility] = useState({ ...resumeSections })
  const [zoom, setZoom] = useState(1)
  const [printing, setPrinting] = useState(false)
  const previewRef = useRef(null)

  const activeTemplateObj = TEMPLATES.find((t) => t.id === activeTemplate) ?? TEMPLATES[0]
  const ActiveComponent = activeTemplateObj.component

  const toggleSection = (key) => {
    setSectionVisibility((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const resetSections = () => {
    setSectionVisibility({ ...resumeSections })
  }

  const enabledCount = TOGGLEABLE_SECTIONS.filter(
    (s) => !!sectionVisibility[s.key] && hasSectionData(s.key)
  ).length

  const handlePrint = () => {
    setPrinting(true)
    setTimeout(() => {
      window.print()
      setPrinting(false)
    }, 200)
  }

  const resumeData = {
    profile,
    skills,
    projects,
    education,
    experience,
    certifications,
    achievements,
    languages,
    contactLinks,
    sectionVisibility,
  }

  return (
    <div className="resume-studio-page">
      {/* ─── Sidebar Controls ──────────────────────────────── */}
      <aside className="resume-studio__sidebar" aria-label="Resume Studio controls">
        <div className="studio-sidebar__inner">
          <div className="studio-top-nav">
            <Link to="/" className="studio-back-link" aria-label="Back to portfolio">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Portfolio</span>
            </Link>
            <span className="studio-version-pill font-mono">v2.5</span>
          </div>

          <div className="studio-sidebar__hero">
            <h1 className="studio-sidebar__heading">Résumé Studio</h1>
            <p className="studio-sidebar__sub">
              Live A4 preview synced with <code>portfolioData.js</code> &amp; verified GitHub repos.
            </p>
          </div>

          {/* Template selector */}
          <div className="studio-sidebar__section">
            <div className="studio-section-head">
              <h2 className="studio-panel-label">Template Style</h2>
              <span className="studio-panel-count font-mono">{TEMPLATES.length} modes</span>
            </div>
            <div className="studio-templates" role="radiogroup" aria-label="Select resume template">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  className={`studio-template-btn ${activeTemplate === t.id ? 'active' : ''}`}
                  onClick={() => setActiveTemplate(t.id)}
                  role="radio"
                  aria-checked={activeTemplate === t.id}
                  type="button"
                  id={`template-btn-${t.id}`}
                >
                  <div className="studio-template-btn__top">
                    <span className="studio-template-btn__name">{t.label}</span>
                    <span className="studio-template-btn__badge font-mono">{t.badge}</span>
                  </div>
                  <div className="studio-template-btn__desc">{t.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Section toggles */}
          <div className="studio-sidebar__section">
            <div className="studio-section-head">
              <h2 className="studio-panel-label">Visible Sections</h2>
              <button type="button" className="studio-reset-btn font-mono" onClick={resetSections}>
                Reset ({enabledCount}/{TOGGLEABLE_SECTIONS.length})
              </button>
            </div>
            <div className="studio-toggles">
              {TOGGLEABLE_SECTIONS.map((sec) => {
                const hasData = hasSectionData(sec.key)
                return (
                  <label
                    key={sec.key}
                    className={`studio-toggle ${!hasData ? 'studio-toggle--no-data' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={!!sectionVisibility[sec.key] && hasData}
                      onChange={() => hasData && toggleSection(sec.key)}
                      disabled={!hasData}
                      id={`toggle-${sec.key}`}
                      aria-label={`Toggle ${sec.label} section`}
                    />
                    <span className="studio-toggle__track" aria-hidden="true">
                      <span className="studio-toggle__thumb" />
                    </span>
                    <span className="studio-toggle__label">
                      {sec.label}
                    </span>
                  </label>
                )
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="studio-sidebar__section studio-actions">
            <a
              href="/Kavya-Modi-Resume.pdf"
              download={profile.resumeFilename ?? 'Kavya-Modi-Resume.pdf'}
              className="btn btn-primary studio-btn-full"
              id="resume-download-btn"
              aria-label={`Download résumé as PDF — filename: ${profile.resumeFilename}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Verified PDF</span>
            </a>

            <button
              className="btn studio-btn-print studio-btn-full"
              onClick={handlePrint}
              disabled={printing}
              type="button"
              id="resume-print-btn"
              aria-label="Print résumé or Save as Custom PDF"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>{printing ? 'Opening Print…' : 'Print / Save Custom PDF'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ─── Resume Preview Stage ───────────────────────────── */}
      <main className="resume-studio__preview" aria-label="Resume preview" ref={previewRef}>
        <div className="studio-preview-bar">
          <div className="studio-preview-bar__info">
            <span className="studio-preview-dot" aria-hidden="true" />
            <span className="studio-preview-bar__title">{activeTemplateObj.label}</span>
            <span className="studio-preview-bar__meta font-mono">A4 · 210 × 297 mm</span>
          </div>

          <div className="studio-zoom-controls" role="group" aria-label="Preview zoom level">
            {ZOOM_LEVELS.map((z) => (
              <button
                key={z.value}
                type="button"
                className={`studio-zoom-btn font-mono ${zoom === z.value ? 'active' : ''}`}
                onClick={() => setZoom(z.value)}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-paper-stage">
          <div
            id="resume-print-area"
            className="studio-print-area"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
          >
            <ActiveComponent data={resumeData} />
          </div>
        </div>
      </main>
    </div>
  )
}
