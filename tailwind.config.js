/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        trade: {
          up: '#10b981',
          down: '#ef4444',
        },
        dark: {
          bg: '#0B1120',
          card: '#151e32',
          border: '#2a3655',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
