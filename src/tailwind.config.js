/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ biar semua file React ikut discan
  ],
  theme: {
    extend: {
      fontFamily: {
        dancing: ["Dancing Script", "cursive"], // contoh custom font
      },
      colors: {
        coffee: {
          light: "#e0b882",
          DEFAULT: "#d4a373",
          dark: "#a06c47",
        },
      },
    },
  },
  plugins: [],
};
