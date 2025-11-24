/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': {
          900: '#0A1A2F',
          800: '#0F2240',
          700: '#142B52',
          600: '#1A3463',
          500: '#1F3D75',
        },
        'slate': {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E5E7EB',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 10px rgba(31, 61, 117, 0.5)' },
          'to': { boxShadow: '0 0 20px rgba(79, 127, 240, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}

