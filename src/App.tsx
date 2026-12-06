import { useState } from 'react'
import { LazyMotion, domAnimation } from 'motion/react'
import { AboutSection } from './components/AboutSection'
import { ContactModal } from './components/ContactModal'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'
import { SkipLink } from './components/SkipLink'
import { StatsSection } from './components/StatsSection'
import { ToolsMarquee } from './components/ToolsMarquee'
import { ToolsSection } from './components/ToolsSection'
import { VibeCodingSection } from './components/VibeCodingSection'
import { VisitingCardModal } from './components/VisitingCardModal'
import { ScrollProgressBar } from './components/motion/ScrollProgressBar'

export function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [visitingCardOpen, setVisitingCardOpen] = useState(false)

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] flex flex-col">
        <ScrollProgressBar />
        <SkipLink />
        <Navbar
          onOpenContact={() => setContactModalOpen(true)}
          onOpenVisitingCard={() => setVisitingCardOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <Hero />
          <div className="hidden lg:block">
            <ToolsMarquee />
          </div>
          <StatsSection />
          <ProjectsSection />
          <AboutSection />
          <ServicesSection />
          <ToolsSection />
          <VibeCodingSection />
          <ContactSection onOpenContact={() => setContactModalOpen(true)} />
        </main>

        <Footer />

        <ContactModal
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
        />
        <VisitingCardModal
          isOpen={visitingCardOpen}
          onClose={() => setVisitingCardOpen(false)}
        />
      </div>
    </LazyMotion>
  )
}

export default App
