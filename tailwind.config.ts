import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./store/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff8ec",
        graphite: "#161616",
        wood: {
          50: "#fbf7ef",
          100: "#efe0c8",
          200: "#dfbf91",
          300: "#c9965b",
          400: "#a66d35",
          500: "#7a4722",
          600: "#5d341b",
          700: "#3b2215",
          800: "#24160f",
          900: "#120b07"
        },
        gold: {
          100: "#fff0c2",
          300: "#d8b56d",
          400: "#c99a3d",
          500: "#a87923"
        }
      },
      boxShadow: {
        premium: "0 24px 80px rgba(18, 11, 7, .18)"
      }
    }
  },
  plugins: []
};

export default config;
