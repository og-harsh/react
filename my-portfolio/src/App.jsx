import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Search,
  Lightbulb,
  PenTool,
  Code2,
  Send,
  Mail,
  Globe,
  Phone,
  MapPin,
  Sparkles,
  Layers,
  Check,
  Copy,
  X,
  Compass,
  ChevronUp,
  Volume2,
  VolumeX,
  Mountain,
  Crown,
  ShoppingBag,
  GraduationCap,
  Terminal,
  Star,
  Heart
} from 'lucide-react';

// 👇 AGAR AAP LOCAL ASSETS SE PHOTO LAGA RAHE HAIN, TOH AISE IMPORT KAREIN:
// import suhaniPhoto from './assets/Suhani.png';

/**
 * ============================================================================
 * 🌸 SUHANI DOGRA — AWWWARDS EDITORIAL PORTFOLIO CONFIGURATION
 * ============================================================================
 * Theme: Soft Pastel Couture (Silk Cream • Alpine Sage • Couture Blush • Cashmere Lavender)
 */
const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    greeting: "Bonjour, I'm",
    firstName: "SUHANI",
    lastName: "DOGRA",
    fullName: "SUHANI DOGRA",
    signature: "Suhani Dogra",
    role: "ASPIRING FULL-STACK DEVELOPER & UI/UX CREATOR",
    subRole: "MCA SCHOLAR • MOUNTAIN SOUL • AESTHETIC ARCHITECT",
    tagline: "Grace in demeanour. Standards higher than the peaks.",
    bio: "I craft refined, full-stack web experiences where clean backend logic meets high-fashion editorial aesthetics. When I'm not architecting databases or styling interfaces, you'll find me exploring mountain trails or curating my next wardrobe look.",
    attitudeQuote:
      "Simplicity with standards, kindness with boundaries, and code that speaks for itself.",
    availability: "AVAILABLE FOR PROJECTS & INTERNSHIPS",
    freelanceStatus: "OPEN FOR COLLABORATIONS",
    calloutText: "Blending full-stack logic with couture digital aesthetics.",
    altitudeBadge: "HIMACHAL • 31.46° N, 76.27° E",

    // 👇 YAHAN SUHANI KI PHOTOS KA PATH HAI (Public folder mein /Suhani.png rakhein)
    heroPortraitUrl: "/Suhani.png",
    storyPortraitUrl: "/Suhani.png",
    laptopScreenUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",

    stats: [
      { number: "MCA", label: "1ST SEM SCHOLAR\nPG COLLEGE UNA", color: "rose" },
      { number: "15+", label: "CREATIVE & TECH\nBUILDS", color: "sage" },
      { number: "100%", label: "PURE GRACE &\nCLASSY VIBE", color: "lavender" }
    ],

    vibePills: [
      { icon: "mountain", label: "Mountain Explorer", tone: "sage" },
      { icon: "fashion", label: "Sartorial & Style Lover", tone: "rose" },
      { icon: "crown", label: "Classy Attitude", tone: "lavender" },
      { icon: "code", label: "Full-Stack Visionary", tone: "amber" }
    ],

    contact: {
      email: "hello@suhanidogra.dev",
      website: "www.suhanidogra.dev",
      phone: "+91 98765 43210",
      location: "Una, Himachal Pradesh, India"
    }
  },

  // 👇 SUHANI KI PERSONALITY (FASHION, MOUNTAINS, FULL-STACK) KE HISAAB SE PROJECTS
  projects: [
    {
      id: "01",
      title: "MAISON VERVE ATELIER",
      category: "FASHION E-COMMERCE & LOOKBOOK",
      year: "2026",
      client: "Couture Digital Lab",
      accent: "#D9776C",
      pillBg: "#F9E6E2",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
      headline: "CURATED WARDROBE — INTERACTIVE RUNWAY & CART ENGINE",
      summary:
        "Inspired by my love for discovering new outfits and styling, Maison Verve is a full-stack fashion platform featuring smooth GSAP lookbook transitions, outfit moodboards, and a secure checkout architecture.",
      challenge:
        "Making online clothes shopping feel like stepping into a luxury pastel boutique rather than browsing a boring grid.",
      solution:
        "Designed an editorial split-screen lookbook with GSAP scroll-Choreography, dynamic color-swatch filtering, and a RESTful inventory backend.",
      tech: ["REACT.JS", "TAILWIND CSS", "GSAP MOTION", "SPRING BOOT", "MYSQL"],
      metrics: "99/100 Aesthetic Score • Seamless UX",
      liveUrl: "https://example.com"
    },
    {
      id: "02",
      title: "PEAKWANDER HIMACHAL",
      category: "MOUNTAIN & TRAVEL EXPLORER APP",
      year: "2026",
      client: "Alpine Trails Collective",
      accent: "#4A7C66",
      pillBg: "#DFEFE7",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85",
      headline: "INTO THE CLOUDS — HIDDEN MOUNTAIN TRAILS & CAFE GUIDE",
      summary:
        "Born from a deep love for the mountains and exploring untouched places. An interactive travel journal and itinerary builder with elevation maps, weather mood cards, and curated scenic stops.",
      challenge:
        "Capturing the calm, breathtaking atmosphere of Himachal's valleys while organizing real-time travel routes and stays.",
      solution:
        "Crafted a serene sage-and-cream interface with interactive altitude cards, custom SVG terrain lines, and full-stack bookmarking.",
      tech: ["FULL-STACK", "REACT.JS", "JAVA / API", "GSAP", "UI/UX DESIGN"],
      metrics: "50+ Curated Trails • Smooth 60FPS",
      liveUrl: "https://example.com"
    },
    {
      id: "03",
      title: "SCHOLAR NEXUS CORE",
      category: "FULL-STACK ACADEMIC PORTAL",
      year: "2025",
      client: "Campus Architecture",
      accent: "#6E5A9F",
      pillBg: "#EAE5F9",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85",
      headline: "NEXT-GEN CAMPUS & RESOURCE MANAGEMENT SYSTEM",
      summary:
        "A comprehensive full-stack web application built to streamline academic records, semester modules, and student collaboration with clean relational database architecture.",
      challenge:
        "Replacing clunky legacy college portals with an intuitive, fast, and visually calming dashboard for students and faculty.",
      solution:
        "Engineered normalized MySQL tables paired with structured backend APIs and a responsive pastel bento dashboard.",
      tech: ["MYSQL", "JAVA / BACKEND", "JAVASCRIPT", "HTML5/CSS3", "GIT"],
      metrics: "Zero Latency • Clean MVC Architecture",
      liveUrl: "https://example.com"
    },
    {
      id: "04",
      title: "AURA STYLE DESIGN SYSTEM",
      category: "PASTEL UI/UX COMPONENT LIBRARY",
      year: "2026",
      client: "Suhani Creative Studio",
      accent: "#C68B59",
      pillBg: "#F7EBDF",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85",
      headline: "SOFT LUXURY MICRO-INTERACTIONS & EDITORIAL TYPOGRAPHY",
      summary:
        "A bespoke collection of glassmorphic cards, magnetic buttons, kinetic typography headers, and responsive grid tokens designed for modern lifestyle and tech brands.",
      challenge:
        "Balancing soft, gentle light colors with sharp readability and WC3 accessibility standards across all screen sizes.",
      solution:
        "Calibrated a 4-tone pastel harmony system with deep espresso contrast and fluid CSS clamp() media queries.",
      tech: ["FIGMA", "UI/UX DESIGN", "TAILWIND CSS", "GSAP", "RESPONSIVE CSS"],
      metrics: "100% Mobile Ready • Awwwards Inspired",
      liveUrl: "https://example.com"
    }
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA — 1st Sem)",
      institution: "Govt. P.G. College, Una (Himachal Pradesh)",
      period: "2026 — PRESENT",
      badge: "CURRENTLY PURSUING",
      highlight: "Focusing on Advanced Full-Stack Engineering, DBMS & Software Architecture."
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "SVSD College, Bhatoli (Himachal Pradesh)",
      period: "2023 — 2026",
      badge: "GRADUATED",
      highlight: "Built strong foundations in Programming, Web Technologies, Data Structures & SQL."
    },
    {
      degree: "Full-Stack Web & Modern UI/UX Track",
      institution: "Self-Driven Creative & Technical Specialization",
      period: "2025 — 2026",
      badge: "SPECIALIZATION",
      highlight: "Bridging interactive frontend motion (React, GSAP) with scalable backend systems."
    }
  ],

  skills: [
    "FULL-STACK DEV",
    "REACT.JS",
    "JAVASCRIPT",
    "TAILWIND CSS",
    "GSAP ANIMATION",
    "HTML5 / CSS3",
    "JAVA & SPRING",
    "MYSQL / DBMS",
    "UI/UX DESIGN",
    "FIGMA",
    "C / C++",
    "PYTHON BASICS",
    "GIT & GITHUB",
    "RESPONSIVE DESIGN"
  ],

  process: [
    {
      step: "01",
      title: "ENVISION & EXPLORE",
      desc: "Just like scouting a new mountain trail—understanding the vision, mood, and core architecture first.",
      deliverable: "Aesthetic Direction & System Blueprint",
      icon: "search",
      color: "#D9776C"
    },
    {
      step: "02",
      title: "CURATE & WIREFRAME",
      desc: "Styling the spatial layout with the precision of curating a signature wardrobe lookbook.",
      deliverable: "Interactive Figma Wireframes",
      icon: "lightbulb",
      color: "#4A7C66"
    },
    {
      step: "03",
      title: "EDITORIAL UI CRAFT",
      desc: "Blending soft pastel palettes, expressive serif typography, and tactile micro-interactions.",
      deliverable: "High-Fidelity Design System",
      icon: "pentool",
      color: "#6E5A9F"
    },
    {
      step: "04",
      title: "FULL-STACK ENGINEERING",
      desc: "Writing clean frontend components, GSAP timelines, and structured database-backed APIs.",
      deliverable: "Scalable Full-Stack Application",
      icon: "code",
      color: "#C68B59"
    },
    {
      step: "05",
      title: "POLISH & LAUNCH",
      desc: "Fine-tuning media queries across every device so the final release feels effortless and iconic.",
      deliverable: "60FPS Production Deployment",
      icon: "send",
      color: "#D9776C"
    }
  ],

  storyChapters: [
    {
      id: "01",
      tag: "THE MOUNTAIN SOUL",
      title: "PEAKS, PEACE & WANDERLUST",
      year: "PERSONA I",
      accent: "#4A7C66",
      bgTint: "from-[#E4F0EA] to-[#FAF7F2]",
      quote: "The mountains taught me how to stand tall, stay calm, and appreciate the view from the top.",
      body: "Growing up with a deep love for the hills of Himachal, exploring new places and serene mountain horizons fuels my creativity. Every sunset over the ridges inspires the calm, breathable color palettes I bring into my digital work."
    },
    {
      id: "02",
      tag: "STYLE & SELF-EXPRESSION",
      title: "COUTURE TASTE & CLASSY EDGE",
      year: "PERSONA II",
      accent: "#D9776C",
      bgTint: "from-[#F9E6E2] to-[#FAF7F2]",
      quote: "A great outfit and a great website have one thing in common—unapologetic attention to detail.",
      body: "I love discovering new outfits, experimenting with aesthetics, and carrying a quiet, confident attitude. I bring that exact same eye for proportion, texture, and elegance when designing modern user interfaces—never loud, always unforgettable."
    },
    {
      id: "03",
      tag: "ACADEMIC & TECH JOURNEY",
      title: "SVSD BHATOLI TO PG COLLEGE UNA",
      year: "PERSONA III",
      accent: "#6E5A9F",
      bgTint: "from-[#EAE5F9] to-[#FAF7F2]",
      quote: "Sweet in spirit, focused in ambition—building my path as a Full-Stack Developer.",
      body: "After completing my BCA from SVSD College, Bhatoli, I stepped into my MCA (1st Sem) at Govt. P.G. College, Una. My goal is to master end-to-end Full-Stack Development—combining solid backend logic with interfaces that feel like art."
    }
  ]
};

