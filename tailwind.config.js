/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#9b72ff",
        accent: "#ff6bbf",
        pastel1: "#f3e9ff",
        pastel2: "#f9f0ff",
        beige: "#fdf6ec",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px rgba(23, 8, 62, 0.06)",
      },
    },
  },
  plugins: [],
};
