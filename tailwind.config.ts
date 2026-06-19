import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "#0A1628",
        "bg-header": "#0C1D33",
        "bg-card": "#0F2035",
        border: {
          DEFAULT: "#1E3A5F",
          inner: "#16304e",
        },
        "accent-gold": "#C89B3C",
        "accent-gold-soft": "rgba(200,155,60,.12)",
        "text-primary": "#E8E0D0",
        "text-secondary": "#7A8FA6",
        "text-muted": "#5b7088",
        win: "#4F8CFF",
        positive: "#4FC1B0",
        loss: "#C8455A",
      },
      fontFamily: {
        sans: ["Saira", "sans-serif"],
        condensed: ['"Saira Semi Condensed"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
