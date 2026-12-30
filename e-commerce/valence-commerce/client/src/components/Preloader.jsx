import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'valence_boot_complete';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;

    const durationMs = 1150;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Crisp industrial ease-out curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // Ignore storage errors
        }
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  const padded = String(progress).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="valence-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[10000] bg-obsidian flex flex-col justify-between p-6 md:p-12 select-none"
          aria-label="Loading VALENCE"
        >
          {/* Top telemetry bar */}
          <div className="flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase text-steel">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-signal inline-block" />
              <span className="text-titanium">VALENCE®</span>
              <span className="hidden sm:inline">//</span>
              <span className="hidden sm:inline">
                {progress < 100 ? 'CALIBRATING OPTICS' : 'SYSTEM READY'}
              </span>
            </div>
            <span>SERIES 04 · 2026</span>
          </div>

          {/* Center wordmark + percentage */}
          <div className="max-w-5xl w-full mx-auto">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <p className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-2">
                  VALENCE® // {progress < 100 ? 'INITIALIZING HARDWARE BUS' : 'SYSTEM READY'}
                </p>
                <div className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-titanium">
                  Precision Industrial Hardware
                </div>
              </div>
              <div className="tabular-nums-mono text-4xl sm:text-6xl md:text-7xl font-medium text-titanium shrink-0">
                {padded}
                <span className="text-signal text-2xl sm:text-3xl ml-0.5">%</span>
              </div>
            </div>

            {/* Signal-orange hairline bar */}
            <div className="h-px w-full bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-signal"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom spec strip */}
          <div className="flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase text-steel">
            <span>ZURICH · 47.3769° N</span>
            <span>{progress < 100 ? 'LOADING TELEMETRY' : 'ACCESS GRANTED'}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
