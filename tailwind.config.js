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
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        skin: {
          50: '#fff5f0',
          100: '#ffe6d9',
          200: '#ffc9b3',
          300: '#ffa88a',
          400: '#ff8761',
          500: '#ff6638',
          600: '#f54a1f',
          700: '#d43a15',
          800: '#a32c0f',
          900: '#721f0a',
        }
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}