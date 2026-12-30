import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const mqPointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateSupport = () => {
      const ok = mqPointer.matches && !mqMotion.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('has-custom-cursor', ok);
    };

    updateSupport();
    mqPointer.addEventListener?.('change', updateSupport);
    mqMotion.addEventListener?.('change', updateSupport);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      mqPointer.removeEventListener?.('change', updateSupport);
      mqMotion.removeEventListener?.('change', updateSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId;

    const handleMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      const cursorEl = target?.closest?.('[data-cursor]');
      const clickableEl = target?.closest?.('a, button, [role="button"], input, select, textarea');

      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
        setInteractive(true);
      } else if (clickableEl) {
        setLabel('');
        setInteractive(true);
      } else {
        setLabel('');
        setInteractive(false);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const animate = () => {
      ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.18;
      ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-[9995] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Precision inner dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-signal transition-opacity duration-150 ${
          hasLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Crosshair ring / expanded contextual label */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center transition-all duration-200 ease-out ${
          hasLabel
            ? 'px-3 py-1.5 bg-signal text-obsidian font-mono text-[9px] font-semibold tracking-telemetry uppercase whitespace-nowrap'
            : interactive
              ? 'w-10 h-10 border border-signal bg-signal/10'
              : 'w-7 h-7 border border-white/35'
        } ${pressed ? 'scale-90' : 'scale-100'}`}
      >
        {hasLabel ? (
          <span>{label}</span>
        ) : (
          !interactive && (
            <>
              <span className="absolute w-1.5 h-px bg-white/40 -left-1.5" />
              <span className="absolute w-1.5 h-px bg-white/40 -right-1.5" />
              <span className="absolute h-1.5 w-px bg-white/40 -top-1.5" />
              <span className="absolute h-1.5 w-px bg-white/40 -bottom-1.5" />
            </>
          )
        )}
      </div>
    </div>
  );
}
