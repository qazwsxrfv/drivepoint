/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        graphite: {
          950: '#0F1114',
          900: '#17191D',
          850: '#1D2025',
          800: '#23262C',
          700: '#2E323A',
        },
        brand: {
          300: '#FFA366',
          400: '#FF8C47',
          500: '#FF6B2C',
          600: '#E5561A',
          700: '#C4440F',
        },
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s ease-out both',
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
};
