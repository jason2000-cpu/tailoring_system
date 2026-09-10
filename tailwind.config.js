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
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        DMsans: ['"DM Sans"', 'sans-serif'],
        heading: ['"Raleway"', 'sans-serif'],
        raleway: ['"Raleway"', 'sans-serif'],
      },
      screens: {
        sm: '640px',
        md: '818px',
        lg: '1256px',
        xl: '1280px',
        '2xl': '1536px',
      },
      colors: {
        // Brand primary (forest green), full shade scale — 600 is the original brand hex.
        green: {
          50: '#EAF3EE',
          100: '#CFE4D8',
          200: '#A3CAB3',
          300: '#74AD8C',
          400: '#4C8F6C',
          500: '#2F7350',
          600: '#1C4532',
          700: '#163826',
          800: '#112B1D',
          900: '#0B1D13',
        },
        // Brand secondary (navy), full shade scale — 600 is the original brand hex.
        navy: {
          50: '#EEF1F7',
          100: '#D3DBEA',
          200: '#A8B9D4',
          300: '#7D97BE',
          400: '#5A76A2',
          500: '#445E88',
          600: '#37517E',
          700: '#2C4166',
          800: '#21314D',
          900: '#172235',
        },
        // Semantic status colors
        success: '#16A34A',
        warning: '#D97706',
        danger: '#DC2626',
        info: '#2563EB',
        // Legacy aliases kept for existing call sites — same hex as before.
        'light-green': '#1C4532',
        'dark-green': '#37517e',
        'custom-gray': '#718096',
        'custom-white': "#F7FAFC",
        'custom-black': '#171923',
      },
    },
  },
  plugins: [],
}
