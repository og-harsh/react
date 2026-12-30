import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LAB_MATERIALS, LAB_TIMELINE } from '../data/editorialData.js';

export default function AboutPage() {
  const [activeMat, setActiveMat] = useState(LAB_MATERIALS[0].code);
  const currentMaterial =
    LAB_MATERIALS.find((m) => m.code === activeMat) || LAB_MATERIALS[0];

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24">
      {/* Opening Manifesto */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pb-20 hairline-b">
        <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-4">
          VALENCE® // Industrial Design Lab Manifesto
        </div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium text-titanium leading-[0.98] max-w-5xl">
          Instruments built to outlast software cycles, trends, and obsolescence.
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-14 items-end">
          <div className="lg:col-span-6 aspect-[16/10] bg-graphite hairline-border overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1593300806914-e1884ba37524?auto=format&fit=crop&w=1400&q=85"
              alt="VALENCE precision studio workspace"
              className="w-full h-full object-cover grayscale brightness-90"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-base md:text-lg text-titanium/90 leading-relaxed">
              Founded in Zurich in 2021 by acoustic engineers and horology machinists, VALENCE
              builds tools at the intersection of metrology and everyday utility. Every fastener is
              accessible. Every chassis is milled from recyclable billet alloy. Every firmware
              interface operates locally with zero cloud dependency.
            </p>
            <div className="grid grid-cols-3 gap-px bg-white/10">
              {[
                { value: '42K+', label: 'Units Shipped' },
                { value: '0%', label: 'Glue Seams' },
                { value: '10 YR', label: 'Parts Guarantee' },
              ].map((s) => (
                <div key={s.label} className="bg-graphite p-4">
                  <div className="tabular-nums-mono text-xl md:text-2xl text-titanium">
                    {s.value}
                  </div>
                  <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Materials Philosophy */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28 hairline-b">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              01 // Metallurgy & Optics
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-titanium">
              Materials Philosophy
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
            Select material substrate to inspect spec
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {LAB_MATERIALS.map((m) => {
              const active = m.code === activeMat;
              return (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => setActiveMat(m.code)}
                  className={`p-5 text-left hairline-border transition-colors flex items-center justify-between gap-4 ${
                    active
                      ? 'bg-graphite border-signal text-titanium'
                      : 'bg-obsidian text-steel hover:text-titanium hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className={`font-mono text-[9px] tracking-telemetry uppercase ${active ? 'text-signal' : 'text-steel'}`}>
                      {m.code}
                    </div>
                    <div className="font-display text-lg text-titanium mt-1">{m.name}</div>
                  </div>
                  <ArrowUpRight className={`w-4 h-4 shrink-0 ${active ? 'text-signal' : 'text-steel'}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-graphite hairline-border p-8 md:p-10 flex flex-col justify-between min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMaterial.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
              >
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal">
                  {currentMaterial.code} // SUBSTRATE SHEET
                </div>
                <h3 className="font-display text-3xl text-titanium mt-2">
                  {currentMaterial.name}
                </h3>
                <p className="text-base text-steel mt-4 leading-relaxed">
                  {currentMaterial.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 mt-8">
                  <div className="bg-obsidian p-4">
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                      Physical Rating
                    </div>
                    <div className="text-xs text-titanium mt-1.5">{currentMaterial.spec}</div>
                  </div>
                  <div className="bg-obsidian p-4">
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                      Surface Finish
                    </div>
                    <div className="text-xs text-titanium mt-1.5">{currentMaterial.finish}</div>
                  </div>
                  <div className="bg-obsidian p-4">
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                      Deployed In
                    </div>
                    <div className="text-xs text-titanium mt-1.5">
                      {currentMaterial.application}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lab Timeline */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="mb-12">
          <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
            02 // Provenance Log
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-titanium">
            2021 — 2026 Timeline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 hairline-border">
          {LAB_TIMELINE.map((step) => (
            <div key={step.year} className="bg-graphite p-6 md:p-7 flex flex-col justify-between gap-8">
              <div>
                <div className="font-mono text-[9px] tracking-telemetry uppercase text-signal">
                  {step.code}
                </div>
                <div className="tabular-nums-mono text-4xl font-medium text-titanium mt-2">
                  {step.year}
                </div>
                <h3 className="font-display text-lg text-titanium mt-4">{step.title}</h3>
                <p className="text-sm text-steel mt-2 leading-relaxed">{step.detail}</p>
              </div>
              <div className="h-px w-full bg-white/10" />
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 bg-graphite hairline-border">
          <div>
            <h3 className="font-display text-2xl text-titanium">Explore the Series 04 Lineup</h3>
            <p className="text-sm text-steel mt-1">
              Twelve serialized instruments across Audio, Computing, Spatial, and Power.
            </p>
          </div>
          <Link
            to="/shop"
            className="px-6 py-3.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-2 transition-colors shrink-0"
          >
            Enter Hardware Catalog <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
