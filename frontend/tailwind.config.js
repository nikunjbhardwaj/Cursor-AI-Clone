/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // <- important for React components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
