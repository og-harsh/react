/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F6EEDC',
          light: '#FBF7EE',
          dark: '#ECE0C6',
        },
        tomato: {
          DEFAULT: '#E95D3F',
          dark: '#CF482C',
          soft: '#F48A73',
        },
        electric: {
          DEFAULT: '#244DB7',
          dark: '#1B3A8C',
          soft: '#4B6FD1',
        },
        pistachio: {
          DEFAULT: '#D6E6A4',
          dark: '#BBD07B',
          soft: '#E7F1C7',
        },
        blush: {
          DEFAULT: '#E8A9B8',
          dark: '#D48699',
          soft: '#F3CED7',
        },
        espresso: {
          DEFAULT: '#292820',
          muted: '#5D5A4E',
          soft: '#8A8678',
          line: 'rgba(41, 40, 32, 0.14)',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
