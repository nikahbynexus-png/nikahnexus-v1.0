/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        royal: '#0B0C2A',
        gold: '#FFD700',
        cream: '#FAF8F1',
        grayText: '#555555'
      }
    }
  },
  plugins: [],
}
