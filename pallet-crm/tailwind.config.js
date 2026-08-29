/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#211c15',
        oak: '#9c6b3e',
        oakdeep: '#6f4a28',
        amber: '#efa23a',
        cream: '#f6f0e3',
        steel: '#535a50',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
