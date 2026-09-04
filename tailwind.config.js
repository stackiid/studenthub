/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        olive: {
          950: '#1D2116',
          900: '#262B1A',
          800: '#343B22',
          700: '#454E2C',
          600: '#586437',
          500: '#6E7B46',
          400: '#909D68',
          300: '#B3BD91',
          200: '#D2D9BB',
          100: '#E8ECDC',
          50: '#F3F5EA',
        },
        sand: {
          950: '#211F17',
          900: '#2C2A20',
          700: '#5C5847',
          600: '#726D5A',
          500: '#847F68',
          400: '#9B9580',
          300: '#B8B29B',
          100: '#E9E4D4',
          50: '#F5F2E4',
        },
        cream: '#FBF9F2',
        rust: {
          600: '#A6461F',
          500: '#BD5A2E',
          100: '#F3E0D2',
        },
        amber: {
          600: '#9C6A16',
          500: '#B9832A',
          100: '#F3E5C8',
        },
        clay: {
          600: '#9C3B31',
          500: '#B4483C',
          100: '#F2DAD5',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(29, 33, 22, 0.04), 0 8px 24px -12px rgba(29, 33, 22, 0.12)',
        card: '0 1px 0 rgba(29, 33, 22, 0.03)',
        lift: '0 12px 32px -14px rgba(29, 33, 22, 0.28)',
        modal: '0 24px 60px -20px rgba(20, 23, 13, 0.45)',
      },
      borderRadius: {
        xl: '18px',
        '2xl': '22px',
        '3xl': '28px',
      },
      keyframes: {
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(-8px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'dropdown-in': {
          '0%': { opacity: '0', transform: 'translateY(-6px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'toast-in': 'toast-in 0.25s ease-out',
        'dropdown-in': 'dropdown-in 0.16s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
