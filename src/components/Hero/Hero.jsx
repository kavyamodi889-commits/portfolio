import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import AnimatedCounter from '../Common/AnimatedCounter'
import MagneticButton from '../Common/MagneticButton'
import portraitImg from '../../assets/kavya-portrait.jpg'
import { profile, projects, certifications } from '../../data/portfolioData'
import './Hero.css'

const TECH_MARQUEE = [
  'React 19', 'Node.js', 'Python', 'FastAPI', 'PHP', 'MySQL ACID',
  'JavaScript', 'Tailwind CSS', 'Vite', 'MongoDB', 'REST APIs',
  'Git & GitHub', 'Vercel', 'Netlify', 'VB.NET'
]

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
        gsap.from('.hero-portrait-anim', {
          scale: 0.94,
          opacity: 0,
          duration: 0.85,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      })
    }, heroRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  const scrollToSection = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero section--ivory" id="hero" ref={heroRef} aria-label="Introduction">
      {/* Subtle Lavender Ambient Orbs (Ref 1 + Ref 4) */}
      <div className="hero__ambient" aria-hidden="true">
        <div className="hero__orb hero__orb--violet" />
        <div className="hero__orb hero__orb--warm" />
        <div className="hero__grid-bg" />
      </div>

      <div className="container hero__container">
        {/* ── MAIN EDITORIAL SPLIT STAGE (Ref 1 + Ref 2 + Ref 3 + Ref 4) ── */}
        <div className="hero__split">
          {/* LEFT: Editorial Typography, Bio, CTAs & Socials */}
          <div className="hero__left">
            <div className="hero__eyebrow hero-stagger">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              <span>AVAILABLE FOR FULL-STACK &amp; SYSTEMS ROLES</span>
            </div>

            <p className="hero__greeting hero-stagger">Hello, I&apos;m</p>
            <h1 className="hero__title hero-stagger">
              Kavya <span className="hero__title-accent">Modi</span>
            </h1>
            <p className="hero__role hero-stagger">
              Web Developer &amp; Software Engineer
            </p>

            <p className="hero__bio hero-stagger">
              Operating Executive at <strong>Pattern LLC</strong> and Semcom BCA{' '}
              <strong>Rank 1 Gold Medalist (9.55 CGPA)</strong>. I architect high-performance
              full-stack web products, ACID-compliant relational systems, and refined digital experiences.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero__actions hero-stagger">
              <MagneticButton
                as="a"
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="btn btn-primary hero__btn-main"
                strength={0.2}
              >
                <span>View My Work</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </MagneticButton>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="btn btn-secondary hero__btn-sec"
              >
                <span>Hire Me</span>
              </a>

              <a
                href="/Kavya-Modi-Resume.pdf"
                download="Kavya-Modi-Resume.pdf"
                className="hero__cv-link"
                id="hero-download-cv-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>
            </div>

            {/* Clean Social Row (Ref 4 Inspired) */}
            <div className="hero__socials hero-stagger" aria-label="Social profiles">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hero__social-btn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hero__social-btn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                  <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email Kavya Modi" className="hero__social-btn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
              <span className="hero__location-tag font-mono">
                📍 {profile.location}
              </span>
            </div>
          </div>

          {/* RIGHT: Editorial Framed Portrait + Geometric Lavender Shape + Handwritten Annotation (Ref 1 + Ref 3 + Ref 4) */}
          <div className="hero__right hero-portrait-anim">
            <div className="hero__portrait-stage">
              {/* Geometric Violet Backdrop Block (Ref 4) */}
              <div className="hero__portrait-shape" aria-hidden="true" />

              {/* Handwritten Callout (Ref 4) */}
              <div className="hero__script-callout" aria-hidden="true">
                <span>Turning ideas into</span>
                <span>digital experiences</span>
                <svg width="34" height="22" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 6 C14 2, 26 10, 34 18" strokeLinecap="round" />
                  <path d="M27 19 L35 19 L34 11" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Rounded Portrait Frame (Ref 2 + Ref 3) */}
              <div className="hero__portrait-frame">
                <img
                  src={portraitImg}
                  alt="Kavya Modi — Web Developer and Software Engineer"
                  className="hero__portrait-img"
                  width="600"
                  height="800"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Floating Verified Merit Card (Ref 1) */}
              <div className="hero__floating-card">
                <div className="hero__floating-num font-mono">9.55</div>
                <div className="hero__floating-meta">
                  <strong>Semcom BCA Rank 1</strong>
                  <span>Gold Medalist Distinction</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── HORIZONTAL DARK CHARCOAL STATS BAR (Ref 1 Inspired, Verified Facts Only) ── */}
        <div className="hero__stats-ribbon hero-stagger" role="region" aria-label="Verified career metrics">
          <div className="hero__stat-item">
            <span className="hero__stat-icon" aria-hidden="true">🏆</span>
            <div>
              <div className="hero__stat-val">
                <AnimatedCounter end={9.55} decimals={2} duration={1600} />
              </div>
              <div className="hero__stat-lbl">BCA CGPA · Rank 1</div>
            </div>
          </div>

          <div className="hero__stat-item">
            <span className="hero__stat-icon" aria-hidden="true">🚀</span>
            <div>
              <div className="hero__stat-val">
                <AnimatedCounter end={projects.length} suffix="+" duration={1400} />
              </div>
              <div className="hero__stat-lbl">Shipped Projects</div>
            </div>
          </div>

          <div className="hero__stat-item">
            <span className="hero__stat-icon" aria-hidden="true">⚡</span>
            <div>
              <div className="hero__stat-val">Pattern LLC</div>
              <div className="hero__stat-lbl">Operating Executive</div>
            </div>
          </div>

          <div className="hero__stat-item">
            <span className="hero__stat-icon" aria-hidden="true">🎓</span>
            <div>
              <div className="hero__stat-val">
                <AnimatedCounter end={certifications.length} duration={1200} />
              </div>
              <div className="hero__stat-lbl">Verified Certifications</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SUBTLE TECH MARQUEE STRIP ── */}
      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, i) => (
            <span key={i} className="hero__marquee-item">
              <span className="hero__marquee-dot">✦</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
