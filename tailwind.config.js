/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/lib/esm/**/*.js",
    "./node_modules/flowbite/**/*.js"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Orbitron"', 'sans-serif'],
      },
      colors: {
        cyber: {
          50: '#f0fffe',
          100: '#ccfffc',
          200: '#99fff8',
          300: '#5efff2',
          400: '#00f5d4',
          500: '#00d4b8',
          600: '#00a892',
          700: '#008070',
          800: '#00665a',
          900: '#00524a',
        }
      }
    },
  },
  plugins: [require('flowbite/plugin')],
}
