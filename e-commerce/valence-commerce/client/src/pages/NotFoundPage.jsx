import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24 px-6 flex items-center justify-center bg-grid-hairline bg-grid-lg">
      <div className="max-w-xl w-full text-center p-10 md:p-14 bg-graphite hairline-border shadow-hud">
        <div className="font-mono text-[11px] tracking-telemetry uppercase text-signal mb-4">
          404 // SIGNAL LOST
        </div>
        <h1 className="font-display text-5xl sm:text-7xl font-semibold text-titanium tracking-tight">
          NO LINK
        </h1>
        <p className="text-sm text-steel mt-4 max-w-sm mx-auto leading-relaxed">
          The requested hardware coordinate could not be resolved inside the Series 04 index.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="px-6 py-3.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-2 transition-colors"
          >
            Browse Hardware <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/"
            className="px-6 py-3.5 hairline-border hover:border-white/30 text-titanium font-mono text-[10px] tracking-telemetry uppercase flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
