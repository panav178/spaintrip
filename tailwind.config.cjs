/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        spain: {
          red: '#AA151B',
          yellow: '#F1BF00',
          blue: '#1E3765', // Mediterranean blue
        }
      }
    },
  },
  plugins: [],
}

