/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── New Brand Palette ──────────────────────────────────────────────
        cream: {
          50:  "#FDFAF6",   // near-white tint for subtle backgrounds
          100: "#F5EBDD",   // main cream background
          200: "#EDD9BA",   // slightly darker cream for borders/dividers
          300: "#E0C89A",   // deeper cream for decorative blobs
        },
        coffee: {
          100: "#C4A882",   // light coffee – faded text, placeholders
          200: "#A07850",   // medium coffee – body text, subtitles
          300: "#8B5E3C",   // caramel – accents, hover states  ← caramel
          400: "#6B3E26",   // mid-dark brown – accent buttons
          500: "#3B2416",   // coffee brown – navbar, headings, footer ← primary
          600: "#2A1810",   // deepest brown – deep shadows
        },
        caramel: "#8B5E3C", // direct alias for accent usage
        mocha:   "#8B5E3C", // kept for backward compat with existing classes
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"],
        poppins:  ["'Poppins'",          "sans-serif"],
        // keep lato alias so any stray class doesn't break build
        lato:     ["'Poppins'",          "sans-serif"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.7s ease-out both",
        "fade-in":    "fadeIn 0.6s ease-out both",
        "float":      "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