const CHAPTERS = [
  { index: 0, id: "hero", number: "01", label: "PORTFOLIO", accent: "#D9776C" },
  { index: 1, id: "story", number: "02", label: "HER STORY", accent: "#4A7C66" },
  { index: 2, id: "projects", number: "03", label: "SELECTED WORKS", accent: "#6E5A9F" },
  { index: 3, id: "arsenal", number: "04", label: "EDUCATION & CRAFT", accent: "#C68B59" },
  { index: 4, id: "contact", number: "05", label: "CONNECT", accent: "#D9776C" }
];

const AURA_THEMES = [
  {
    id: "blush",
    name: "Couture Blush",
    primary: "#D96B5E",
    secondary: "#4A7C66",
    tertiary: "#735DA5",
    bg: "#FAF7F2",
    cardBg: "#FFFFFF",
    blob1: "rgba(244, 198, 190, 0.55)",
    blob2: "rgba(205, 230, 218, 0.55)",
    blob3: "rgba(222, 214, 247, 0.5)"
  },
  {
    id: "alpine",
    name: "Alpine Mist",
    primary: "#3D735B",
    secondary: "#D96B5E",
    tertiary: "#5E6E9E",
    bg: "#F5F9F7",
    cardBg: "#FFFFFF",
    blob1: "rgba(195, 229, 213, 0.6)",
    blob2: "rgba(244, 210, 200, 0.45)",
    blob3: "rgba(210, 224, 245, 0.5)"
  },
  {
    id: "lavender",
    name: "Lavender Silk",
    primary: "#6E56A6",
    secondary: "#D96B5E",
    tertiary: "#4A7C66",
    bg: "#F8F6FC",
    cardBg: "#FFFFFF",
    blob1: "rgba(220, 208, 248, 0.6)",
    blob2: "rgba(246, 206, 214, 0.5)",
    blob3: "rgba(204, 232, 220, 0.45)"
  }
];

