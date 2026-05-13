import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDF8",
        ink: "#33423F",
        muted: "#6C7A76",
        mint: {
          50: "#F3FBF7",
          100: "#DFF4EB",
          200: "#BFE8D6",
          300: "#A9DCC8",
          500: "#69B59D",
          700: "#4E8F7E",
        },
        peach: "#F6B58D",
        blush: "#F8C8D8",
        lemon: "#F8E7A1",
        lavender: "#D8CCF3",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(78, 143, 126, 0.14)",
        sticker: "0 10px 24px rgba(78, 143, 126, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
