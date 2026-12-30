import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const visibleRef = useRef(false)
  const isFinePointer = useIsFinePointer()
  const reducedMotion = usePrefersReducedMotion()
  const [cursorMode, setCursorMode] = useState('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!isFinePointer || reducedMotion) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('has-custom-cursor')

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' })

    const onMove = (e) => {
      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
      }
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)

      const target = e.target
      if (target instanceof Element) {
        const cursorTarget = target.closest('[data-cursor]')
        if (cursorTarget) {
          setCursorMode(cursorTarget.getAttribute('data-cursor') || 'pointer')
          return
        }
        const interactive = target.closest('a, button, input, textarea, [role="button"]')
        setCursorMode(interactive ? 'pointer' : 'default')
      }
    }

    const onLeave = () => {
      visibleRef.current = false
      setVisible(false)
    }
    const onEnter = () => {
      visibleRef.current = true
      setVisible(true)
    }
    const onResetMode = () => {
      setCursorMode('default')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('click', onResetMode, { passive: true })
    window.addEventListener('keydown', onResetMode, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('click', onResetMode)
      window.removeEventListener('keydown', onResetMode)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [isFinePointer, reducedMotion])

  if (!isFinePointer || reducedMotion) return null

  const label =
    cursorMode === 'view' ? 'VIEW ↗' : cursorMode === 'copy' ? 'COPY' : ''
  const isLabel = Boolean(label)
  const isPointer = cursorMode === 'pointer'

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[120] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5F467] transition-opacity duration-200 ${
          visible && !isLabel ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ width: isPointer ? 6 : 7, height: isPointer ? 6 : 7 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[119] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          isLabel
            ? 'h-[74px] w-[74px] border-[#C5F467] bg-[#C5F467] text-[#101112]'
            : isPointer
              ? 'h-12 w-12 border-[#C5F467]/70 bg-[#C5F467]/10'
              : 'h-9 w-9 border-[#F2F0E9]/35 bg-transparent'
        }`}
      >
        {isLabel && (
          <span className="font-display text-[10px] font-semibold tracking-[0.14em] text-[#101112]">
            {label}
          </span>
        )}
      </div>
    </>
  )
}
