/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        prime: '#121110', // Warm deep charcoal (almost black but warmer)
        secondary: '#1a1918',
        stone: {
          100: '#e8e6e1', // Warm off-white
          200: '#d1cdc7',
          300: '#b0ada8',
          800: '#2e2c2a',
          900: '#1c1b1a',
        },
        gold: {
          400: '#dcd7c9', // Champagne / Sand (Much more desaturated)
          500: '#c5bea9',
          600: '#a89f81',
        },
        accent: {
          olive: '#5c5f4b', // Classic olive accent
          clay: '#8a7968', // Warm clay
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slow-zoom': 'slowZoom 20s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        }
      }
    },
  },
  plugins: [],
}
