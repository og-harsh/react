import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

function ProjectItem({ project, onSelect, className = '', imageAspect = 'aspect-[16/10]' }) {
  if (!project) return null

  return (
    <article
      className={`project-card group relative flex flex-col ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        data-cursor="view"
        className="w-full text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C5F467] focus-visible:outline-offset-6"
        aria-label={`View ${project.name} project details`}
      >
        {/* Top Metadata Rail */}
        <div className="mb-3.5 flex items-baseline justify-between gap-4 border-b border-white/[0.1] pb-3">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-xs font-medium tracking-[0.18em] text-[#C5F467] tabular-nums">
              {project.number}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#929292]">
              {project.category}
            </span>
          </div>
          <span className="text-[11px] tracking-[0.16em] text-[#929292] tabular-nums">
            {project.year}
          </span>
        </div>

        {/* Image Frame with Parallax */}
        <div
          className={`project-image-frame relative w-full overflow-hidden border border-white/[0.08] bg-[#171819] ${imageAspect}`}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="project-parallax-img absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover grayscale-[22%] contrast-[1.04] brightness-[0.88] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:grayscale-0 group-hover:brightness-100"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101112]/45 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-60"
            aria-hidden="true"
          />
        </div>

        {/* Editorial Title + Action Row */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-[clamp(1.75rem,3.1vw,2.85rem)] font-medium uppercase leading-none tracking-[-0.03em] text-[#F2F0E9] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
              {project.name}
            </h3>
            <p className="mt-2.5 max-w-[30rem] text-sm leading-[1.6] text-[#929292] transition-colors duration-300 group-hover:text-[#C5C3BC]">
              {project.description}
            </p>
          </div>

          <span className="inline-flex items-center gap-2 border-b border-white/[0.18] pb-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors duration-300 group-hover:border-[#C5F467] group-hover:text-[#C5F467]">
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </div>
      </button>
    </article>
  )
}

export default function Projects({ onSelectProject }) {
  const sectionRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.projects-header-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      })

      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.from(card, {
          y: 48,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        })

        const img = card.querySelector('.project-parallax-img')
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  const [first, second, third, fourth, ...extraProjects] = PROJECTS
  const totalCount = String(PROJECTS.length).padStart(2, '0')

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative w-full bg-[#101112] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <div className="mb-8 flex items-center justify-between border-b border-white/[0.1] pb-5">
            <p className="projects-header-reveal text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
              02 / Selected Projects
            </p>
            <span className="projects-header-reveal text-[11px] uppercase tracking-[0.2em] text-[#929292] tabular-nums">
              01 — {totalCount}
            </span>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="projects-header-reveal font-display font-medium uppercase leading-[0.9] tracking-[-0.042em] text-[#F2F0E9] text-[clamp(2.5rem,6vw,5.4rem)]">
              Featured Works<span className="text-[#C5F467]">.</span>
            </h2>
            <p className="projects-header-reveal max-w-[24rem] text-sm leading-[1.7] text-[#929292]">
              A curated selection of interfaces, digital platforms, and
              creative experiments built with precision and restraint.
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Showcase */}
        <div className="flex flex-col gap-20 md:gap-28 lg:gap-36">
          {/* Row 1: Lead wide left + Editorial side note */}
          {first && (
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <ProjectItem
                project={first}
                onSelect={onSelectProject}
                className="lg:col-span-8"
                imageAspect="aspect-[16/10]"
              />
              <div className="hidden flex-col justify-between border-l border-white/[0.08] pl-8 lg:col-span-4 lg:flex lg:pb-12">
                <span className="font-display text-[7rem] font-light leading-none tracking-[-0.06em] text-stroke-subtle tabular-nums select-none">
                  {first.number}
                </span>
                <p className="mt-8 max-w-[18rem] text-xs uppercase leading-[1.85] tracking-[0.18em] text-[#929292]">
                  Spatial composition, quiet typography, and fluid scroll pacing
                  engineered as one cohesive narrative.
                </p>
              </div>
            </div>
          )}

          {/* Row 2: Tall portrait right + Staggered landscape left */}
          {(second || third) && (
            <div className="grid grid-cols-1 items-start gap-20 lg:grid-cols-12 lg:gap-12">
              {third && (
                <ProjectItem
                  project={third}
                  onSelect={onSelectProject}
                  className="order-2 lg:order-1 lg:col-span-6 lg:mt-44"
                  imageAspect="aspect-[16/10]"
                />
              )}
              {second && (
                <ProjectItem
                  project={second}
                  onSelect={onSelectProject}
                  className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8"
                  imageAspect="aspect-[4/5]"
                />
              )}
            </div>
          )}

          {/* Row 3: Monumental wide right-offset closing plate */}
          {fourth && (
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <div className="hidden flex-col lg:col-span-2 lg:flex lg:pt-12">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5F467]">
                  Index {fourth.number}
                </span>
                <span className="mt-3 text-[11px] leading-[1.7] text-[#929292]">
                  Experimental direction &amp; creative code.
                </span>
              </div>
              <ProjectItem
                project={fourth}
                onSelect={onSelectProject}
                className="lg:col-span-10"
                imageAspect="aspect-[16/10] md:aspect-[21/10]"
              />
            </div>
          )}

          {/* Optional extra projects if buyer adds 5+ items */}
          {extraProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:gap-12">
              {extraProjects.map((proj) => (
                <ProjectItem
                  key={proj.id}
                  project={proj}
                  onSelect={onSelectProject}
                  imageAspect="aspect-[16/10]"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}