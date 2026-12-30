/**
 * Bespoke architectural vector visuals for each of the four Services cards.
 * Precision geometric motifs inspired by optical diagrams and industrial design plates.
 */
export default function ServiceArtwork({ id }) {
  switch (id) {
    case 'digital-experiences':
      return (
        <svg viewBox="0 0 280 120" fill="none" className="h-full w-full" aria-hidden="true">
          <g className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center group-hover:scale-[1.04]">
            <rect
              x="24"
              y="18"
              width="232"
              height="84"
              rx="10"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <rect
              x="46"
              y="30"
              width="188"
              height="60"
              rx="6"
              stroke="rgba(245,243,240,0.22)"
              strokeWidth="1"
              className="transition-all duration-700 group-hover:stroke-[#A78BFA]/70"
            />
            <line
              x1="46"
              y1="46"
              x2="234"
              y2="46"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.9"
            />
            <circle cx="58" cy="38" r="2.2" fill="#A78BFA" />
            <circle cx="67" cy="38" r="2.2" fill="rgba(255,255,255,0.22)" />
            <circle cx="76" cy="38" r="2.2" fill="rgba(255,255,255,0.22)" />
            <ellipse
              cx="140"
              cy="68"
              rx="52"
              ry="14"
              stroke="rgba(167,139,250,0.55)"
              strokeWidth="1"
              className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-[140px_68px] group-hover:rotate-[-6deg]"
            />
            <circle
              cx="140"
              cy="68"
              r="5"
              fill="#F5F3F0"
              className="transition-transform duration-700 group-hover:scale-125 origin-[140px_68px]"
            />
          </g>
        </svg>
      );

    case 'creative-development':
      return (
        <svg viewBox="0 0 280 120" fill="none" className="h-full w-full" aria-hidden="true">
          <g className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center">
            <path
              d="M28 84 C 72 22, 118 98, 160 44 S 228 24, 252 68"
              stroke="rgba(245,243,240,0.26)"
              strokeWidth="1.2"
              className="transition-all duration-700 group-hover:stroke-[#A78BFA]"
            />
            <path
              d="M28 64 C 76 106, 130 14, 174 72 S 224 94, 252 44"
              stroke="rgba(167,139,250,0.45)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <line x1="28" y1="60" x2="252" y2="60" stroke="rgba(255,255,255,0.08)" strokeWidth="0.9" />
            {[74, 128, 174, 218].map((cx, i) => (
              <g key={cx} className="transition-transform duration-700 group-hover:-translate-y-1" style={{ transitionDelay: `${i * 45}ms` }}>
                <circle
                  cx={cx}
                  cy={i % 2 === 0 ? 48 : 70}
                  r="4"
                  fill="#09090B"
                  stroke={i === 1 ? '#A78BFA' : 'rgba(245,243,240,0.55)'}
                  strokeWidth="1.2"
                />
                <line
                  x1={cx}
                  y1={i % 2 === 0 ? 52 : 66}
                  x2={cx}
                  y2="60"
                  stroke="rgba(167,139,250,0.35)"
                  strokeWidth="0.9"
                />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'brand-identity':
      return (
        <svg viewBox="0 0 280 120" fill="none" className="h-full w-full" aria-hidden="true">
          <g className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-[140px_60px] group-hover:rotate-12">
            <circle
              cx="120"
              cy="60"
              r="34"
              stroke="rgba(245,243,240,0.28)"
              strokeWidth="1"
              className="transition-transform duration-700 group-hover:-translate-x-2"
            />
            <circle
              cx="160"
              cy="60"
              r="34"
              stroke="rgba(167,139,250,0.58)"
              strokeWidth="1"
              className="transition-transform duration-700 group-hover:translate-x-2"
            />
            <path
              d="M140 24 L140 96"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.9"
              strokeDasharray="2 4"
            />
            <circle cx="140" cy="60" r="3" fill="#F5F3F0" />
            <rect
              x="92"
              y="16"
              width="96"
              height="88"
              rx="4"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.9"
            />
          </g>
        </svg>
      );

    case 'digital-strategy':
    default:
      return (
        <svg viewBox="0 0 280 120" fill="none" className="h-full w-full" aria-hidden="true">
          <g>
            {/* Architectural grid / compass vectors */}
            <line x1="40" y1="96" x2="240" y2="96" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
            {[
              { x: 58, h: 24 },
              { x: 96, h: 38 },
              { x: 134, h: 48 },
              { x: 172, h: 64 },
              { x: 210, h: 76 },
            ].map((bar, idx) => (
              <g key={bar.x}>
                <line
                  x1={bar.x}
                  y1="96"
                  x2={bar.x}
                  y2={96 - bar.h}
                  stroke={idx === 4 ? '#A78BFA' : 'rgba(245,243,240,0.28)'}
                  strokeWidth="1.2"
                  className="transition-all duration-500"
                />
                <circle
                  cx={bar.x}
                  cy={96 - bar.h}
                  r={idx === 4 ? '4' : '2.8'}
                  fill={idx === 4 ? '#A78BFA' : '#09090B'}
                  stroke={idx === 4 ? '#F5F3F0' : 'rgba(245,243,240,0.5)'}
                  strokeWidth="1.1"
                  className="transition-transform duration-700 origin-bottom group-hover:-translate-y-1.5"
                  style={{ transitionDelay: `${idx * 40}ms` }}
                />
              </g>
            ))}
            <polyline
              points="58,72 96,58 134,48 172,32 210,20"
              stroke="rgba(167,139,250,0.65)"
              strokeWidth="1.1"
              className="transition-all duration-700 group-hover:stroke-[#F5F3F0]"
            />
          </g>
        </svg>
      );
  }
}
