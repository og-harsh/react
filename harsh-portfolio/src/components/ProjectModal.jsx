import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { PROJECTS } from '../data/projects'

export default function ProjectModal({ project, onClose, onSelectProject, onOpenContact }) {
  const lenis = useLenis()

  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    lenis?.stop()

    const handleShift = (delta) => {
      if (PROJECTS.length <= 1) return
      const idx = PROJECTS.findIndex((p) => p.id === project.id)
      const next = PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length]
      onSelectProject(next)
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') handleShift(1)
      if (e.key === 'ArrowLeft') handleShift(-1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, onSelectProject, lenis])

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null
  const totalFormatted = String(PROJECTS.length).padStart(2, '0')
  const hasExternalLiveUrl =
    project?.liveUrl && /^https?:\/\//i.test(project.liveUrl)

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study preview`}
        >
          <motion.div
            key={project.id}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-[820px] flex-col overflow-y-auto border-l border-white/[0.12] bg-[#101112]"
            data-lenis-prevent
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.1] bg-[#101112]/90 px-6 py-5 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
                <span className="font-medium text-[#C5F467] tabular-nums">
                  {project.number} / {totalFormatted}
                </span>
                <span className="h-3 w-[1px] bg-white/15" />
                <span className="text-[#929292]">Case Study</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 border border-white/[0.14] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
                aria-label="Close project preview"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col px-6 py-8 md:px-10 md:py-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">
                {project.category} · {project.year}
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.5rem)] font-medium uppercase leading-[0.92] tracking-[-0.04em] text-[#F2F0E9]">
                {project.name}
                <span className="text-[#C5F467]">.</span>
              </h2>

              <div className="mt-8 aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#171819]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-8 text-base leading-[1.78] text-[#D8D5CD] sm:text-lg">
                {project.overview}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.1] pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5F467]">
                    Role
                  </h3>
                  <p className="text-sm text-[#F2F0E9]">{project.role}</p>

                  <h3 className="mb-3 mt-7 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5F467]">
                    Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="border border-white/[0.12] bg-[#171819] px-3 py-1.5 text-[11px] text-[#D8D5CD]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5F467]">
                    Key Focus
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-[1.55] text-[#929292]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C5F467]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/[0.1] pt-8">
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onOpenContact()
                  }}
                  className="group inline-flex items-center gap-2.5 bg-[#C5F467] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#101112] transition-colors hover:bg-[#F2F0E9]"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {hasExternalLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 border border-white/[0.16] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Bottom Project Switcher */}
            {PROJECTS.length > 1 && (
              <div className="grid grid-cols-2 border-t border-white/[0.1] bg-[#171819]">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group flex items-center gap-3 border-r border-white/[0.1] px-6 py-5 text-left transition-colors hover:bg-[#202122] md:px-10"
                >
                  <ArrowLeft className="h-4 w-4 text-[#929292] transition-transform group-hover:-translate-x-1 group-hover:text-[#C5F467]" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      Previous
                    </span>
                    <span className="font-display text-sm font-medium uppercase tracking-[0.04em] text-[#F2F0E9]">
                      {prevProject?.name}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group flex items-center justify-end gap-3 px-6 py-5 text-right transition-colors hover:bg-[#202122] md:px-10"
                >
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      Next
                    </span>
                    <span className="font-display text-sm font-medium uppercase tracking-[0.04em] text-[#F2F0E9]">
                      {nextProject?.name}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#929292] transition-transform group-hover:translate-x-1 group-hover:text-[#C5F467]" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}