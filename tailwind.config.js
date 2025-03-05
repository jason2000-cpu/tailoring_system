/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [ 'ui-sans-serif', 'system-ui'],
        DMsans: ['"DM Sans"', 'sans-serif'],
        raleway: ['"Raleway"', 'sans-serif'],
        rubik: ['"Rubik Bubbles"', 'sans-serif'],
        playfair: ['"Playfair"', 'sans-serif']
      },
      screens: {
        sm: '640px',
        md: '818px',
        lg: '1256px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
    colors: {
      'light-green': '#1C4532',
      'dark-green': '#37517e',
      'custom-gray': '#718096',
      'custom-white': "#F7FAFC",
      'custom-black': '#171923', 
    }
  },
  plugins: [],
}
