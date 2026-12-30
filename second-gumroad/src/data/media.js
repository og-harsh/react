import heroSculpture from '../assets/images/hero-sculpture.jpg';
import philosophyMonolith from '../assets/images/philosophy-monolith.jpg';
import projectNova from '../assets/images/project-nova.jpg';
import projectMonarch from '../assets/images/project-monarch.jpg';
import projectVertex from '../assets/images/project-vertex.jpg';
import projectForma from '../assets/images/project-forma.jpg';
import articleMinimalism from '../assets/images/article-minimalism.jpg';
import articleMotion from '../assets/images/article-motion.jpg';
import articleHuman from '../assets/images/article-human.jpg';

/**
 * Centralized visual asset registry.
 * Replace any import with a CDN/Unsplash URL or local file to swap artwork globally.
 */
export const MEDIA = {
  heroSculpture,
  philosophyMonolith,
  projects: {
    nova: projectNova,
    monarch: projectMonarch,
    vertex: projectVertex,
    forma: projectForma,
  },
  articles: {
    minimalism: articleMinimalism,
    motion: articleMotion,
    human: articleHuman,
  },
};
