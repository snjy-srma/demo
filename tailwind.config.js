/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2fb",
          100: "#dbe4f6",
          200: "#b3c6ea",
          300: "#8aa8dd",
          400: "#4d78c4",
          500: "#1f4faa",
          600: "#153c87",
          700: "#102c63", // primary
          800: "#0b1f47",
          900: "#07142f",
        },
        saffron: {
          50: "#fff7ed",
          100: "#ffedd2",
          200: "#ffd7a3",
          300: "#ffb85e",
          400: "#ff9c33",
          500: "#f2810f", // accent
          600: "#cc6707",
          700: "#a3520a",
        },
        success: {
          50: "#eafaf1",
          100: "#c9f0da",
          400: "#3fbf7f",
          500: "#1f9d5f", // green accent
          600: "#167c4a",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(11, 31, 71, 0.18)",
        card: "0 4px 20px -6px rgba(11, 31, 71, 0.12)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
