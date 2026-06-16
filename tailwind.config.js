/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.html"],
  theme: {
    extend: {
      screens:{
        custom500px: "500px",

      },
      fontFamily: {
        chirp: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}

