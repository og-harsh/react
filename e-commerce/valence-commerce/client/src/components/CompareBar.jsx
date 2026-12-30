import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight, ArrowLeftRight } from 'lucide-react';
import { useCompare } from '../context/CompareContext.jsx';

export default function CompareBar() {
  const { items, count, maxItems, removeFromCompare, clearCompare } = useCompare();
  const { pathname } = useLocation();

  const shouldShow = count > 0 && pathname !== '/compare';

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="compare-dock"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-[450] w-[calc(100vw-2rem)] max-w-3xl glass-header shadow-hud px-4 py-3"
        >
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 shrink-0">
              <ArrowLeftRight className="w-4 h-4 text-signal" />
              <div className="leading-none">
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                  Compare Matrix
                </div>
                <div className="tabular-nums-mono text-[10px] text-steel mt-0.5">
                  {count} / {maxItems} Mounted
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-1 min-w-0 overflow-x-auto no-scrollbar">
              {items.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center gap-2 pl-1.5 pr-2 py-1 bg-obsidian/80 hairline-border shrink-0"
                >
                  <img
                    src={prod.images?.[0]}
                    alt=""
                    className="w-7 h-7 object-cover bg-surface"
                  />
                  <span className="font-mono text-[10px] text-titanium">{prod.sku}</span>
                  <button
                    type="button"
                    onClick={() => removeFromCompare(prod.id)}
                    aria-label={`Remove ${prod.name} from compare`}
                    className="text-steel hover:text-signal transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {Array.from({ length: maxItems - count }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="hidden md:flex items-center justify-center px-3 py-2 border border-dashed border-white/15 font-mono text-[9px] tracking-telemetry uppercase text-steel/70 shrink-0"
                >
                  Slot 0{count + i + 1}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                className="font-mono text-[10px] tracking-telemetry uppercase px-2.5 py-2 text-steel hover:text-titanium transition-colors"
              >
                Clear
              </button>
              <Link
                to="/compare"
                className="px-4 py-2 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-1.5 transition-colors"
              >
                Launch <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
