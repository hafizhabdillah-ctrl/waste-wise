/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        forest: "#102c23",
        "forest-deep": "#0c241d",
        green: "#245c46",
        lime: "#c8ef78",
        cream: "#f7f7f0",
        muted: "#78877c",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        serif: ["DM Serif Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
