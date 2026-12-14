import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import ScrollToTop from './components/Common/ScrollToTop'

const ResumeStudio = lazy(() => import('./pages/ResumeStudio'))
const AdminPortal = lazy(() => import('./pages/AdminPortal'))
import IntroSequence from './components/Common/IntroSequence'
import KavyaConcierge from './components/Common/KavyaConcierge'
import CommandPalette from './components/Common/CommandPalette'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight
      if (scrollTotal > 0) {
        setProgress((window.scrollY / scrollTotal) * 100)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className="scroll-progress-line"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  )
}

function CursorFollower() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = document.getElementById('cursor-dot')
    const ring = document.getElementById('cursor-ring')
    const ambientGlow = document.getElementById('ambient-cursor-glow')
    if (!dot || !ring) return

    let mouseX = -300, mouseY = -300
    let ringX = -300, ringY = -300
    let glowX = -300, glowY = -300
    let animId

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }

    const interactiveSel = 'a, button, [role="button"], .bento-card, .skill-card-ed, .proj-card-ed, .cert-card-ed'

    const handleMouseEnter = (e) => {
      if (e.target.closest(interactiveSel)) {
        ring.classList.add('cursor-ring--hover')
        dot.classList.add('cursor-dot--hover')
      }
    }

    const handleMouseLeave = (e) => {
      if (e.target.closest(interactiveSel)) {
        ring.classList.remove('cursor-ring--hover')
        dot.classList.remove('cursor-dot--hover')
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseover', handleMouseEnter, { passive: true })
    document.addEventListener('mouseout', handleMouseLeave, { passive: true })

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14
      ringY += (mouseY - ringY) * 0.14
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`

      glowX += (mouseX - glowX) * 0.08
      glowY += (mouseY - glowY) * 0.08
      if (ambientGlow) {
        ambientGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`
      }
      animId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseEnter)
      document.removeEventListener('mouseout', handleMouseLeave)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div id="cursor-dot" className="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" className="cursor-ring" aria-hidden="true" />
      <div id="ambient-cursor-glow" className="ambient-cursor-glow" aria-hidden="true" />
    </>
  )
}

function GSAPScrollAnimations() {
  const { pathname } = useLocation()

  useEffect(() => {
    const mm = gsap.matchMedia()

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Animate section headers cleanly on scroll
        gsap.utils.toArray('.section-header, .gsap-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 22 },
            {
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true,
              },
            }
          )
        })

        // Staggered card grids
        gsap.utils.toArray('.gsap-stagger-grid').forEach((grid) => {
          const children = grid.children
          if (!children || !children.length) return
          gsap.fromTo(
            children,
            { y: 20 },
            {
              y: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: grid,
                start: 'top 90%',
                once: true,
              },
            }
          )
        })
      })
    })

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250)

    return () => {
      clearTimeout(refreshTimer)
      mm.revert()
      ctx.revert()
    }
  }, [pathname])

  return null
}

function PageScrollReset() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <PageScrollReset />
      <ScrollProgress />
      <CursorFollower />
      <GSAPScrollAnimations />
      <IntroSequence />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/resume"
          element={
            <Suspense fallback={<div style={{ minHeight: '100vh', background: '#F8F6F1' }} />}>
              <ResumeStudio />
            </Suspense>
          }
        />
        <Route
          path="/resume-studio"
          element={
            <Suspense fallback={<div style={{ minHeight: '100vh', background: '#F8F6F1' }} />}>
              <ResumeStudio />
            </Suspense>
          }
        />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<div style={{ minHeight: '100vh', background: '#F8F6F1' }} />}>
              <AdminPortal />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScrollToTop />
      <KavyaConcierge />
      <CommandPalette />
    </BrowserRouter>
  )
}
