/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Add Poppins to the default sans-serif font stack
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}