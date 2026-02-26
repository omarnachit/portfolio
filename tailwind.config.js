/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          500: "#2563eb",
          600: "#1d4ed8",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -15px rgba(0, 0, 0, 0.15)",
      },
    },
  },
  plugins: [],
};
