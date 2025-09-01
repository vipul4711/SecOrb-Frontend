/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effaf6',
          100: '#d9f2e8',
          200: '#b4e5d2',
          300: '#80d3b6',
          400: '#4fb796',
          500: '#2e977a',
          600: '#217862',
          700: '#1d6051',
          800: '#184d42',
          900: '#133f37'
        }
      }
    }
  },
  plugins: []
};
