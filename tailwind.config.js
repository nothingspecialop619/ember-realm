/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ash: '#0C0908',
        hearth: '#17110F',
        stone: '#2E221D',
        ember: '#F97316',
        sun: '#FBBF24',
        arcane: '#A855F7',
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
