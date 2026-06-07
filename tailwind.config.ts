import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#030303',
        panel: '#151515',
        panelSoft: '#1b1b1b',
        gold: {
          300: '#dba251',
          400: '#c98b35',
          500: '#b97717',
          700: '#83500c',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'Avenir Next', 'Segoe UI', 'Arial', 'sans-serif'],
        display: ['Bodoni MT Poster Compressed', 'Bodoni MT Black', 'Bodoni 72', 'Didot', 'Georgia', 'serif'],
        script: ['Brush Script MT', 'Segoe Script', 'Snell Roundhand', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 42px rgba(201, 139, 53, 0.22)',
      },
      backgroundImage: {
        vignette:
          'radial-gradient(circle at 70% 30%, rgba(255,255,255,.09), transparent 34%), linear-gradient(120deg, rgba(0,0,0,.82), rgba(0,0,0,.2) 48%, rgba(0,0,0,.88))',
      },
    },
  },
  plugins: [],
} satisfies Config;
