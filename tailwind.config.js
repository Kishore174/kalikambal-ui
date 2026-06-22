/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Golden Theme Colors
        'gold-primary': '#D4AF37',    // Premium Gold
        'gold-light': '#F5D76E',      // Light Gold
        'gold-soft': '#CFAF5A',       // Soft Gold Glow
        'dark-bg': '#050505',         // Main Background
        'card-bg': '#111111',         // Card Background
        'text-primary': '#F5F5F5',    // White Text
        'text-secondary': '#9CA3AF',  // Secondary Text
      },
    },
  },
  plugins: [],
}