/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // Desktop-first breakpoints: `tablet:` applies at <=900px, `mobile:` at <=650px.
    screens: {
      tablet: { max: "900px" },
      mobile: { max: "650px" },
    },
    extend: {
      colors: {
        forest: "#102c23",
        "forest-deep": "#0c241d",
        lime: "#c8ef78",
        cream: "#f7f7f0",
        mist: "#edf0e7",
        sage: "#50785e",
        ink: "#18392d",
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
