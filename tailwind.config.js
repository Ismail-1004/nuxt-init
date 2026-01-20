/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./app/**/*.{vue,js,ts,jsx,tsx}",
    "./pages/**/*.{vue,js,ts}",
    "./components/**/*.{vue,js,ts}",
    "./plugins/**/*.{js,ts}"
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        sm: '100%',
        md: '100%',
        lg: '100%',
        xl: '1200px'
      }
    },
    extend: {
      colors: {
        "primary": "#d4111b",
        "primary-dark": "#a30d15",
        "background-light": "#f8f6f6",
        "background-dark": "#181111",
        "surface-dark": "#271c1c",
        "border-dark": "#392829",
        "text-muted": "#b99d9e",
        "background-card": "#221818"
      }
    },
  },
  plugins: [],
}