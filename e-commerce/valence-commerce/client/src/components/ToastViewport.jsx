import { AnimatePresence, motion } from 'framer-motion';
import { Check, AlertTriangle, Info, X, ShieldAlert } from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';

const TYPE_META = {
  success: { icon: Check, accent: 'bg-signal', label: 'CONFIRMED' },
  error: { icon: ShieldAlert, accent: 'bg-red-500', label: 'FAULT' },
  warning: { icon: AlertTriangle, accent: 'bg-amber-400', label: 'NOTICE' },
  info: { icon: Info, accent: 'bg-titanium', label: 'TELEMETRY' },
};

export default function ToastViewport() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="no-print fixed top-20 right-4 md:right-6 z-[9500] flex flex-col gap-2.5 w-[min(360px,calc(100vw-2rem))] pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => {
          const meta = TYPE_META[t.type] || TYPE_META.info;
          const Icon = meta.icon;
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 32, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto glass-header relative overflow-hidden shadow-hud"
            >
              <span className={`absolute left-0 top-0 bottom-0 w-[2px] ${meta.accent}`} />
              <div className="flex items-start gap-3 p-3.5 pl-4">
                <div className="mt-0.5 text-titanium/90">
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                      {t.code || meta.label}
                    </span>
                    {t.title && (
                      <span className="font-display text-xs text-titanium truncate">{t.title}</span>
                    )}
                  </div>
                  <p className="text-xs text-titanium/90 mt-1 leading-relaxed">{t.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(t.id)}
                  aria-label="Dismiss notification"
                  className="text-steel hover:text-titanium transition-colors p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
