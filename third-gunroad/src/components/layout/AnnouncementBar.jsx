import React from 'react';
import { Link } from 'react-router-dom';

const PHRASES = [
  'NEW SEASON, NEW STORIES — EXPLORE THE COLLECTION ↗',
  'COMPLIMENTARY SHIPPING OVER $140 / ₹11,800',
  'VOL. 01 · SPRING–SUMMER 2027 NOW LIVE',
  'USE CODE VELORA10 FOR 10% OFF YOUR FIRST ORDER',
];

export default function AnnouncementBar() {
  const repeated = [...PHRASES, ...PHRASES];
  return (
    <div className="w-full bg-tomato text-white overflow-hidden relative z-50 border-b border-espresso/10">
      <Link
        to="/shop?filter=new"
        className="block py-2 focus-visible:outline-white"
        aria-label="Explore the new season collection"
      >
        <div className="marquee-track items-center gap-10">
          {repeated.map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="editorial-label whitespace-nowrap text-[10px] sm:text-[11px] tracking-[0.2em] flex items-center gap-10"
            >
              <span>{phrase}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-pistachio" aria-hidden="true" />
            </span>
          ))}
        </div>
      </Link>
    </div>
  );
}
