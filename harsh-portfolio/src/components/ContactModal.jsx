import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { SITE } from '../data/projects'

const SCOPES = ['Web Experience', 'UI Engineering', 'Creative Development', 'Collaboration']

export default function ContactModal({ open, onClose }) {
  const lenis = useLenis()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [scope, setScope] = useState(SCOPES[0])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    lenis?.stop()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose, lenis])

  const resetAndClose = () => {
    onClose()
    window.setTimeout(() => {
      setSubmitted(false)
      setError('')
    }, 350)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a short note.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `${scope} Inquiry — ${name || 'New Project'}`,
  )}&body=${encodeURIComponent(`Hi ${SITE.displayName},\n\n${message}\n\nBest,\n${name}\n${email}`)}`

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-6"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-label="Start a conversation"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-[600px] overflow-y-auto border border-white/[0.14] bg-[#101112] p-6 sm:p-9"
            data-lenis-prevent
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] pb-6">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
                  Direct Inquiry
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium uppercase tracking-[-0.03em] text-[#F2F0E9]">
                  Let&apos;s Talk<span className="text-[#C5F467]">.</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="border border-white/[0.14] p-2 text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
                aria-label="Close contact form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-start gap-6 py-10">
                <CheckCircle2 className="h-10 w-10 text-[#C5F467]" strokeWidth={1.5} />
                <div>
                  <h4 className="font-display text-2xl font-medium text-[#F2F0E9]">
                    Message ready, {name}.
                  </h4>
                  <p className="mt-2 text-sm leading-[1.7] text-[#929292]">
                    Click below to open your default email client with your
                    inquiry pre-filled, or write directly to{' '}
                    <span className="text-[#F2F0E9]">{SITE.email}</span>.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 bg-[#C5F467] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#101112] transition-colors hover:bg-[#F2F0E9]"
                  >
                    <span>Open Email Client</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="border border-white/[0.16] px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors hover:border-[#C5F467]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-6" noValidate>
                <div>
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#929292]">
                    Topic
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SCOPES.map((item) => {
                      const selected = scope === item
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setScope(item)}
                          className={`border px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                            selected
                              ? 'border-[#C5F467] bg-[#C5F467] font-medium text-[#101112]'
                              : 'border-white/[0.12] bg-[#171819] text-[#B8B6AF] hover:border-white/30'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#929292]">
                      Your Name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="border-b border-white/[0.18] bg-transparent py-2.5 text-sm text-[#F2F0E9] placeholder:text-[#929292]/50 focus:border-[#C5F467] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#929292]">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="border-b border-white/[0.18] bg-transparent py-2.5 text-sm text-[#F2F0E9] placeholder:text-[#929292]/50 focus:border-[#C5F467] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#929292]">
                    Project Details
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me a little about the idea, timeline, or collaboration..."
                    className="resize-none border-b border-white/[0.18] bg-transparent py-2.5 text-sm leading-[1.6] text-[#F2F0E9] placeholder:text-[#929292]/50 focus:border-[#C5F467] focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="text-xs text-[#C5F467]" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-[11px] text-[#929292]">
                    Or email{' '}
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-[#F2F0E9] underline decoration-white/25 underline-offset-4 hover:text-[#C5F467]"
                    >
                      {SITE.email}
                    </a>
                  </span>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 bg-[#C5F467] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#101112] transition-colors hover:bg-[#F2F0E9]"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}