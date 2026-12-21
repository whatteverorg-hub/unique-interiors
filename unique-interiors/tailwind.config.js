/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#102820",
        "forest-deep": "#0b1a14",
        gold: "#c6a46a",
        "gold-deep": "#a5854d",
        ivory: "#f5f0e7",
        charcoal: "#191c19",
        sage: "#a4ad9a",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", '"Times New Roman"', "serif"],
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
