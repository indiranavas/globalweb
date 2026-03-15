/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        miFuenteRubik: ["Rubik", "sans-serif"]
      },
      colors: {
        gmblue: "#0046A6",
        gmblueLight: "#2E6FD1",
        gmgreen: "#59BA1F",
        gmpurple: "#6B36FF",
        gmceleste: "#46C8FF",
        gmBgLight: "#F8FAFB" // fondo muy claro
      },
    },
  },
  plugins: [],
}

