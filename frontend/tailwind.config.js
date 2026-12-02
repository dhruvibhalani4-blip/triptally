/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          bg: '#070D18',
          sidebar: '#080F1D',
          card: '#111B2A',
          cardAlt: '#172337',
          border: '#263449'
        },
        brand: {
          primary: '#4F46E5',
          accent: '#3B82F6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
};
