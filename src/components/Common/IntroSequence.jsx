import { useState, useEffect, useRef, useCallback } from 'react'
import kavyaPortrait from '../../assets/kavya-portrait.jpg'
import './IntroSequence.css'

const REEL_CHAPTERS = [
  'ACT I  ·  SYSTEM ARCHITECTURE',
  'ACT II  ·  FULL-STACK ENGINEERING',
  'ACT III  ·  EDITORIAL PORTFOLIO',
]

export default function IntroSequence({ onComplete }) {
  const shouldSkipInitially = () => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true
    if (window.location.hash) return true
    try {
      return sessionStorage.getItem('km_intro_seen') === '1'
    } catch {
      return false
    }
  }

  const [phase, setPhase] = useState(() => (shouldSkipInitially() ? 'done' : 'charging')) // 'charging' -> 'unveiling' -> 'done'
  const [chargeProgress, setChargeProgress] = useState(0)
  const [chapterIndex, setChapterIndex] = useState(0)
  const [frameCount, setFrameCount] = useState(0)
  const timersRef = useRef([])
  const animFrameRef = useRef(null)

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t))
    timersRef.current = []
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
  }

  // Smooth 24fps cinema reel progression (0 -> 100% over 1.55s)
  const startCounter = useCallback(() => {
    const startTime = performance.now()
    const duration = 1550

    const update = (now) => {
      const elapsed = Math.max(0, now - startTime)
      const raw = Math.min(elapsed / duration, 1)
      // Smooth sine-cubic ease for luxury film cadence
      const ease = 1 - Math.pow(1 - raw, 3)
      const pct = Math.floor(ease * 100)

      setChargeProgress(pct)
      setFrameCount(Math.min(36, Math.floor(raw * 36)))
      setChapterIndex(Math.min(Math.floor(raw * REEL_CHAPTERS.length), REEL_CHAPTERS.length - 1))

      if (raw < 1) {
        animFrameRef.current = requestAnimationFrame(update)
      } else {
        setPhase('unveiling')
        const tEnd = setTimeout(() => {
          setPhase('done')
          document.body.classList.remove('intro-active')
          try { sessionStorage.setItem('km_intro_seen', '1') } catch {}
          onComplete?.()
        }, 720)
        timersRef.current.push(tEnd)
      }
    }
    animFrameRef.current = requestAnimationFrame(update)
  }, [onComplete])

  const skipIntro = useCallback(() => {
    clearAllTimers()
    setPhase('done')
    document.body.classList.remove('intro-active')
    try { sessionStorage.setItem('km_intro_seen', '1') } catch {}
    onComplete?.()
  }, [onComplete])

  useEffect(() => {
    const onReplay = () => {
      clearAllTimers()
      setChargeProgress(0)
      setChapterIndex(0)
      setFrameCount(0)
      setPhase('charging')
      document.body.classList.add('intro-active')
      startCounter()
    }
    window.addEventListener('km:replay-intro', onReplay)

    if (phase === 'done') {
      document.body.classList.remove('intro-active')
      return () => window.removeEventListener('km:replay-intro', onReplay)
    }

    document.body.classList.add('intro-active')
    startCounter()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') skipIntro()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearAllTimers()
      document.body.classList.remove('intro-active')
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('km:replay-intro', onReplay)
    }
  }, [phase, startCounter, skipIntro])

  if (phase === 'done') return null

  const secs = String(Math.floor(frameCount / 24)).padStart(2, '0')
  const frms = String(frameCount % 24).padStart(2, '0')

  return (
    <aside
      className={`intro-screen intro-screen--${phase}`}
      aria-label="Loading portfolio experience"
      role="status"
    >
      {/* ── Widescreen Cinema Letterbox Curtains ── */}
      <div className="intro-curtain intro-curtain--top" aria-hidden="true">
        <div className="intro-reel-meta font-mono">
          <span>24 FPS · ANAMORPHIC 2.39:1</span>
          <span>TC 00:00:{secs}:{frms}</span>
        </div>
      </div>
      <div className="intro-curtain intro-curtain--bottom" aria-hidden="true">
        <div className="intro-reel-meta font-mono">
          <span>KAVYA OS · EDITION 2026</span>
          <span>{REEL_CHAPTERS[chapterIndex]}</span>
        </div>
      </div>

      {/* ── Anamorphic Gold Light Sweep & Subtle Film Grain ── */}
      <div className="intro-screen__ambient" aria-hidden="true">
        <div className="intro-screen__anamorphic" />
        <div className="intro-screen__vignette" />
        <div className="intro-screen__grain" />
      </div>

      {/* ── Monumental Editorial Watermark ── */}
      <div className="intro-screen__watermark" aria-hidden="true">
        <span>KAVYA OS</span>
      </div>

      {/* ── Central Luxury Cinema Frame ── */}
      <div className="intro-screen__lockup">
        <div className="intro-screen__cinema-frame">
          <span className="intro-corner intro-corner--tl" aria-hidden="true" />
          <span className="intro-corner intro-corner--tr" aria-hidden="true" />
          <span className="intro-corner intro-corner--bl" aria-hidden="true" />
          <span className="intro-corner intro-corner--br" aria-hidden="true" />

          <div className="intro-screen__avatar-frame">
            <img
              src={kavyaPortrait}
              alt="Kavya Modi"
              className="intro-screen__avatar-img"
              width="124"
              height="124"
            />
            <div className="intro-screen__avatar-sheen" aria-hidden="true" />
          </div>
        </div>

        <div className="intro-screen__brand-box">
          <span className="intro-screen__kicker font-mono">PRESENTING THE PORTFOLIO OF</span>
          <h2 className="intro-screen__name">Kavya Modi</h2>
          <div className="intro-screen__divider" aria-hidden="true">
            <span className="intro-screen__divider-line" />
            <span className="intro-screen__divider-diamond">◆</span>
            <span className="intro-screen__divider-line" />
          </div>
          <p className="intro-screen__subtitle">
            Web Developer &amp; Software Architect · <span className="intro-gold">Rank 1 Gold Medalist</span>
          </p>
        </div>

        {/* Hairline Champagne-Gold Cinema Progress */}
        <div className="intro-screen__progress-wrap">
          <div className="intro-screen__track">
            <div
              className="intro-screen__track-fill"
              style={{ width: `${chargeProgress}%` }}
            />
          </div>
          <div className="intro-screen__progress-foot font-mono">
            <span>{REEL_CHAPTERS[chapterIndex]}</span>
            <span className="intro-gold">{String(chargeProgress).padStart(2, '0')}%</span>
          </div>
        </div>
      </div>

      {/* Skip Film Button */}
      <button
        type="button"
        className="intro-screen__skip-btn"
        onClick={skipIntro}
        title="Skip intro film (Esc)"
      >
        <span>Skip Film</span>
        <span className="intro-screen__skip-kbd">Esc</span>
      </button>
    </aside>
  )
}
