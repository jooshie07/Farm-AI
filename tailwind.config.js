/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Main background — warm off-white canvas
        canvas: "#F4F7F0",
        // Primary forest green
        forest: "#2D6A4F",
        // Lighter leaf green for links / accents
        leaf: "#40916C",
        // Pill-button surface
        "pill-bg": "#E7EFE3",
        // Card surface
        card: "#FFFFFF",
        // Soft earthy amber for warnings
        amber: "#D4A017",
        // Alert red
        alert: "#C1440E",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
  // Safelist dynamic classes used in JS conditionals
  safelist: [
    "bg-[#E7EFE3]",
    "text-forest",
    "text-leaf",
    "text-alert",
    "text-amber",
  ],
};
