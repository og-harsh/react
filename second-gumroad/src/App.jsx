import { useCallback, useEffect, useRef, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ArticleModal from './components/ArticleModal';
import ServiceDrawer from './components/ServiceDrawer';
import ContactDrawer from './components/ContactDrawer';
import LegalModal from './components/LegalModal';

import Hero from './sections/Hero';
import Philosophy from './sections/Philosophy';
import Services from './sections/Services';
import SelectedWork from './sections/SelectedWork';
import Approach from './sections/Approach';
import Statement from './sections/Statement';
import Insights from './sections/Insights';
import Contact from './sections/Contact';

import { PROJECTS } from './data/projects';
import { initScrollAnimations } from './animations/gsapAnimations';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const appRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [preloaderDone, setPreloaderDone] = useState(prefersReduced);
  const [activeProject, setActiveProject] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('');
  const [legalDoc, setLegalDoc] = useState(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const openContact = useCallback((topic = '') => {
    setContactTopic(typeof topic === 'string' ? topic : '');
    setContactOpen(true);
  }, []);

  const handleNextProject = useCallback(() => {
    if (!activeProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setActiveProject(next);
  }, [activeProject]);

  useEffect(() => {
    const cleanup = initScrollAnimations(appRef.current, prefersReduced);
    return cleanup;
  }, [prefersReduced]);

  return (
    <div ref={appRef} className="relative min-h-screen bg-[#09090B] text-[#F5F3F0]">
      {/* Subtle architectural film grain */}
      <div className="aurora-grain" aria-hidden="true" />

      {/* Desktop custom cursor */}
      <CustomCursor />

      {/* Editorial preloader wipe */}
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Fixed minimal navigation */}
      <Navbar onOpenContact={() => openContact('')} />

      {/* Main vertical editorial journey */}
      <main id="main-content">
        <Hero ready={preloaderDone} />
        <Philosophy />
        <Services onSelectService={setActiveService} />
        <SelectedWork onSelectProject={setActiveProject} />
        <Approach />
        <Statement />
        <Insights onSelectArticle={setActiveArticle} />
        <Contact onOpenContact={() => openContact('')} />
      </main>

      <Footer
        onOpenLegal={setLegalDoc}
        onOpenContact={() => openContact('')}
      />

      {/* Interactive Modals & Drawers */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNext={handleNextProject}
        onInquire={(topic) => openContact(topic)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onInquire={(topic) => openContact(topic)}
      />

      <ServiceDrawer
        service={activeService}
        onClose={() => setActiveService(null)}
        onInquire={(topic) => openContact(topic)}
      />

      <ContactDrawer
        open={contactOpen}
        initialTopic={contactTopic}
        onClose={() => setContactOpen(false)}
      />

      <LegalModal type={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
