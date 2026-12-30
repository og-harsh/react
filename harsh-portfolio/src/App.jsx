import { useCallback, useEffect, useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Expertise from './components/Expertise'
import Process from './components/Process'
import Personal from './components/Personal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Preloader from './components/Preloader'
import ProjectModal from './components/ProjectModal'
import ContactModal from './components/ContactModal'
import { usePrefersReducedMotion } from './hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

function LenisScrollTriggerBridge() {
  useLenis(() => {
    ScrollTrigger.update()
  })

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [])

  return null
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const [preloaderDone, setPreloaderDone] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [heroReady, setHeroReady] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [selectedProject, setSelectedProject] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)

  const handleRevealStart = useCallback(() => {
    setHeroReady(true)
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
    setHeroReady(true)
    window.setTimeout(() => ScrollTrigger.refresh(), 140)
  }, [])

  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])
  const closeProject = useCallback(() => setSelectedProject(null), [])

  const pageContent = (
    <div className="relative min-h-[100svh] bg-[#101112] text-[#F2F0E9]">
      {!reducedMotion && <LenisScrollTriggerBridge />}

      {/* Moving subtle film grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Desktop-only subtle custom cursor */}
      <CustomCursor />

      {/* Initial editorial preloader */}
      {!preloaderDone && !reducedMotion && (
        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      {/* Persistent sticky navigation */}
      <Navbar onOpenContact={openContact} />

      <main>
        <Hero ready={heroReady || reducedMotion} onOpenContact={openContact} />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Expertise />
        <Process />
        <Personal />
        <Contact onOpenContact={openContact} />
      </main>

      <Footer />

      {/* Interactive case study slide-over */}
      <ProjectModal
        project={selectedProject}
        onClose={closeProject}
        onSelectProject={setSelectedProject}
        onOpenContact={openContact}
      />

      {/* Interactive contact inquiry modal */}
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  )

  if (reducedMotion) {
    return pageContent
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        duration: 1.2,
        smoothWheel: true,
        touchMultiplier: 1.5,
      }}
    >
      {pageContent}
    </ReactLenis>
  )
}
