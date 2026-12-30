import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const SIZE_CHART = [
  { size: 'XS', us: '0–2', eu: '34', uk: '6', bust: '80–84', waist: '62–66', hip: '88–92' },
  { size: 'S', us: '4', eu: '36', uk: '8', bust: '84–88', waist: '66–70', hip: '92–96' },
  { size: 'M', us: '6–8', eu: '38', uk: '10', bust: '88–93', waist: '70–75', hip: '96–101' },
  { size: 'L', us: '10', eu: '40', uk: '12', bust: '93–99', waist: '75–81', hip: '101–107' },
  { size: 'XL', us: '12–14', eu: '42', uk: '14', bust: '99–106', waist: '81–88', hip: '107–114' },
];

export default function SizeGuideModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="VELORA size guide"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-espresso/55 backdrop-blur-xs"
        aria-label="Close size guide"
      />
      <div className="relative w-full max-w-2xl bg-cream border border-espresso/20 p-6 sm:p-10 shadow-2xl max-h-[88vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-espresso/15">
          <div>
            <p className="editorial-label text-tomato mb-2">Measurements · Centimetres</p>
            <h2 className="font-display text-3xl text-espresso">VELORA Size Guide</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-espresso/20 hover:bg-espresso hover:text-cream transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-espresso/75 leading-relaxed py-5">
          Our silhouettes are drafted with effortless Mediterranean drape. If you prefer a closer shoulder or waist fit, consider sizing down on oversized shirts and blazers.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-y border-espresso/25 text-espresso/60 uppercase tracking-[0.12em]">
                <th className="py-3 pr-4">Size</th>
                <th className="py-3 px-3">US</th>
                <th className="py-3 px-3">EU</th>
                <th className="py-3 px-3">UK</th>
                <th className="py-3 px-3">Bust (cm)</th>
                <th className="py-3 px-3">Waist (cm)</th>
                <th className="py-3 pl-3">Hip (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/12">
              {SIZE_CHART.map((row) => (
                <tr key={row.size} className="hover:bg-pistachio/25 transition-colors">
                  <td className="py-3.5 pr-4 font-semibold">{row.size}</td>
                  <td className="py-3.5 px-3">{row.us}</td>
                  <td className="py-3.5 px-3">{row.eu}</td>
                  <td className="py-3.5 px-3">{row.uk}</td>
                  <td className="py-3.5 px-3 tabular-nums">{row.bust}</td>
                  <td className="py-3.5 px-3 tabular-nums">{row.waist}</td>
                  <td className="py-3.5 pl-3 tabular-nums">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 bg-cream-light border border-espresso/12 text-xs text-espresso/75 space-y-1.5">
          <p className="font-semibold text-espresso uppercase tracking-wider text-[10px]">
            Footwear &amp; Accessories
          </p>
          <p>Sandals follow standard European sizing (36–41). Between half sizes, we suggest stepping up.</p>
        </div>
      </div>
    </div>
  );
}
