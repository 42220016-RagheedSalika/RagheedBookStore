/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0f1419',
          900: '#1a2332',
          800: '#243044',
          700: '#334155',
        },
        sage: {
          50: '#f4f7f4',
          100: '#e4ebe4',
          400: '#7a9e7e',
          500: '#5c845f',
          600: '#486b4b',
          700: '#3a563c',
        },
        mist: {
          50: '#f2f5f7',
          100: '#e6ecf0',
        },
        copper: {
          400: '#c4895a',
          500: '#b07040',
          600: '#8f5730',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-grain':
          'radial-gradient(ellipse 80% 60% at 20% 20%, rgba(92, 132, 95, 0.2), transparent), radial-gradient(ellipse 70% 50% at 85% 10%, rgba(36, 48, 68, 0.08), transparent), linear-gradient(165deg, #f2f5f7 0%, #e8f0ea 50%, #dce8e0 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
}
