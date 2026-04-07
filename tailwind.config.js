/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#ef4444', // red-500
          hover: '#dc2626',   // red-600
        },
        dark: {
          bg: '#000000',      // pure black
          card: '#0a0a0a',    // almost black
          border: '#1f1f1f',  // zinc-900 equivalent
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or we can use a more brutalist font like Outfit
        display: ['Oswald', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}
