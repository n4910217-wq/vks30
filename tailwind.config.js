/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vks: {
          brown: '#7B4F2E',    // Accent
          beige: '#C6A78C',    // Light beige bg for blocks
          light: '#EEE7DF',    // General bg
          dark: '#3F2C20',     // Dark accent (text/headers)
          white: '#FFFFFF',
          black: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}