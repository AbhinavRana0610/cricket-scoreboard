/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0a',
          800: '#121212',
          700: '#1e1e1e',
          600: '#2d2d2d',
        },
        accent: {
          blue: '#3b82f6',
          purple: '#8b5cf6',
        }
      },
      borderRadius: {
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
}
