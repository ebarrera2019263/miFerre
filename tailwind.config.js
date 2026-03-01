/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    'node_modules/preline/dist/*.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f97316', // Orange for hardware store
        secondary: '#1f2937', // Dark gray
      }
    },
  },
  plugins: [],
}
