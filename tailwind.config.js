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
          50: '#f0f4f8',
          55: '#f7fafc',
          100: '#d9e2ec',
          150: '#d1dbe8',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#536d85',
          450: '#6f879f',
          500: '#4a647b',
          550: '#536f89',
          600: '#486581',
          650: '#3f5874',
          700: '#334e68',
          800: '#0f2742', // Warm Navy
          900: '#1a2433', // Main Text
          950: '#081a2f', // Deep Navy
        },
        brand: {
          teal: {
            50: '#f2faf9',
            55: '#eef8f6',
            100: '#e5f5f3',
            150: '#d2efeb',
            200: '#bfe6e1',
            300: '#99d7cf',
            400: '#4eb9ac',
            500: '#1e746a', // Soft Teal
            600: '#176f65',
            650: '#247f75',
            700: '#22756c',
            800: '#1c5e56',
            900: '#174e47',
          },
          sage: {
            50: '#f6faf8',
            100: '#edf4f1',
            200: '#d2e4dc',
            300: '#b7d4c7',
            400: '#a7c8b8', // Muted Sage
            500: '#8ab4a0',
            600: '#6b9882',
            750: '#4f7863',
          },
          sky: {
            50: '#f7faff',
            100: '#eef5ff',
            200: '#ddeeff', // Gentle Sky Blue
            300: '#b8dbff',
            400: '#93c8ff',
            500: '#6ea6e6',
          },
          cream: {
            50: '#fffdf9',
            100: '#fffbf2',
            200: '#fff8ed', // Warm Cream
            300: '#fff3db',
            400: '#ffeac2',
            500: '#fbe2aa',
          },
          sand: {
            50: '#fcfaf7',
            100: '#faf4eb',
            200: '#f5f3ef', // Warm Gray / Sand
            300: '#e5ded5',
            400: '#d6a85a', // Accent Gold / Sand
            500: '#bf9247',
          },
          red: {
            50: '#fef3f2',
            100: '#fee4e2',
            200: '#fecdca',
            500: '#fda29b',
            600: '#f04438',
            700: '#b42318', // Emergency Red
            750: '#991b1b',
            755: '#8f1d1d',
          }
        },
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '9.5': '2.375rem',
      },
      fontSize: {
        xxs: ['0.625rem', { lineHeight: '0.875rem' }],
      },
      opacity: {
        '2.5': '0.025',
      },
      scale: {
        98: '.98',
        102: '1.02',
      },
      transitionDuration: {
        350: '350ms',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        '3xs': '0 1px 1px rgba(15, 39, 66, 0.03)',
        '2xs': '0 1px 2px rgba(15, 39, 66, 0.05)',
        xs: '0 1px 3px rgba(15, 39, 66, 0.08)',
      },
      fontFamily: {
        sans: ['Nunito Sans Variable', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans Variable', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
