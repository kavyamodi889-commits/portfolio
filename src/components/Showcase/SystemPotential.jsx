import { useState, useEffect, useRef } from 'react'
import { profile, experience, education } from '../../data/portfolioData'
import './SystemPotential.css'

const CAPABILITY_PILLARS = [
  {
    id: 'frontend',
    icon: '⚛️',
    tag: 'FRONTEND SYSTEMS',
    title: 'Web Applications',
    desc: 'Responsive, high-speed React 19 & Vite interfaces engineered for zero layout shift and sub-second loads.',
    meta: 'React · JavaScript · CSS3',
  },
  {
    id: 'backend',
    icon: '⚙️',
    tag: 'APIS & SERVICES',
    title: 'Backend Engineering',
    desc: 'Scalable server-side architectures in Python FastAPI, Node.js Express, and Core PHP with strict validation.',
    meta: 'Python · Node.js · PHP',
  },
  {
    id: 'database',
    icon: '🗄️',
    tag: 'DATA INTEGRITY',
    title: 'Relational & ACID DBs',
    desc: 'Normalized schemas, transactional locking, and high-throughput document stores built for reliability.',
    meta: 'MySQL · SQL Server · MongoDB',
  },
  {
    id: 'operations',
    icon: '⚡',
    tag: 'LEADERSHIP & OPS',
    title: 'Offshore Execution',
    desc: 'Coordinating cross-functional workflows and international US/UK client SLAs at Pattern LLC.',
    meta: 'Pattern LLC · SLA Delivery',
  },
]

const TERMINAL_LINES = [
  { prefix: '$', text: ' kavya --status --verify', color: '#c4b5fd' },
  { prefix: '→', text: ' Role: Operating Executive @ Pattern LLC', color: '#e2e8f0' },
  { prefix: '✓', text: ' Merit: Semcom BCA Rank 1 (9.55 CGPA)', color: '#34d399' },
  { prefix: '→', text: ' Stack: React 19 · Python · PHP · MySQL', color: '#93c5fd' },
  { prefix: '✓', text: ' State: Open to Engineering Collaborations', color: '#34d399' },
]

function MiniTerminal() {
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [lines, setLines] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    const cur = TERMINAL_LINES[lineIdx]
    if (!cur) return
    if (charIdx < cur.text.length) {
      timerRef.current = setTimeout(() => setCharIdx((c) => c + 1), 34)
    } else {
      timerRef.current = setTimeout(() => {
        setLines((prev) => [...prev.slice(-4), cur])
        const next = (lineIdx + 1) % TERMINAL_LINES.length
        setLineIdx(next)
        setCharIdx(0)
        if (next === 0) setLines([])
      }, 650)
    }
    return () => clearTimeout(timerRef.current)
  }, [lineIdx, charIdx])

  const cur = TERMINAL_LINES[lineIdx]

  return (
    <pre className="bento-terminal__code">
      {lines.map((l, i) => (
        <div key={i} className="bento-term-line">
          <span className="bento-term-prefix">{l.prefix}</span>
          <span style={{ color: l.color }}>{l.text}</span>
        </div>
      ))}
      {cur && (
        <div className="bento-term-line">
          <span className="bento-term-prefix">{cur.prefix}</span>
          <span style={{ color: cur.color }}>{cur.text.slice(0, charIdx)}</span>
          <span className="bento-term-cursor" aria-hidden="true" />
        </div>
      )}
    </pre>
  )
}

