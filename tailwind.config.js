/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0b0f',
        foreground: '#ffffff',
        muted: '#7c7c8a',
        accent: {
          DEFAULT: '#7c3aed',
          foreground: '#ffffff'
        }
      }
    },
  },
  plugins: [],
}


