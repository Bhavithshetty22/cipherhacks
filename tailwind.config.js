/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00d0ff",
        "bg-dark": "#060b0d",
        "bg-navy": "#0f1f23",
        "surface": "#1a2e35",
        "surface-light": "#27373a",
        "danger": "#ff4d4d",
        "success": "#00e676",
        "warning": "#ffcc00",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
}
