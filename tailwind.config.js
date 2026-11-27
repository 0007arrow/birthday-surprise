/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        romantic: {
          50: '#fff5f7',
          100: '#ffe8ed',
          200: '#ffd0db',
          300: '#ffa8bc',
          400: '#ff7092',
          500: '#f43f6e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#670c24',
          950: '#3d0313',
        },
        burgundy: {
          DEFAULT: '#54081c',
          light: '#720e29',
          dark: '#380410',
          deep: '#23020a'
        },
        cream: {
          50: '#fffdfa',
          100: '#fdfbf7',
          200: '#f9f5ed',
          300: '#f2eae0',
          400: '#e5d7c5',
        },
        roseGold: {
          light: '#f5d6ce',
          DEFAULT: '#e8b4b8',
          dark: '#c48b9f'
        },
        gold: {
          light: '#f9e7b9',
          DEFAULT: '#e6be68',
          dark: '#b38b32'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'candle-flicker': 'candleFlicker 1.8s infinite ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        candleFlicker: {
          '0%, 100%': { transform: 'scale(1) rotate(-1deg)', opacity: '0.95' },
          '25%': { transform: 'scale(1.08, 0.95) rotate(1deg)', opacity: '1' },
          '50%': { transform: 'scale(0.96, 1.05) rotate(-2deg)', opacity: '0.9' },
          '75%': { transform: 'scale(1.04, 0.98) rotate(1.5deg)', opacity: '1' },
        }
      },
      boxShadow: {
        'romantic': '0 10px 30px -5px rgba(225, 29, 72, 0.15), 0 4px 12px -2px rgba(225, 29, 72, 0.08)',
        'romantic-lg': '0 20px 40px -10px rgba(190, 18, 60, 0.22), 0 8px 16px -4px rgba(190, 18, 60, 0.12)',
        'glow': '0 0 25px rgba(244, 63, 110, 0.45)',
        'glow-gold': '0 0 25px rgba(230, 190, 104, 0.45)',
        'polaroid': '0 12px 35px -8px rgba(56, 4, 16, 0.25), 0 4px 10px rgba(0,0,0,0.06)',
      }
    },
  },
  plugins: [],
}
