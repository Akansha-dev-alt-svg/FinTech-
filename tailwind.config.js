/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43', // Primary Navy Color
        },
        gold: {
          50: '#fcfaf0',
          100: '#f9f5dd',
          200: '#f1e8bc',
          300: '#eadc98',
          400: '#e0cc71',
          500: '#d4af37', // Primary Gold Color
          600: '#ba9428',
          700: '#95721e',
          800: '#795a1a',
          900: '#664a18',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'], // Headings
        inter: ['Inter', 'sans-serif'], // Body
      },
      screens: {
        'xl': '1200px', // max-width container as requested
      }
    },
  },
  plugins: [],
}
