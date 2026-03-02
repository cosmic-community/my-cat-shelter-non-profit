/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        warm: {
          50: '#fdf8f0',
          100: '#faecd8',
          200: '#f5d5ab',
          300: '#efb874',
          400: '#e8943b',
          500: '#e27a1a',
          600: '#d36112',
          700: '#af4912',
          800: '#8c3a16',
          900: '#723115',
          950: '#3d1709',
        },
        shelter: {
          cream: '#fef7ed',
          peach: '#fdead7',
          coral: '#f9a872',
          amber: '#e8943b',
          brown: '#8c3a16',
          dark: '#2d1810',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}