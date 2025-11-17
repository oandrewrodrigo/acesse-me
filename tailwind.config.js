/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8a38f5',
          dark: '#6f3dff',
          darker: '#5906c8',
        },
        gray: {
          0: '#FFFFFF',
          30: '#CBD5E1',
          40: '#94A3B8',
          60: '#475569',
          80: '#1E293B',
        },
        success: {
          50: '#22C55E',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

