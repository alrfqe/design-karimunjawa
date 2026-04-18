import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "810px",
      md: "1024px",
      lg: "1200px",
    },
    extend: {
      colors: {
        white: "#FFFFFF",
        black: "#000000",
        dark: "#191919",
        "gray-text": "#545454",
        "gray-mid": "#7D7D7D",
        "gray-dark": "#404040",
        "gray-border": "#CCCCCC",
        "light-bg": "#F7F7F7",
        "cream-bg": "#FAF8F0",
        teal: "#033D4A",
      },
      fontFamily: {
        cal: ["var(--font-cal)"],
        inter: ["var(--font-inter)"],
      },
      borderRadius: {
        pill: "60px",
        card: "24px",
        btn: "48px",
      },
      animation: {
        "ticker": "ticker 30s linear infinite",
        "ticker-slow": "ticker 60s linear infinite",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
