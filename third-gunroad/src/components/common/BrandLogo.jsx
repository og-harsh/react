import React from 'react';

export default function BrandLogo({ className = '', inverted = false, size = 'md' }) {
  const sizes = {
    sm: 'text-xl tracking-[0.14em]',
    md: 'text-2xl tracking-[0.16em]',
    lg: 'text-4xl sm:text-5xl tracking-[0.14em]',
    xl: 'text-5xl sm:text-7xl md:text-8xl tracking-[0.12em]',
  };

  return (
    <span
      className={`inline-flex items-start font-display font-semibold uppercase leading-none select-none ${
        sizes[size] || sizes.md
      } ${inverted ? 'text-cream' : 'text-espresso'} ${className}`}
    >
      <span>VELORA</span>
      <span
        className={`ml-0.5 text-[0.38em] font-sans font-medium tracking-normal ${
          inverted ? 'text-pistachio' : 'text-espresso'
        }`}
        aria-hidden="true"
      >
        ®
      </span>
      <span
        className="ml-1 mt-[0.14em] inline-block h-[0.22em] w-[0.22em] rounded-full bg-tomato"
        aria-hidden="true"
      />
    </span>
  );
}
