import { lazy, Suspense } from 'react'
import Hero from '../components/Hero/Hero'
import SystemPotential from '../components/Showcase/SystemPotential'
import SectionDivider from '../components/Common/SectionDivider'

const Skills = lazy(() => import('../components/Skills/Skills'))
const Terminal = lazy(() => import('../components/Terminal/Terminal'))
const Education = lazy(() => import('../components/Education/Education'))
const Projects = lazy(() => import('../components/Projects/Projects'))
const Architecture = lazy(() => import('../components/Architecture/Architecture'))
const RecruiterView = lazy(() => import('../components/Recruiter/RecruiterView'))
const ArchitectureFAQ = lazy(() => import('../components/Showcase/ArchitectureFAQ'))
const Contact = lazy(() => import('../components/Contact/Contact'))

const SectionFallback = () => (
  <div style={{ minHeight: '240px', background: 'var(--ivory, #F8F6F1)' }} aria-hidden="true" />
)

export default function Home() {
  return (
    <main id="main-content">
      {/* 1. Cinematic Personal Hero & Verified Metrics Ribbon */}
      <Hero />

      {/* 2. Interactive About & Bento Developer Matrix */}
      <SystemPotential />

      <SectionDivider from="ivory" to="beige" />

      <Suspense fallback={<SectionFallback />}>
        {/* 3. Technology & Skills Showcase + Interactive Developer Terminal */}
        <Skills />
        <Terminal />

        <SectionDivider from="beige" to="ivory" />

        {/* 4. Experience Timeline, Education & Verified Certifications */}
        <Education />

        <SectionDivider from="ivory" to="beige" />

        {/* 5. Featured Projects Gallery, Case Studies & Architecture Explorer */}
        <Projects />
        <Architecture />

        <SectionDivider from="beige" to="ivory" />

        {/* 6. Resume Studio Showcase & Engineering FAQ */}
        <RecruiterView />
        <ArchitectureFAQ />

        <SectionDivider from="ivory" to="beige" />

        {/* 7. Contact Section & Premium Footer */}
        <Contact />
      </Suspense>
    </main>
  )
}
