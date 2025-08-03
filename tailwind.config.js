/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
          500: '#64748b',
        },
        yellow: {
          400: '#facc15',
          500: '#eab308',
        }
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scale-hover': 'scale-hover 0.2s ease-in-out',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #facc15' },
          '100%': { boxShadow: '0 0 20px #facc15, 0 0 30px #facc15' },
        },
        'scale-hover': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}