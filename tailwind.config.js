/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Theme-aware colours (switch automatically between day and night).
        fg: "var(--fg)",
        muted: "var(--muted)",
        surface: "var(--surface)",
        edge: "var(--surface-border)",
        accent: "var(--accent)",
        accentsoft: "var(--accent-soft)",
        // Palette
        lavender: { 50: "#f6f2fc", 100: "#ece4f8", 200: "#d9c9f1", 300: "#c0a6e6", 400: "#a381d6", 500: "#8760c2", 600: "#6e4aa3", 700: "#563a82", 800: "#3d2a5f", 900: "#2a1d44" },
        blush: { 50: "#fff4f6", 100: "#ffe6eb", 200: "#fbcfd9", 300: "#f5aebe", 400: "#e98aa3" },
        cream: { 50: "#fffdf8", 100: "#fbf6ec", 200: "#f3ead8" },
        midnight: { 700: "#232a52", 800: "#171c3d", 900: "#0e1229", 950: "#080b1c" },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(110, 74, 163, 0.25)",
        glow: "0 0 40px 4px rgba(192, 166, 230, 0.35)",
      },
    },
  },
  plugins: [],
};
