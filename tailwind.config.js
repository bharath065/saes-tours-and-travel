/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#071016',
        midnight: '#0B1319',
        ocean: '#10191F',
        'cinema-card': '#152129',
        'deep-teal': '#172832',
        ivory: '#F4F2EC',
        'soft-white': '#F8F7F3',
        gold: {
          DEFAULT: '#E6B64F',
          dark: '#D9A83C',
          deep: '#9E7114',
        },
        'muted-grey': '#9DA7AC',
        'slate-mist': '#D4D8D8',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'gold-glow': '0 0 30px rgba(230, 182, 79, 0.18)',
        'cinema': '0 25px 60px -15px rgba(0, 0, 0, 0.75)',
        'card-3d': '0 22px 45px -12px rgba(0, 0, 0, 0.7)',
      },
      keyframes: {
        'cloud-drift-slow': {
          '0%': { transform: 'translate3d(-6%, 0, 0) scale(1.05)' },
          '50%': { transform: 'translate3d(4%, -1.5%, 0) scale(1.08)' },
          '100%': { transform: 'translate3d(-6%, 0, 0) scale(1.05)' },
        },
        'cloud-drift-alt': {
          '0%': { transform: 'translate3d(5%, 1%, 0) scale(1.04)' },
          '50%': { transform: 'translate3d(-5%, -1%, 0) scale(1.07)' },
          '100%': { transform: 'translate3d(5%, 1%, 0) scale(1.04)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.07)' },
        },
      },
      animation: {
        'cloud-slow': 'cloud-drift-slow 38s ease-in-out infinite',
        'cloud-alt': 'cloud-drift-alt 48s ease-in-out infinite',
        'slow-zoom': 'slow-zoom 14s ease-out forwards',
      },
    },
  },
  plugins: [],
};
