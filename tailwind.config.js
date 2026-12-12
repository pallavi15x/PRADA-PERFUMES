/** @type {import('tailwindcss').Config} */
module.exports = {
  corePlugins: {
    container: false
  },
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0C0B0A",
        surface: "#151210",
        char: "#1E1915",
        gold: "#D7B176",
        "gold-light": "#EAD0A3",
        ivory: "#F5EFE6",
        beige: "#D9CDBE",
        muted: "#B5A696"
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
