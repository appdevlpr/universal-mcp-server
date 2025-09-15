/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  // Make sure you have a plugins section like this
  plugins: [
    require('tw-animate-css'), // <-- ADDED THIS LINE
  ],
}
