import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        xenta: {
          dark: "#1B1464",
          darker: "#1B1464",
          accent: "#ff7a00",
          light: "#f7f8fc",
          gray: "#cbd5e1",
          "gray-dark": "#475569",
        },
      },
    },
  },
  plugins: [],
};
export default config;