export default function App() {
  const data = DEFAULT_PORTFOLIO_DATA;

  // Navigation Mode: 'cinematic' (Awwwards Slide Deck) or 'scroll' (Full Editorial Page)
  const [viewMode, setViewMode] = useState("cinematic");
  const [activeChapter, setActiveChapter] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState("next");
  const [auraIndex, setAuraIndex] = useState(0);

  // Interactive UI states
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [activeProcessStep, setActiveProcessStep] = useState("01");
  const [activeStoryTab, setActiveStoryTab] = useState(0);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Mouse parallax coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rawX: 500, rawY: 400 });

  // Contact form state
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "Full-Stack Web Application",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Refs for GSAP & Scroll
  const lastWheelTime = useRef(0);
  const touchStartY = useRef(null);
  const slideContentRef = useRef(null);
  const stageRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const gsapRef = useRef(null);

  const currentAura = AURA_THEMES[auraIndex];

  // Dynamically load GSAP 3.12 from CDN so animations work out-of-the-box
  useEffect(() => {
    if (window.gsap) {
      gsapRef.current = window.gsap;
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    script.async = true;
    script.onload = () => {
      gsapRef.current = window.gsap;
      if (window.gsap && stageRef.current) {
        window.gsap.fromTo(
          ".gsap-reveal",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power3.out" }
        );
      }
    };
    document.body.appendChild(script);
  }, []);

  // Run GSAP staggered entrance whenever activeChapter or activeStoryTab changes
  useEffect(() => {
    const g = gsapRef.current || window.gsap;
    if (!g) return;

    g.killTweensOf(".gsap-reveal");
    g.fromTo(
      ".gsap-reveal",
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.06,
        ease: "power3.out",
        overwrite: "auto"
      }
    );
  }, [activeChapter, activeStoryTab, viewMode]);

  // Smooth GSAP Cursor Follower
  useEffect(() => {
    const g = gsapRef.current || window.gsap;
    if (g && cursorRingRef.current && cursorDotRef.current) {
      g.to(cursorRingRef.current, {
        x: mousePos.rawX - 20,
        y: mousePos.rawY - 20,
        duration: 0.35,
        ease: "power3.out"
      });
      g.to(cursorDotRef.current, {
        x: mousePos.rawX - 4,
        y: mousePos.rawY - 4,
        duration: 0.1,
        ease: "power2.out"
      });
    }
  }, [mousePos.rawX, mousePos.rawY]);

  // Soft Web Audio Synthesizer (Chime & Silk Whoosh)
  const playUiSound = useCallback(
    (type = "click") => {
      if (!soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === "slide") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(320, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(480, ctx.currentTime + 0.25);
          gain.gain.setValueAtTime(0.05, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
          osc.start();
          osc.stop(ctx.currentTime + 0.28);
        } else {
          osc.type = "sine";
          osc.frequency.setValueAtTime(660, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.07);
          gain.gain.setValueAtTime(0.035, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.start();
          osc.stop(ctx.currentTime + 0.08);
        }
      } catch {
        // Ignore audio context blocks
      }
    },
    [soundEnabled]
  );

  // Trigger Awwwards Silk Curtain Transition between Chapters
  const goToChapter = useCallback(
    (targetIndex) => {
      if (targetIndex < 0 || targetIndex >= CHAPTERS.length) return;
      if (targetIndex === activeChapter || isTransitioning) return;

      const dir = targetIndex > activeChapter ? "next" : "prev";
      setTransitionDirection(dir);
      setIsTransitioning(true);
      playUiSound("slide");

      setTimeout(() => {
        setActiveChapter(targetIndex);
        if (slideContentRef.current) {
          slideContentRef.current.scrollTop = 0;
        }
      }, 280);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 700);
    },
    [activeChapter, isTransitioning, playUiSound]
  );

  // Wheel Navigation for Cinematic Mode
  useEffect(() => {
    if (viewMode !== "cinematic") return;

    const handleWheel = (e) => {
      if (selectedProject || isContactModalOpen) return;

      const container = slideContentRef.current;
      if (container) {
        const { scrollTop, scrollHeight, clientHeight } = container;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 14;
        const isAtTop = scrollTop <= 14;

        if (e.deltaY > 0 && !isAtBottom) return;
        if (e.deltaY < 0 && !isAtTop) return;
      }

      const now = Date.now();
      if (now - lastWheelTime.current < 920) return;

      if (Math.abs(e.deltaY) > 28) {
        lastWheelTime.current = now;
        if (e.deltaY > 0 && activeChapter < CHAPTERS.length - 1) {
          goToChapter(activeChapter + 1);
        } else if (e.deltaY < 0 && activeChapter > 0) {
          goToChapter(activeChapter - 1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [viewMode, activeChapter, goToChapter, selectedProject, isContactModalOpen]);

  // Keyboard Arrow Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject || isContactModalOpen) {
        if (e.key === "Escape") {
          setSelectedProject(null);
          setIsContactModalOpen(false);
        }
        return;
      }
      if (viewMode !== "cinematic") return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goToChapter(activeChapter + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goToChapter(activeChapter - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, activeChapter, goToChapter, selectedProject, isContactModalOpen]);

  // Touch Swipe Navigation for Mobile/Tablet
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (viewMode !== "cinematic" || touchStartY.current === null) return;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    const container = slideContentRef.current;

    if (container) {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 16;
      const isAtTop = scrollTop <= 16;
      if (deltaY > 55 && isAtBottom) {
        goToChapter(activeChapter + 1);
      } else if (deltaY < -55 && isAtTop) {
        goToChapter(activeChapter - 1);
      }
    }
    touchStartY.current = null;
  };

  // Mouse Parallax Tracker
  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    setMousePos({ x, y, rawX: e.clientX, rawY: e.clientY });
  };

  // Copy Helper
  const copyToClipboard = (text, label) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    playUiSound("click");
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Process Step Icon Helper
  const renderProcessIcon = (iconName) => {
    switch (iconName) {
      case "search":
        return <Search className="w-4 h-4" />;
      case "lightbulb":
        return <Lightbulb className="w-4 h-4" />;
      case "pentool":
        return <PenTool className="w-4 h-4" />;
      case "code":
        return <Code2 className="w-4 h-4" />;
      case "send":
        return <Send className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const renderVibeIcon = (type) => {
    switch (type) {
      case "mountain":
        return <Mountain className="w-3.5 h-3.5 text-[#3F6A58]" />;
      case "fashion":
        return <ShoppingBag className="w-3.5 h-3.5 text-[#C85A48]" />;
      case "crown":
        return <Crown className="w-3.5 h-3.5 text-[#6E56A6]" />;
      default:
        return <Terminal className="w-3.5 h-3.5 text-[#B87B46]" />;
    }
  };

  // Fallback portrait URL if /Suhani.png isn't found in local folder yet
  const portraitSrc = imgError
    ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
    : data.profile.heroPortraitUrl;

  /**
   * ============================================================================
   * CHAPTER 01: HERO SECTION (PASTEL COUTURE + ALPINE PARALLAX + EDITORIAL DEPTH)
   * ============================================================================
   */
  const renderHeroSection = () => (
    <section
      id="section-hero"
      className="hero-section relative w-full min-h-[calc(100vh-4.25rem)] overflow-hidden flex flex-col justify-between select-none px-4 sm:px-8 lg:px-14 pt-3 pb-6"
      style={{ backgroundColor: currentAura.bg, color: "#181615" }}
    >
      {/* 4-Color Soft Pastel Ambient Mesh Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[90px] transition-all duration-1000"
        style={{ background: currentAura.blob1 }}
      />
      <div
        className="pointer-events-none absolute top-1/4 -right-20 w-[460px] h-[460px] rounded-full blur-[95px] transition-all duration-1000"
        style={{ background: currentAura.blob2 }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[440px] h-[440px] rounded-full blur-[95px] transition-all duration-1000"
        style={{ background: currentAura.blob3 }}
      />

      {/* Subtle Editorial Couture Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#e5dfd5_1px,transparent_1px),linear-gradient(to_bottom,#e5dfd5_1px,transparent_1px)] bg-[size:4.5rem_4.5rem]" />

      {/* Layered SVG Himachal Mountain Contours in Background */}
      <svg
        className="pointer-events-none absolute bottom-10 inset-x-0 w-full h-56 sm:h-72 opacity-35 z-0"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          transform: `translate3d(${mousePos.x * -10}px, ${mousePos.y * 5}px, 0)`
        }}
      >
        <path
          fill="#DCE8E2"
          d="M0,224L80,197.3C160,171,320,117,480,128C640,139,800,213,960,218.7C1120,224,1280,160,1360,128L1440,96L1440,320L0,320Z"
        />
        <path
          fill="#F3DCD6"
          fillOpacity="0.7"
          d="M0,256L120,229.3C240,203,480,149,720,154.7C960,160,1200,224,1320,256L1440,288L1440,320L0,320Z"
        />
      </svg>

      {/* Top Editorial Metadata Bar */}
      <div className="gsap-reveal relative z-20 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-stone-600 border-b border-stone-300/80 pb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: currentAura.primary }}
          />
          <span className="font-bold text-stone-800">{data.profile.role}</span>
          <span className="hidden md:inline text-stone-400">•</span>
          <span className="hidden md:inline text-stone-500 font-medium">
            {data.profile.subRole}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 border border-stone-200 text-[10px] font-semibold text-stone-700 shadow-sm">
            <Mountain className="w-3 h-3 text-[#3F6A58]" />
            {data.profile.altitudeBadge}
          </span>
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="flex items-center gap-1.5 font-bold text-stone-800 hover:opacity-75 transition"
          >
            <span>{data.profile.freelanceStatus}</span>
            <span
              className="text-base leading-none font-bold"
              style={{ color: currentAura.primary }}
            >
              +
            </span>
          </button>
        </div>
      </div>

      {/* Editorial Credits Sub-Header */}
      <div className="gsap-reveal relative z-20 hidden lg:grid grid-cols-4 gap-4 pt-2.5 text-[10px] tracking-[0.26em] uppercase font-semibold text-stone-500">
        <div>BCA • SVSD COLLEGE BHATOLI</div>
        <div className="text-center">MCA • GOVT. PG COLLEGE UNA</div>
        <div className="text-center">FULL-STACK & UI/UX CRAFT</div>
        <div className="text-right">MOUNTAIN SOUL & SARTORIAL EYE</div>
      </div>

      {/* MAIN HERO STAGE: Giant Pastel-Editorial Typography + Center Portrait Arch + Left/Right Columns */}
      <div className="relative flex-1 flex items-center justify-center my-2">
        {/* LAYER 1: MASSIVE BACKGROUND "SUHANI" WATERMARK TEXT */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center overflow-hidden z-0"
          style={{
            transform: `translate3d(${mousePos.x * -16}px, calc(-52% + ${
              mousePos.y * -8
            }px), 0)`
          }}
        >
          <h1
            className="font-display uppercase tracking-[-0.02em] leading-[0.8] text-center select-none whitespace-nowrap"
            style={{
              fontSize: "clamp(4.8rem, 20vw, 20.5rem)",
              background: `linear-gradient(180deg, ${currentAura.primary}38 0%, ${currentAura.secondary}24 55%, rgba(250,247,242,0.05) 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            PORTFOLIO
          </h1>
        </div>

        {/* LAYER 2: SOFT ROTATING HALO RING & ALPINE CREST BEHIND PORTRAIT */}
        <div
          className="pointer-events-none absolute z-10 w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] lg:w-[430px] lg:h-[430px] rounded-full border border-stone-300/80 shadow-[0_20px_70px_rgba(217,107,94,0.15)]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(244,220,214,0.45) 52%, rgba(220,232,226,0.25) 75%, transparent 100%)",
            transform: `translate3d(${mousePos.x * 8}px, ${mousePos.y * 8}px, 0)`
          }}
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-white/90 border border-stone-200 shadow-sm text-[10px] font-display tracking-[0.25em] text-stone-700">
            ✦ EDITION &apos;26 ✦
          </div>
        </div>

        {/* LAYER 3: CENTRAL PORTRAIT ARCH CUTOUT */}
        <div
          className="relative z-10 flex justify-center items-end h-[320px] sm:h-[420px] lg:h-[500px] w-full max-w-[460px] mx-auto pointer-events-none"
          style={{
            transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 6}px, 0)`
          }}
        >
          <div className="relative w-full h-full flex items-end justify-center">
            <img
              src={portraitSrc}
              alt={data.profile.fullName}
              onError={() => setImgError(true)}
              className="h-full w-auto max-w-full object-cover object-top transition-all duration-700 rounded-t-[140px] drop-shadow-[0_22px_35px_rgba(24,22,21,0.14)]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 78%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, black 78%, transparent 100%)"
              }}
            />
          </div>
        </div>

        {/* LAYER 4: FOREGROUND LEFT & RIGHT EDITORIAL COLUMNS */}
        <div className="relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-40 sm:pt-48 lg:pt-20">
          {/* LEFT COLUMN: Script Greeting, Name, Attitude Pill, Bio & Primary CTA */}
          <div className="gsap-reveal lg:col-span-5 flex flex-col items-start text-left space-y-3 bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_15px_40px_rgba(24,22,21,0.06)] p-5 sm:p-6 rounded-3xl">
            <div className="flex items-center justify-between w-full">
              <p
                className="font-script italic text-2xl sm:text-3xl tracking-wide"
                style={{ color: currentAura.primary }}
              >
                {data.profile.greeting}
              </p>
              <span className="px-2.5 py-1 rounded-full bg-[#F4DCD6]/70 text-[#9E3E32] text-[10px] font-bold tracking-[0.16em] uppercase">
                ✦ GRACE &amp; EDGE
              </span>
            </div>

            <div className="font-display uppercase text-5xl sm:text-6xl xl:text-[4.6rem] leading-[0.88] tracking-tight text-[#181615]">
              <div>{data.profile.firstName}</div>
              <div
                className="font-script italic font-normal text-4xl sm:text-5xl xl:text-6xl -mt-1"
                style={{ color: currentAura.primary }}
              >
                {data.profile.lastName}
              </div>
            </div>

            {/* Personality Vibe Pills (Mountains, Fashion, Attitude, Full-Stack) */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {data.profile.vibePills.map((pill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-stone-200/90 text-[10px] font-semibold tracking-wider uppercase text-stone-700"
                >
                  {renderVibeIcon(pill.icon)}
                  {pill.label}
                </span>
              ))}
            </div>

            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed pt-1">
              {data.profile.bio}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 w-full">
              <button
                onClick={() =>
                  viewMode === "cinematic"
                    ? goToChapter(2)
                    : document
                        .getElementById("section-projects")
                        ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-white text-xs font-bold tracking-[0.18em] uppercase transition shadow-lg hover:scale-[1.02]"
                style={{ backgroundColor: "#181615" }}
              >
                <span>EXPLORE CREATIONS</span>
                <ArrowUpRight className="w-4 h-4 text-[#F4DCD6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </button>

              <button
                onClick={() =>
                  viewMode === "cinematic"
                    ? goToChapter(1)
                    : document
                        .getElementById("section-story")
                        ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#FAF7F2] hover:bg-stone-200/70 border border-stone-300 text-stone-800 text-xs font-bold tracking-[0.16em] uppercase transition"
              >
                <span>HER STORY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CENTER SPACER FOR PORTRAIT */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* RIGHT COLUMN: Attitude Callout + Pastel Stats Cards */}
          <div className="gsap-reveal lg:col-span-4 flex flex-col items-start lg:items-end justify-between space-y-4">
            {/* Floating Attitude & Aesthetic Badge */}
            <div className="w-full lg:max-w-[290px] bg-white/80 backdrop-blur-md border border-white shadow-[0_12px_35px_rgba(24,22,21,0.06)] rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div
                  className=" flex items-center justify-center w-9 h-9 rounded-full shrink-0 text-white shadow-sm"
                  style={{ backgroundColor: currentAura.primary }}
                >
                  <Crown className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-stone-400 block">
                    SIGNATURE MINDSET
                  </span>
                  <p className="text-xs text-stone-800 font-semibold leading-snug mt-0.5">
                    &ldquo;{data.profile.tagline}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Pastel Bento Stat Cards */}
            <div className="w-full lg:max-w-[290px] space-y-2.5">
              {data.profile.stats.map((stat, idx) => {
                const bgColors = [
                  "bg-[#F9E6E2]/85 border-[#F0C8C0]",
                  "bg-[#DFEFE7]/85 border-[#BFE0D0]",
                  "bg-[#EAE5F9]/85 border-[#D2C7F0]"
                ];
                const textColors = [
                  "text-[#B84A3C]",
                  "text-[#2F634D]",
                  "text-[#58428C]"
                ];
                return (
                  <div
                    key={idx}
                    className={`px-4 py-3 rounded-2xl border backdrop-blur-md flex items-center justify-between transition hover:-translate-y-0.5 shadow-sm ${
                      bgColors[idx % 3]
                    }`}
                  >
                    <span
                      className={`font-display text-3xl sm:text-4xl ${
                        textColors[idx % 3]
                      }`}
                    >
                      {stat.number}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-stone-700 whitespace-pre-line text-right leading-tight">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SOFT PASTEL MARQUEE RIBBON */}
      <div className="relative z-20 mt-4 -mx-4 sm:-mx-8 lg:-mx-14 transform -rotate-[0.8deg] bg-[#181615] text-[#FAF7F2] py-2.5 border-y border-stone-700 shadow-lg overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee items-center gap-8 text-[11px] font-display tracking-[0.26em] uppercase">
          {Array.from({ length: 6 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#F4A99E]" />
                {data.profile.fullName} — FULL-STACK &amp; UI/UX
              </span>
              <span className="text-[#A8D5C2]">✦</span>
              <span>MCA @ GOVT. PG COLLEGE UNA</span>
              <span className="text-[#C8B9F2]">✦</span>
              <span>BCA @ SVSD COLLEGE BHATOLI</span>
              <span className="text-[#F4A99E]">✦</span>
              <span>MOUNTAIN EXPLORER &amp; SARTORIAL SOUL</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );

  /**
   * ============================================================================
   * CHAPTER 02: HER STORY — MOUNTAINS, FASHION & FULL-STACK AMBITION
   * ============================================================================
   */
  const renderStorySection = () => {
    const activeStory = data.storyChapters[activeStoryTab];
    return (
      <section
        id="section-story"
        className="relative w-full min-h-[calc(100vh-4.25rem)] bg-[#FAF7F2] text-[#181615] overflow-hidden flex flex-col justify-between px-4 sm:px-8 lg:px-14 py-8 border-t border-stone-200/80"
      >
        {/* Top Editorial Badges Row */}
        <div className="gsap-reveal relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-stone-300/70 pb-6">
          <div className="lg:col-span-4 flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 bg-[#181615] text-white font-display tracking-[0.2em] text-xs uppercase rounded-full">
              THE PERSONA
            </span>
            <span className="px-3 py-1.5 bg-[#DFEFE7] text-[#2F634D] border border-[#BFE0D0] font-bold tracking-[0.18em] text-[11px] uppercase rounded-full">
              MOUNTAIN LOVER
            </span>
            <span className="px-3 py-1.5 bg-[#F9E6E2] text-[#B84A3C] border border-[#F0C8C0] font-bold tracking-[0.18em] text-[11px] uppercase rounded-full">
              STYLE ICON
            </span>
          </div>

          {/* 3 Pastel Circular Dossier Badges */}
          <div className="lg:col-span-4 flex items-center justify-center gap-4 sm:gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#DFEFE7] text-[#1E4635] border border-[#B6DEC9] flex flex-col items-center justify-center shadow-sm">
              <span className="text-[9px] font-bold tracking-[0.18em] uppercase opacity-75">
                BCA ALUMNA
              </span>
              <span className="font-display text-lg sm:text-xl tracking-wider mt-0.5">
                BHATOLI
              </span>
            </div>

            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#181615] text-white flex flex-col items-center justify-center shadow-lg scale-105">
              <span className="text-[9px] tracking-[0.18em] uppercase text-[#F4A99E]">
                MCA &apos;26
              </span>
              <span className="font-display text-lg sm:text-xl tracking-wider mt-0.5">
                UNA PG
              </span>
            </div>

            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#EAE5F9] text-[#4C3880] border border-[#D2C7F0] flex flex-col items-center justify-center shadow-sm">
              <span className="text-[9px] font-bold tracking-[0.18em] uppercase opacity-75">
                FOCUS
              </span>
              <span className="font-display text-lg sm:text-xl tracking-wider mt-0.5">
                FULL-STACK
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 text-left lg:text-right">
            <p className="font-script italic text-base sm:text-lg text-stone-700 max-w-xs lg:ml-auto leading-snug">
              &ldquo;{data.profile.attitudeQuote}&rdquo;
            </p>
          </div>
        </div>

        {/* Kinetic Headline + Interactive 3-Facet Switcher */}
        <div className="gsap-reveal relative z-10 my-4 border-b border-stone-300/70 pb-5">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-3 sm:gap-4 flex-wrap">
              <span className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.88] tracking-tight uppercase text-[#181615]">
                THE WORLD OF
              </span>
              <span
                className="font-script italic text-4xl sm:text-6xl lg:text-7xl"
                style={{ color: currentAura.primary }}
              >
                Suhani Dogra
              </span>
            </div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-stone-500">
              3 FACETS // EXPLORE BELOW
            </span>
          </div>

          {/* 3 Interactive Persona Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-5 mt-3">
            {data.storyChapters.map((chap, idx) => {
              const isActive = activeStoryTab === idx;
              return (
                <button
                  key={chap.id}
                  onClick={() => {
                    setActiveStoryTab(idx);
                    playUiSound("click");
                  }}
                  className={`text-left group transition-all p-4 rounded-2xl border ${
                    isActive
                      ? "bg-[#181615] text-white border-[#181615] shadow-md -translate-y-0.5"
                      : "bg-white hover:bg-stone-100/80 text-stone-800 border-stone-200/90"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold tracking-[0.2em]">
                    <span style={{ color: isActive ? "#F4A99E" : chap.accent }}>
                      {chap.id} // {chap.tag}
                    </span>
                    <span className="text-[10px] opacity-70">{chap.year}</span>
                  </div>
                  <div className="font-display text-lg sm:text-xl tracking-wide mt-1.5 uppercase">
                    {chap.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Editorial Stage */}
        <div className="gsap-reveal relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center my-auto py-2">
          {/* Left Column: Active Story Narrative */}
          <div
            className={`lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-gradient-to-br ${activeStory.bgTint} border border-white shadow-sm space-y-4`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 text-[11px] font-bold tracking-[0.2em] uppercase shadow-sm"
              style={{ color: activeStory.accent }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {activeStory.tag}
            </div>

            <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#181615]">
              {activeStory.title}
            </h3>

            <blockquote className="font-script italic text-lg sm:text-xl text-stone-800 border-l-2 pl-3.5"
              style={{ borderColor: activeStory.accent }}
            >
              &ldquo;{activeStory.quote}&rdquo;
            </blockquote>

            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {activeStory.body}
            </p>

            <div className="pt-3 flex items-center justify-between border-t border-stone-300/60">
              <span className="text-[11px] font-bold uppercase tracking-widest text-stone-500">
                CHAPTER {activeStory.id} OF 03
              </span>
              <button
                onClick={() =>
                  setActiveStoryTab((prev) => (prev + 1) % data.storyChapters.length)
                }
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#181615] hover:opacity-70 transition"
              >
                <span>NEXT FACET</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Column: Pastel Couture Monolith Dossier Card */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="w-full max-w-[320px] rounded-[28px] bg-white border border-stone-200/90 p-5 shadow-[0_20px_50px_rgba(24,22,21,0.08)] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase pb-3 border-b border-stone-200">
                <span>PROFILE DOSSIER</span>
                <span className="text-[#3F6A58] flex items-center gap-1">
                  ● VERIFIED
                </span>
              </div>

              <div className="my-4 text-center">
                <div className="w-20 h-20 rounded-full mx-auto overflow-hidden border-2 border-[#F4DCD6] shadow-md mb-2.5 bg-[#FAF7F2]">
                  <img
                    src={portraitSrc}
                    alt={data.profile.fullName}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="font-display text-2xl tracking-wider uppercase text-[#181615]">
                  {data.profile.fullName}
                </div>
                <div className="text-[10px] font-bold tracking-[0.22em] text-stone-500 uppercase mt-0.5">
                  UNA • HIMACHAL PRADESH
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 my-2">
                <div className="bg-[#FAF7F2] border border-stone-200/80 rounded-xl p-2.5">
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block">
                    CURRENT
                  </span>
                  <span className="font-display text-sm text-[#181615]">
                    MCA 1ST SEM
                  </span>
                </div>
                <div className="bg-[#FAF7F2] border border-stone-200/80 rounded-xl p-2.5">
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block">
                    GRADUATED
                  </span>
                  <span className="font-display text-sm text-[#181615]">
                    BCA BHATOLI
                  </span>
                </div>
                <div className="bg-[#DFEFE7]/60 border border-[#BFE0D0] rounded-xl p-2.5">
                  <span className="text-[9px] font-bold text-[#2F634D] uppercase tracking-widest block">
                    ESCAPE
                  </span>
                  <span className="font-display text-sm text-[#1E4635]">
                    MOUNTAINS
                  </span>
                </div>
                <div className="bg-[#F9E6E2]/60 border border-[#F0C8C0] rounded-xl p-2.5">
                  <span className="text-[9px] font-bold text-[#B84A3C] uppercase tracking-widest block">
                    AESTHETIC
                  </span>
                  <span className="font-display text-sm text-[#9E3E32]">
                    NEW OUTFITS
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsContactModalOpen(true)}
                className="mt-3 w-full py-2.5 rounded-xl bg-[#181615] hover:bg-stone-800 text-white font-display tracking-[0.2em] text-xs uppercase transition"
              >
                SAY HELLO TO SUHANI
              </button>
            </div>
          </div>

          {/* Right Column: Mountain & Fashion Moodboard Cards */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-3xl bg-white border border-stone-200/90 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] uppercase text-[#3F6A58]">
                  <Compass className="w-4 h-4" />
                  EXPLORER &amp; AESTHETE
                </span>
                <Heart className="w-4 h-4 text-[#D96B5E]" />
              </div>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Whether it&apos;s discovering a quiet viewpoint in the mountains,
                styling a fresh wardrobe piece, or debugging a full-stack database
                query—everything is done with grace and high standards.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative rounded-2xl overflow-hidden border border-stone-200 aspect-[4/3] group">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80"
                  alt="Himachal Mountains"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3 flex flex-col justify-end">
                  <span className="text-[9px] font-bold tracking-widest uppercase text-[#A8D5C2]">
                    PASSION 01
                  </span>
                  <span className="font-display text-sm text-white uppercase tracking-wider">
                    MOUNTAIN TRAILS
                  </span>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-stone-200 aspect-[4/3] group">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"
                  alt="Fashion Lookbook"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3 flex flex-col justify-end">
                  <span className="text-[9px] font-bold tracking-widest uppercase text-[#F4A99E]">
                    PASSION 02
                  </span>
                  <span className="font-display text-sm text-white uppercase tracking-wider">
                    STYLE &amp; VOGUE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  /**
   * ============================================================================
   * CHAPTER 03: SELECTED PROJECTS (PASTEL EDITORIAL SHOWCASE CARDS)
   * ============================================================================
   */
  const renderProjectsSection = () => (
    <section
      id="section-projects"
      className="relative w-full min-h-[calc(100vh-4.25rem)] bg-[#FAF7F2] text-[#181615] flex flex-col justify-center px-4 sm:px-8 lg:px-14 py-10 border-t border-stone-200/80"
    >
      {/* Header Row */}
      <div className="gsap-reveal flex flex-wrap items-center justify-between gap-4 mb-7">
        <div>
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C85A48] block">
            CURATED ARCHIVE // 01 — 04
          </span>
          <h2 className="font-display text-3xl sm:text-5xl tracking-tight uppercase text-[#181615]">
            SELECTED WORKS
          </h2>
        </div>

        <div className="h-[1px] flex-1 bg-stone-300 mx-4 hidden md:block" />

        <button
          onClick={() => setSelectedSkill(null)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-stone-300 text-xs font-bold tracking-[0.18em] uppercase text-stone-800 hover:bg-[#181615] hover:text-white transition shadow-sm"
        >
          <span>
            {selectedSkill ? `FILTER: ${selectedSkill} (RESET)` : "ALL PROJECTS"}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3-Column Editorial Cards */}
      <div className="gsap-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.projects.slice(0, 3).map((project) => {
          const isHighlighted =
            !selectedSkill || project.tech.includes(selectedSkill);

          return (
            <div
              key={project.id}
              onClick={() => {
                setSelectedProject(project);
                playUiSound("click");
              }}
              className={`group cursor-pointer flex flex-col justify-between rounded-3xl bg-white border transition-all duration-500 overflow-hidden ${
                isHighlighted
                  ? "border-stone-200/90 hover:border-stone-400 shadow-[0_12px_35px_rgba(24,22,21,0.06)] hover:-translate-y-1.5"
                  : "opacity-40 border-stone-200"
              }`}
            >
              {/* Top Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                {/* Floating Pastel Category Pill */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase shadow-sm"
                    style={{
                      backgroundColor: project.pillBg,
                      color: "#181615"
                    }}
                  >
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-stone-800">
                    {project.year}
                  </span>
                </div>

                {/* Bottom Headline Overlay */}
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <p className="font-display text-lg sm:text-xl uppercase tracking-wide text-white leading-tight drop-shadow max-w-[80%]">
                    {project.headline}
                  </p>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[#181615] text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
                    VIEW
                  </span>
                </div>
              </div>

              {/* Card Footer Metadata */}
              <div className="p-5 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3.5">
                  <span
                    className="font-display text-4xl sm:text-5xl leading-none"
                    style={{ color: project.accent }}
                  >
                    {project.id}
                  </span>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl tracking-wide uppercase text-[#181615]">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-[#FAF7F2] text-stone-600 border border-stone-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-full border border-stone-300 group-hover:bg-[#181615] group-hover:border-[#181615] flex items-center justify-center transition">
                  <ArrowUpRight className="w-4 h-4 text-stone-700 group-hover:text-white transition" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 04 Featured Pastel Banner Row */}
      {data.projects[3] && (
        <div
          onClick={() => {
            setSelectedProject(data.projects[3]);
            playUiSound("click");
          }}
          className="gsap-reveal mt-6 cursor-pointer group rounded-3xl bg-gradient-to-r from-[#F9E6E2]/70 via-[#DFEFE7]/70 to-[#EAE5F9]/70 border border-stone-200/90 hover:border-stone-400 p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 transition shadow-sm"
        >
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl sm:text-5xl text-[#6E56A6]">
              {data.projects[3].id}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-[#181615]">
                  {data.projects[3].title}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-stone-300 text-[#6E56A6] text-[10px] font-bold tracking-widest uppercase">
                  UI/UX &amp; DESIGN TOKENS
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl">
                {data.projects[3].summary}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#181615] text-white text-xs font-bold tracking-widest uppercase group-hover:scale-105 transition self-end lg:self-center shrink-0">
            <span>OPEN CASE STUDY</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      )}
    </section>
  );

  /**
   * ============================================================================
   * CHAPTER 04: EDUCATION (PG COLLEGE UNA & SVSD BHATOLI) + SKILLS + PROCESS
   * ============================================================================
   */
  const renderArsenalSection = () => (
    <section
      id="section-arsenal"
      className="relative w-full min-h-[calc(100vh-4.25rem)] bg-[#FAF7F2] text-[#181615] flex flex-col justify-center px-4 sm:px-8 lg:px-14 py-10 border-t border-stone-200/80"
    >
      <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* COLUMN 1 (5 Cols): ACADEMIC JOURNEY & FULL-STACK SKILLS */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-7 shadow-[0_12px_35px_rgba(24,22,21,0.04)]">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <h2 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-[#181615]">
                EDUCATION &amp; SKILLS
              </h2>
              <GraduationCap className="w-6 h-6 text-[#C85A48]" />
            </div>

            {/* Education Timeline Cards */}
            <div className="mt-5 space-y-3.5">
              {data.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#FAF7F2] border border-stone-200/80 hover:border-stone-300 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DFEFE7] text-[#2F634D] text-[9px] font-bold tracking-[0.18em] uppercase">
                      {edu.badge}
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#C85A48]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="font-bold text-sm sm:text-base text-[#181615] mt-1.5">
                    {edu.degree}
                  </div>
                  <div className="text-xs font-semibold text-stone-600 mt-0.5">
                    {edu.institution}
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    {edu.highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Skill Pills */}
          <div className="mt-6 pt-5 border-t border-stone-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#3F6A58]">
                TECHNICAL ARSENAL
              </h3>
              <span className="text-[10px] tracking-widest uppercase text-stone-400">
                CLICK TO FILTER WORKS
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {data.skills.map((skill) => {
                const isSelected = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    onClick={() => {
                      setSelectedSkill(isSelected ? null : skill);
                      playUiSound("click");
                    }}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase border transition ${
                      isSelected
                        ? "bg-[#181615] text-white border-[#181615] shadow-md"
                        : "bg-[#FAF7F2] text-stone-700 border-stone-200/90 hover:border-stone-400"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* COLUMN 2 (4 Cols): CREATIVE & FULL-STACK WORKFLOW */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-7 shadow-[0_12px_35px_rgba(24,22,21,0.04)]">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-[#181615] pb-4 border-b border-stone-200">
              CREATIVE PROCESS
            </h2>

            <div className="mt-5 relative space-y-4">
              {data.process.map((proc) => {
                const isActive = activeProcessStep === proc.step;
                return (
                  <div
                    key={proc.step}
                    onClick={() => {
                      setActiveProcessStep(proc.step);
                      playUiSound("click");
                    }}
                    className={`cursor-pointer relative flex items-start gap-3.5 p-3 rounded-2xl border transition ${
                      isActive
                        ? "bg-[#FAF7F2] border-stone-300 shadow-sm"
                        : "border-transparent hover:bg-stone-50"
                    }`}
                  >
                    <span
                      className="font-display text-2xl sm:text-3xl w-7 shrink-0 leading-none pt-1"
                      style={{ color: proc.color }}
                    >
                      {proc.step}
                    </span>

                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white shadow-sm transition"
                      style={{
                        backgroundColor: isActive ? proc.color : "#181615"
                      }}
                    >
                      {renderProcessIcon(proc.icon)}
                    </div>

                    <div className="flex-1">
                      <h4 className="font-display text-sm sm:text-base tracking-[0.12em] uppercase text-[#181615]">
                        {proc.title}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed mt-0.5">
                        {proc.desc}
                      </p>
                      {isActive && (
                        <div className="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-white border border-stone-200 text-[10px] font-semibold text-stone-700 tracking-wider uppercase">
                          ✦ {proc.deliverable}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* COLUMN 3 (3 Cols): SOFT PASTEL COUTURE QUOTE MONOLITH */}
        <div
          className="lg:col-span-3 relative rounded-3xl overflow-hidden p-7 flex flex-col justify-between border border-[#E8C5B8] shadow-[0_20px_50px_rgba(217,107,94,0.12)]"
          style={{
            background:
              "linear-gradient(155deg, #F9E6E2 0%, #F5EBE6 48%, #DFEFE7 100%)"
          }}
        >
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[#B84A3C] text-[10px] font-bold tracking-[0.2em] uppercase">
              <Star className="w-3 h-3 fill-current" />
              SUHANI&apos;S CREDO
            </div>

            <div className="font-display text-6xl text-[#D96B5E] leading-none select-none mt-4">
              &ldquo;
            </div>

            <blockquote className="font-script italic text-xl sm:text-2xl text-[#181615] leading-snug -mt-2">
              Elegance is when the inside of the code is as beautiful as the
              outside of the interface.
            </blockquote>

            <p className="text-xs text-stone-600 mt-4 leading-relaxed">
              Inspired by mountain stillness, high-fashion sensibilities, and a
              drive to build full-stack digital products with zero compromise.
            </p>

            <div className="mt-6 font-script italic text-3xl text-[#B84A3C] tracking-wide">
              {data.profile.signature}
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-stone-300/70 mt-6">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-stone-700">
              READY TO BUILD SOMETHING ICONIC?
            </p>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="mt-3 w-full py-2.5 rounded-full bg-[#181615] hover:bg-stone-800 text-white text-xs font-bold tracking-[0.18em] uppercase transition"
            >
              + START A CONVERSATION
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  /**
   * ============================================================================
   * CHAPTER 05: CONNECT WITH SUHANI + 3D PASTEL MACBOOK & CERAMIC CUP MOCKUP
   * ============================================================================
   */
  const renderContactSection = () => (
    <section
      id="section-contact"
      className="relative w-full min-h-[calc(100vh-4.25rem)] bg-[#FAF7F2] text-[#181615] flex flex-col justify-between px-4 sm:px-8 lg:px-14 py-10 border-t border-stone-200/80 overflow-hidden"
    >
      <div className="gsap-reveal my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* LEFT COLUMN (4 Cols): Editorial Callout */}
        <div className="lg:col-span-4 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DFEFE7] text-[#2F634D] text-[10px] font-bold tracking-[0.2em] uppercase">
            <Mountain className="w-3.5 h-3.5" />
            HIMACHAL TO WORLDWIDE
          </span>

          <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.92] tracking-tight text-[#181615]">
            LET&apos;S CREATE
            <br />
            <span
              className="font-script italic font-normal capitalize"
              style={{ color: currentAura.primary }}
            >
              Together.
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-sm">
            Whether it&apos;s a full-stack web application, an editorial fashion
            lookbook, or a creative frontend collaboration—let&apos;s bring it to
            life with class.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsContactModalOpen(true);
                playUiSound("click");
              }}
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#181615] text-white text-xs font-bold tracking-[0.2em] uppercase shadow-lg hover:scale-[1.02] transition"
            >
              <span>SEND A PROJECT NOTE</span>
              <ArrowUpRight className="w-4 h-4 text-[#F4A99E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </button>
          </div>
        </div>

        {/* CENTER COLUMN (4 Cols): Interactive Copy Contact Cards */}
        <div className="lg:col-span-4 space-y-2.5">
          {[
            {
              label: "Email",
              value: data.profile.contact.email,
              bg: "bg-[#F9E6E2]/75",
              icon: <Mail className="w-4 h-4 text-[#B84A3C]" />
            },
            {
              label: "Portfolio",
              value: data.profile.contact.website,
              bg: "bg-[#DFEFE7]/75",
              icon: <Globe className="w-4 h-4 text-[#2F634D]" />
            },
            {
              label: "Academic Base",
              value: "Govt. PG College, Una (MCA)",
              bg: "bg-[#EAE5F9]/75",
              icon: <GraduationCap className="w-4 h-4 text-[#58428C]" />
            },
            {
              label: "Home State",
              value: data.profile.contact.location,
              bg: "bg-[#F7EBDF]/75",
              icon: <MapPin className="w-4 h-4 text-[#9C6334]" />
            }
          ].map((item) => (
            <div
              key={item.label}
              onClick={() => copyToClipboard(item.value, item.label)}
              className="p-3.5 rounded-2xl bg-white border border-stone-200/90 hover:border-stone-400 flex items-center justify-between gap-4 cursor-pointer group transition shadow-sm"
              title="Click to copy"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center shrink-0`}
                >
                  {item.icon}
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-400 block">
                    {item.label}
                  </span>
                  <span className="text-xs sm:text-sm text-[#181615] font-semibold">
                    {item.value}
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 group-hover:text-[#181615] transition flex items-center gap-1">
                {copiedField === item.label ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">COPIED</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" />
                )}
              </span>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN (4 Cols): 3D Interactive Laptop Mockup + Pastel Ceramic Mug */}
        <div className="lg:col-span-4 flex items-center justify-center">
          <div
            className="relative w-full max-w-[420px] pt-4 pb-8 px-4 transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${
                mousePos.x * -6
              }deg) rotateX(${mousePos.y * 4}deg)`
            }}
          >
            {/* Pastel Glow Behind Laptop */}
            <div className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-[#F4DCD6] via-[#DCE8E2] to-[#E4DFF8] blur-2xl rounded-full opacity-80" />

            {/* Silver/Champagne MacBook Screen Bezel */}
            <div className="relative mx-auto w-[88%] aspect-[16/10] rounded-t-2xl bg-[#181615] border-2 border-stone-300 p-2 shadow-2xl overflow-hidden">
              <div className="relative w-full h-full rounded-xl bg-[#FAF7F2] overflow-hidden border border-stone-200 p-4 flex flex-col justify-between">
                <img
                  src={data.profile.laptopScreenUrl}
                  alt="Mountain Studio Preview"
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FAF7F2] via-[#FAF7F2]/85 to-transparent" />

                <div className="relative z-10 flex items-center justify-between text-[8px] font-bold tracking-[0.2em] text-stone-600 uppercase">
                  <span className="text-[#C85A48]">SUHANI ✦ STUDIO</span>
                  <span>HIMACHAL EDITION</span>
                </div>

                <div className="relative z-10 my-auto">
                  <div className="font-display text-xl sm:text-2xl leading-none uppercase text-[#181615] tracking-wide">
                    FULL-STACK CRAFT
                    <br />
                    <span className="font-script italic font-normal text-[#3F6A58] capitalize">
                      Mountain Soul &amp; Style
                    </span>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <button
                    onClick={() => setIsContactModalOpen(true)}
                    className="px-3 py-1 rounded-full bg-[#181615] text-white text-[8px] font-bold tracking-widest uppercase"
                  >
                    COLLABORATE
                  </button>
                  <span className="font-display text-xs text-stone-500">
                    SD // 2026
                  </span>
                </div>
              </div>
            </div>

            {/* Champagne Laptop Base */}
            <div className="relative mx-auto w-[98%] h-3.5 bg-gradient-to-b from-stone-200 via-stone-300 to-stone-400 rounded-b-xl shadow-[0_18px_30px_rgba(24,22,21,0.18)]">
              <div className="mx-auto w-16 h-1 bg-stone-400 rounded-b" />
            </div>

            {/* Pastel Blush Ceramic Coffee/Matcha Mug with "S" Monogram */}
            <div className="absolute left-1 bottom-3 w-14 h-16 rounded-b-2xl rounded-t-md bg-gradient-to-br from-[#F9E6E2] via-[#F2D0C9] to-[#E6B8AF] border border-white shadow-xl flex items-center justify-center">
              <div className="absolute -left-2.5 top-3 w-3 h-9 rounded-l-full border-2 border-[#E6B8AF]" />
              <span className="font-script italic font-bold text-xl text-[#9E3E32]">
                S
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="pt-6 border-t border-stone-300/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.18em] uppercase text-stone-500">
        <div>
          © {new Date().getFullYear()} {data.profile.fullName} • CRAFTED WITH
          GRACE &amp; ATTITUDE
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={() =>
              viewMode === "cinematic"
                ? goToChapter(0)
                : window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="text-stone-800 hover:text-[#C85A48] transition flex items-center gap-1 font-bold"
          >
            <span>BACK TO TOP</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="min-h-screen font-sans antialiased selection:bg-[#F4DCD6] selection:text-[#181615] relative overflow-x-hidden transition-colors duration-700"
      style={{ backgroundColor: currentAura.bg, color: "#181615" }}
    >
      {/* Google Fonts & Comprehensive Responsive Media Queries */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@0,600;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .font-display {
          font-family: 'Anton', Impact, sans-serif;
        }
        .font-script {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }

        /* Responsive Media Queries for Mobile, Tablet & Ultra-Wide Screens */
        @media (max-width: 640px) {
          .hero-section {
            padding-top: 0.75rem;
            padding-bottom: 4.5rem;
          }
        }
        @media (min-width: 641px) and (max-width: 1023px) {
          .hero-section {
            padding-bottom: 3.5rem;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>

      {/* Custom GSAP Magnetic Cursor Follower (Desktop Only) */}
      <div
        ref={cursorRingRef}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:flex items-center justify-center w-10 h-10 rounded-full border border-[#D96B5E]/60 bg-[#F4DCD6]/15 backdrop-blur-[1px]"
      />
      <div
        ref={cursorDotRef}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block w-2 h-2 rounded-full bg-[#181615]"
      />

      {/* ============================================================================
          TOP EDITORIAL NAVIGATION BAR + PASTEL AURA SWITCHER
      ============================================================================ */}
      <header className="sticky top-0 z-40 h-[4.25rem] px-4 sm:px-8 lg:px-14 flex items-center justify-between border-b border-stone-200/90 bg-[#FAF7F2]/85 backdrop-blur-md transition-colors duration-500">
        {/* Brand Logo */}
        <div
          onClick={() =>
            viewMode === "cinematic"
              ? goToChapter(0)
              : window.scrollTo({ top: 0, behavior: "smooth" })
          }
          className="cursor-pointer flex items-center gap-2"
        >
          <span className="font-display text-xl sm:text-2xl tracking-wider uppercase text-[#181615]">
            {data.profile.firstName}
          </span>
          <span
            className="px-2 py-0.5 rounded-full text-white text-[10px] font-bold tracking-widest uppercase"
            style={{ backgroundColor: currentAura.primary }}
          >
            ✦
          </span>
          <span className="font-script italic text-xl sm:text-2xl text-stone-700">
            Studio
          </span>
        </div>

        {/* Center Chapter Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6 text-[11px] font-bold tracking-[0.2em] uppercase">
          {CHAPTERS.map((chap) => {
            const isActive =
              viewMode === "cinematic" && activeChapter === chap.index;
            return (
              <button
                key={chap.id}
                onClick={() => {
                  if (viewMode === "cinematic") {
                    goToChapter(chap.index);
                  } else {
                    document
                      .getElementById(`section-${chap.id}`)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`relative py-1 transition flex items-center gap-1.5 ${
                  isActive
                    ? "text-[#181615]"
                    : "text-stone-400 hover:text-stone-800"
                }`}
              >
                <span
                  className="text-[10px]"
                  style={{ color: isActive ? chap.accent : undefined }}
                >
                  {chap.number}
                </span>
                <span>{chap.label}</span>
                {isActive && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: chap.accent }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Pastel Aura Switcher, Mode Toggle & Sound */}
        <div className="flex items-center gap-2">
          {/* Pastel Aura Theme Switcher */}
          <button
            onClick={() => {
              setAuraIndex((prev) => (prev + 1) % AURA_THEMES.length);
              playUiSound("click");
            }}
            className="px-3 py-1.5 rounded-full bg-white border border-stone-300 text-[10px] font-bold tracking-[0.16em] uppercase text-stone-700 hover:border-stone-500 transition flex items-center gap-2 shadow-sm"
            title="Switch Soft Pastel Color Aura"
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: currentAura.primary }}
            />
            <span className="hidden md:inline">{currentAura.name}</span>
          </button>

          {/* Slide Deck vs Full Scroll Toggle */}
          <button
            onClick={() => {
              setViewMode((prev) =>
                prev === "cinematic" ? "scroll" : "cinematic"
              );
              playUiSound("click");
            }}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase border transition flex items-center gap-1.5 ${
              viewMode === "cinematic"
                ? "bg-[#181615] text-white border-[#181615]"
                : "bg-white text-stone-800 border-stone-300"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {viewMode === "cinematic" ? "SLIDE MODE" : "SCROLL MODE"}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="p-2 rounded-full bg-white border border-stone-300 hover:border-stone-500 transition"
            title="Toggle Soft UI Chimes"
          >
            {soundEnabled ? (
              <Volume2
                className="w-4 h-4"
                style={{ color: currentAura.primary }}
              />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-400" />
            )}
          </button>
        </div>
      </header>

      {/* ============================================================================
          PASTEL SILK CURTAIN TRANSITION OVERLAY
      ============================================================================ */}
      <div
        className={`pointer-events-none fixed inset-0 z-50 flex flex-col justify-center items-center transition-all duration-500 ${
          isTransitioning
            ? "opacity-100 translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-full"
        }`}
      >
        <div className="absolute inset-0 bg-[#FAF7F2]/90 backdrop-blur-md" />
        <div className="relative z-10 w-[120vw] bg-[#181615] text-[#FAF7F2] py-5 transform -rotate-2 border-y-2 border-[#F4DCD6] shadow-2xl flex items-center justify-center">
          <div className="font-display text-3xl sm:text-5xl tracking-[0.22em] uppercase flex items-center gap-5">
            <span className="text-[#F4A99E]">
              CHAPTER {CHAPTERS[activeChapter]?.number}
            </span>
            <span className="font-script italic font-normal text-3xl sm:text-5xl text-[#DCE8E2]">
              ✦
            </span>
            <span>{CHAPTERS[activeChapter]?.label}</span>
          </div>
        </div>
      </div>

      {/* ============================================================================
          MAIN VIEWPORT RENDERER
      ============================================================================ */}
      {viewMode === "cinematic" ? (
        <main
          ref={slideContentRef}
          className="relative w-full h-[calc(100vh-4.25rem)] overflow-y-auto overflow-x-hidden scroll-smooth"
        >
          <div
            className={`transition-all duration-500 ${
              isTransitioning
                ? transitionDirection === "next"
                  ? "opacity-0 scale-[0.98] -translate-y-4"
                  : "opacity-0 scale-[0.98] translate-y-4"
                : "opacity-100 scale-100 translate-y-0"
            }`}
          >
            {activeChapter === 0 && renderHeroSection()}
            {activeChapter === 1 && renderStorySection()}
            {activeChapter === 2 && renderProjectsSection()}
            {activeChapter === 3 && renderArsenalSection()}
            {activeChapter === 4 && renderContactSection()}
          </div>

          {/* Floating Bottom Chapter Dock */}
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-stone-300 shadow-[0_10px_30px_rgba(24,22,21,0.12)]">
            <button
              onClick={() => goToChapter(activeChapter - 1)}
              disabled={activeChapter === 0}
              className="p-1.5 rounded-full text-stone-800 disabled:opacity-30 hover:bg-stone-200 transition"
              title="Previous Chapter"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              {CHAPTERS.map((chap) => (
                <button
                  key={chap.id}
                  onClick={() => goToChapter(chap.index)}
                  className={`h-2 rounded-full transition-all ${
                    activeChapter === chap.index
                      ? "w-7"
                      : "w-2 bg-stone-300 hover:bg-stone-400"
                  }`}
                  style={{
                    backgroundColor:
                      activeChapter === chap.index ? chap.accent : undefined
                  }}
                  title={chap.label}
                />
              ))}
            </div>

            <button
              onClick={() => goToChapter(activeChapter + 1)}
              disabled={activeChapter === CHAPTERS.length - 1}
              className="p-1.5 rounded-full text-stone-800 disabled:opacity-30 hover:bg-stone-200 transition"
              title="Next Chapter"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </main>
      ) : (
        <main className="w-full">
          {renderHeroSection()}
          {renderStorySection()}
          {renderProjectsSection()}
          {renderArsenalSection()}
          {renderContactSection()}
        </main>
      )}

      {/* ============================================================================
          MODAL 1: PROJECT CASE STUDY DRAWER
      ============================================================================ */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-4xl rounded-3xl bg-[#FAF7F2] border border-stone-300 text-[#181615] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-white">
              <div className="flex items-center gap-3">
                <span
                  className="font-display text-2xl"
                  style={{ color: selectedProject.accent }}
                >
                  {selectedProject.id}
                </span>
                <span className="font-display text-xl tracking-wider uppercase">
                  {selectedProject.title}
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-stone-100 hover:bg-[#181615] hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-stone-200">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase"
                      style={{
                        backgroundColor: selectedProject.pillBg,
                        color: "#181615"
                      }}
                    >
                      {selectedProject.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-4xl uppercase text-white mt-2">
                      {selectedProject.headline}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <h4 className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#C85A48]">
                      PROJECT OVERVIEW
                    </h4>
                    <p className="text-sm text-stone-700 mt-1 leading-relaxed">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-white border border-stone-200">
                      <h5 className="text-[11px] font-bold tracking-[0.2em] uppercase text-stone-400">
                        THE CHALLENGE
                      </h5>
                      <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-stone-200">
                      <h5 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#3F6A58]">
                        THE SOLUTION
                      </h5>
                      <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block">
                        STUDIO / LAB
                      </span>
                      <span className="text-sm font-bold text-[#181615]">
                        {selectedProject.client}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block">
                        OUTCOME
                      </span>
                      <span className="text-sm font-bold text-[#3F6A58]">
                        {selectedProject.metrics}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block mb-1.5">
                        TECH STACK
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-stone-200 text-[10px] font-bold tracking-wider"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      setIsContactModalOpen(true);
                    }}
                    className="w-full py-3 rounded-full bg-[#181615] hover:bg-stone-800 text-white font-display tracking-[0.18em] text-xs uppercase transition flex items-center justify-center gap-2"
                  >
                    <span>DISCUSS THIS PROJECT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================================
          MODAL 2: COLLABORATION & CONTACT DRAWER
      ============================================================================ */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#FAF7F2] border border-stone-300 text-[#181615] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <div>
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C85A48]">
                  SUHANI DOGRA • STUDIO
                </span>
                <h3 className="font-display text-3xl uppercase tracking-wide mt-0.5">
                  START A CONVERSATION
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsContactModalOpen(false);
                  setFormSubmitted(false);
                }}
                className="p-2 rounded-full bg-white border border-stone-200 hover:bg-[#181615] hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#DFEFE7] border border-[#3F6A58] text-[#2F634D] mx-auto flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="font-display text-2xl uppercase tracking-wider">
                  NOTE RECEIVED WITH GRACE
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto">
                  Thank you, {formState.name || "Friend"}! Suhani will review
                  your message regarding{" "}
                  <span className="text-[#181615] font-bold">
                    {formState.projectType}
                  </span>{" "}
                  and get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setIsContactModalOpen(false);
                    setFormSubmitted(false);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#181615] text-white text-xs font-bold tracking-widest uppercase"
                >
                  BACK TO PORTFOLIO
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                  playUiSound("click");
                }}
                className="space-y-4 mt-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold tracking-widest uppercase text-stone-500 block mb-1">
                      YOUR NAME
                    </label>
                    <input
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs text-[#181615] focus:border-[#181615] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-widest uppercase text-stone-500 block mb-1">
                      YOUR EMAIL
                    </label>
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs text-[#181615] focus:border-[#181615] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-stone-500 block mb-1">
                    COLLABORATION TYPE
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Full-Stack Web Application",
                      "Fashion / Editorial UI",
                      "Travel & Interactive Site",
                      "Internship / Tech Collab"
                    ].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() =>
                          setFormState({ ...formState, projectType: type })
                        }
                        className={`py-2 px-3 rounded-xl text-[11px] font-semibold border text-left transition ${
                          formState.projectType === type
                            ? "bg-[#181615] border-[#181615] text-white"
                            : "bg-white border-stone-200 text-stone-600 hover:border-stone-400"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-stone-500 block mb-1">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Share your project idea, timeline, or collaboration details..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs text-[#181615] focus:border-[#181615] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#181615] hover:bg-stone-800 text-white font-display tracking-[0.2em] text-sm uppercase transition shadow-lg"
                >
                  SEND MESSAGE ⟶
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}