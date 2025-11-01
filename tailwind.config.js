/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 👈 this is essential
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0072f5",
        secondary: "#00d4ff",
        accent: "#22d3ee",
      },
    },
  },
  plugins: [],
};
