/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fdf4f0",
          100: "#fae5db",
          200: "#f5c9b5",
          300: "#eda58a",
          400: "#e47c5c",
          500: "#d95d3a",
          600: "#c44a2a",
          700: "#a33a22",
          800: "#853020",
          900: "#6e2a1e",
        },
        sage: {
          50: "#f4f7f4",
          100: "#e4ece4",
          200: "#c9d9c9",
          300: "#a1bda1",
          400: "#729a73",
          500: "#527d54",
          600: "#3e6340",
          700: "#335035",
          800: "#2b412c",
          900: "#243626",
        },
        cream: "#faf8f5",
        charcoal: "#1a1a1a",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(20px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        scaleIn: { "0%": { opacity: 0, transform: "scale(0.95)" }, "100%": { opacity: 1, transform: "scale(1)" } },
      },
    },
  },
  plugins: [],
}
