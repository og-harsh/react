/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        graphite: '#111114',
        surface: '#18181C',
        'surface-elevated': '#1F1F25',
        titanium: '#F4F4F0',
        steel: '#8A8A93',
        signal: '#FF4D00',
        'signal-hover': '#FF6420',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderColor: {
        hairline: 'rgba(255, 255, 255, 0.08)',
        'hairline-strong': 'rgba(255, 255, 255, 0.16)',
      },
      backgroundImage: {
        'grid-hairline':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '32px 32px',
        'grid-lg': '64px 64px',
      },
      boxShadow: {
        hud: '0 0 0 1px rgba(255,255,255,0.08), 0 24px 60px rgba(0,0,0,0.65)',
        signal: '0 0 24px rgba(255,77,0,0.35)',
      },
      letterSpacing: {
        telemetry: '0.16em',
        industrial: '0.08em',
      },
    },
  },
  plugins: [],
};
