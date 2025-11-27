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
          DEFAULT: '#10B981', // Emerald 500
          dark: '#059669', // Emerald 600
        },
        secondary: {
          DEFAULT: '#F59E0B', // Amber 500 (Gold-ish)
        },
        dark: {
          DEFAULT: '#0f172a', // Slate 900
          lighter: '#1e293b', // Slate 800
          card: '#334155', // Slate 700
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