export default function SystemPotential() {
  const [activePillar, setActivePillar] = useState('frontend')
  const [istTime, setIstTime] = useState(() =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      )
    }, 30000)
    return () => clearInterval(timer)
  }, [])

  const currentRole = experience[0]
  const bcaEdu = education[0]

  return (
    <section className="section section--ivory about-section" id="about" aria-labelledby="about-heading">
      <div className="container">
        {/* ── PART 1: EDITORIAL ABOUT SPLIT (Ref 4 Inspired) ── */}
        <div className="about-split gsap-reveal">
          {/* Left Visual Card */}
          <div className="about-visual">
            <div className="about-visual__backdrop" aria-hidden="true" />
            <div className="about-visual__card">
              <div className="about-visual__badge font-mono">
                <span className="about-visual__dot" aria-hidden="true" />
                <span>KAVYA OS · ARCHITECTURE</span>
              </div>
              <p className="about-visual__headline">
                Bridging clean frontend craft with reliable backend systems.
              </p>
              <p className="about-visual__copy">
                From client-facing React experiences to normalized MySQL schemas and international US/UK operations at Pattern LLC.
              </p>

              <div className="about-visual__facts">
                <div className="about-fact-pill">
                  <span className="about-fact-pill__lbl">DEGREE</span>
                  <strong>{bcaEdu?.institution}</strong>
                </div>
                <div className="about-fact-pill">
                  <span className="about-fact-pill__lbl">LOCAL TIME</span>
                  <strong>{istTime} IST</strong>
                </div>
              </div>
            </div>

            <div className="about-visual__floating">
              <span className="about-floating__icon" aria-hidden="true">⚡</span>
              <div>
                <strong>{currentRole?.role}</strong>
                <span>{currentRole?.company} · {currentRole?.startDate}–{currentRole?.endDate}</span>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="about-content">
            <span className="section-label">About Me</span>
            <h2 className="about-title" id="about-heading">
              I&apos;m {profile.name} — <span>{profile.headline}</span>
            </h2>
            <p className="about-desc">
              {profile.summary}
            </p>
            <p className="about-desc">
              Whether shipping production client platforms, architecting enterprise desktop &amp; relational vault systems, or coordinating offshore delivery pipelines, I focus on clarity, measurable speed, and maintainable code.
            </p>

            <div className="about-metrics-row">
              <div className="about-metric">
                <strong>9.55</strong>
                <span>BCA CGPA (Rank 1)</span>
              </div>
              <div className="about-metric">
                <strong>8+</strong>
                <span>Verified Systems</span>
              </div>
              <div className="about-metric">
                <strong>3</strong>
                <span>Languages Spoken</span>
              </div>
            </div>

            <div className="about-cta-row">
              <a href="#contact" className="btn btn-primary">
                <span>Let&apos;s Work Together</span>
                <span aria-hidden="true">→</span>
              </a>
              <a href="#terminal" className="btn btn-outline">
                <span>Launch Dev Terminal</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── PART 2: BENTO-STYLE CAPABILITIES & LIVE TELEMETRY (Ref 1 + Ref 2 Inspired) ── */}
        <div className="bento-header section-header">
          <span className="section-label">Core Capabilities</span>
          <h2 className="section-title">
            Engineering <span>Bento Matrix</span>
          </h2>
          <p className="section-subtitle">
            Click any capability card to highlight its focus across frontend, backend, data integrity, and operational execution.
          </p>
        </div>

        <div className="bento-grid gsap-stagger-grid">
          {CAPABILITY_PILLARS.map((item) => {
            const isActive = activePillar === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`bento-card ${isActive ? 'bento-card--active' : ''}`}
                onClick={() => setActivePillar(item.id)}
                aria-pressed={isActive}
              >
                <div className="bento-card__top">
                  <span className="bento-card__icon" aria-hidden="true">{item.icon}</span>
                  <span className="bento-card__tag font-mono">{item.tag}</span>
                </div>
                <h3 className="bento-card__title">{item.title}</h3>
                <p className="bento-card__desc">{item.desc}</p>
                <div className="bento-card__footer font-mono">
                  <span>{item.meta}</span>
                  <span aria-hidden="true">→</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Bottom Wide Bento Row: Live Terminal + Location/Availability */}
        <div className="bento-wide-row gsap-stagger-grid">
          <div className="bento-terminal-card">
            <div className="bento-terminal__chrome">
              <div className="bento-terminal__dots" aria-hidden="true">
                <span /><span /><span />
              </div>
              <span className="bento-terminal__title font-mono">kavya-os — telemetry.sh</span>
              <span className="bento-terminal__live font-mono">● LIVE</span>
            </div>
            <MiniTerminal />
          </div>

          <div className="bento-focus-card">
            <span className="bento-focus__eyebrow font-mono">ACTIVE ENGINEERING FOCUS</span>
            <h3 className="bento-focus__title">
              {CAPABILITY_PILLARS.find((p) => p.id === activePillar)?.title}
            </h3>
            <p className="bento-focus__desc">
              {CAPABILITY_PILLARS.find((p) => p.id === activePillar)?.desc}
            </p>
            <div className="bento-focus__chips font-mono">
              <span>📍 {profile.location}</span>
              <span>🌐 Remote &amp; Hybrid</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
