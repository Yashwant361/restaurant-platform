/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50:  '#fff8ed',
          100: '#ffefd3',
          200: '#ffd9a5',
          300: '#ffbc6d',
          400: '#ff9432',
          500: '#ff750a',
          600: '#f05b00',
          700: '#c74302',
          800: '#9e370b',
          900: '#7f2f0c',
        },
        spice: {
          50:  '#fdf5f0',
          100: '#fae6da',
          200: '#f5c9b4',
          300: '#ee9f80',
          400: '#e5704a',
          500: '#da4f27',
          600: '#cc3b1d',
          700: '#a92e19',
          800: '#8a281a',
          900: '#72241a',
        },
        cream: {
          50:  '#fefdf8',
          100: '#fdf8ec',
          200: '#f9edd2',
          300: '#f4dcad',
          400: '#ecc47e',
          500: '#e3a950',
        },
        charcoal: {
          800: '#1a1208',
          900: '#0f0a03',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'serif'],
      },
      backgroundImage: {
        'spice-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff9432' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'warm': '0 4px 30px rgba(255, 148, 50, 0.15)',
        'warm-lg': '0 8px 50px rgba(255, 148, 50, 0.2)',
        'card': '0 2px 20px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
