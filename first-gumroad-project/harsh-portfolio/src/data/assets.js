/**
 * Centralized Asset Registry
 * Replace these paths with real files inside /public when ready.
 * Each media entry includes `src: null` or placeholder flags until supplied
 * so components render clean editorial placeholders instead of broken images.
 */

export const ASSETS = {
  brand: {
    logo: "/favicon.svg",
    resumePdf: "/resume.pdf",
    hasResume: false,
  },

  profile: {
    portrait: "/images/profile/harsh-portrait.webp",
    hasPortrait: false,
    alt: "Harsh — Aspiring AI-Enabled Full-Stack Developer",
  },

  videos: {
    heroBackground: "/videos/hero-background.mp4",
    projectDemo: "/videos/project-demo.mp4",
    hasVideos: false,
  },

  backgrounds: {
    heroPoster: "/images/backgrounds/hero-poster.webp",
    hasHeroPoster: false,
  },

  projects: {
    zomatoClone: {
      thumbnail: "/images/projects/zomato-clone.webp",
      hasThumbnail: false,
    },
    yntraEcommerce: {
      thumbnail: "/images/projects/yntra-ecommerce.webp",
      hasThumbnail: false,
    },
    personalPortfolio: {
      thumbnail: "/images/projects/personal-portfolio.webp",
      hasThumbnail: false,
    },
    aiExperimentOne: {
      thumbnail: "/images/projects/ai-experiment-01.webp",
      hasThumbnail: false,
    },
    aiExperimentTwo: {
      thumbnail: "/images/projects/ai-experiment-02.webp",
      hasThumbnail: false,
    },
  },
};
