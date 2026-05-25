import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B1F3A", light: "#132D52", dark: "#061428" },
        gold: { DEFAULT: "#C9A227", light: "#E4C65A", dark: "#A68518" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        premium: "0 25px 50px -12px rgba(11, 31, 58, 0.25)",
        gold: "0 10px 40px -10px rgba(201, 162, 39, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
