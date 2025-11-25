/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FDF5E1',
          100: '#FCF0CD',
          200: '#FAE19B',
          300: '#F8D269',
          400: '#F6C337',
          500: '#F4B405', // primary gold
          600: '#C39004',
          700: '#926C03',
          800: '#614802',
          900: '#312401',
        },
        secondary: {
          50: '#F2F2F2',
          100: '#E6E6E6',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#808080',
          600: '#666666',
          700: '#4D4D4D',
          800: '#333333',
          900: '#1A1A1A', // primary black
          950: '#0D0D0D',
        },
        success: {
          500: '#10B981',
        },
        warning: {
          500: '#F59E0B',
        },
        error: {
          500: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Heebo', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        hebrew: ['Heebo', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(to right, #F6C337, #F4B405, #C39004)',
      },
    },
  },
  plugins: [],
};