/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        surface: "#151412",
        card: "#1A1917",
        bone: "#F5F1E8",
        rust: "#C81E1E",
        rustDeep: "#8F1414",
        stone: "#8A8578",
        stoneLight: "#B8B2A2",
      },
      fontFamily: {
        display: ["Anton", "sans-serif"],
        black: ["Archivo Black", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
}
