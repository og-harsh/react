export default function AuroraLogo({ size = 28, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
      >
        <circle
          cx="18"
          cy="18"
          r="11.5"
          stroke="#F5F3F0"
          strokeWidth="1.15"
          strokeOpacity="0.9"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="15"
          ry="5.2"
          transform="rotate(-32 18 18)"
          stroke="#A78BFA"
          strokeWidth="1.15"
        />
        <circle cx="18" cy="18" r="2.2" fill="#F5F3F0" />
      </svg>
      <span className="font-display text-[1.05rem] font-medium tracking-[0.22em] text-[#F5F3F0] leading-none">
        AURORA<sup className="text-[0.55em] font-normal tracking-normal text-[#A1A1AA] ml-[1px] top-[-0.55em]">®</sup>
      </span>
    </span>
  );
}
