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
        ink: "#1d1d1f",
        graphite: "#6e6e73",
        mist: "#f5f5f7",
        line: "#d2d2d7",
        leaf: "#1f7a4c",
        "leaf-dark": "#17633d",
        lime: "#c8ef78",
        forest: "#0f2a20",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};
