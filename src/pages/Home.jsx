import Hero from '../components/Hero/Hero'
import SystemPotential from '../components/Showcase/SystemPotential'
import SectionDivider from '../components/Common/SectionDivider'
import Skills from '../components/Skills/Skills'
import Terminal from '../components/Terminal/Terminal'
import Education from '../components/Education/Education'
import Projects from '../components/Projects/Projects'
import Architecture from '../components/Architecture/Architecture'
import RecruiterView from '../components/Recruiter/RecruiterView'
import ArchitectureFAQ from '../components/Showcase/ArchitectureFAQ'
import Contact from '../components/Contact/Contact'

export default function Home() {
  return (
    <main id="main-content">
      {/* 1. Cinematic Personal Hero & Verified Metrics Ribbon (Warm Ivory) */}
      <Hero />

      {/* 2. Interactive About & Bento Developer Matrix (Warm Ivory) */}
      <SystemPotential />

      <SectionDivider from="ivory" to="charcoal" />

      {/* 3. Technology & Skills Showcase + Interactive Developer Terminal (Deep Charcoal) */}
      <Skills />
      <Terminal />

      <SectionDivider from="charcoal" to="ivory" />

      {/* 4. Experience Timeline, Education & Verified Certifications (Warm Ivory) */}
      <Education />

      <SectionDivider from="ivory" to="charcoal" />

      {/* 5. Featured Projects Gallery, Case Studies & Architecture Explorer (Deep Charcoal) */}
      <Projects />
      <Architecture />

      <SectionDivider from="charcoal" to="ivory" />

      {/* 6. Resume Studio Showcase & Engineering FAQ (Warm Ivory) */}
      <RecruiterView />
      <ArchitectureFAQ />

      <SectionDivider from="ivory" to="charcoal" />

      {/* 7. Contact Section & Premium Footer (Deep Charcoal) */}
      <Contact />
    </main>
  )
}
