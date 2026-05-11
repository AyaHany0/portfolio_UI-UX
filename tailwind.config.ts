import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        terra: {
          DEFAULT: "#C4623A",
          light: "#E8917A",
          pale: "#F5E6DF",
        },
        sage: {
          DEFAULT: "#7A9E7E",
          light: "#B2CCB5",
          pale: "#EAF0EA",
        },
        cream: "#FAF7F2",
        ink: "#1C1A16",
        "ink-soft": "#4A4640",
        "warm-mid": "#8C7B6B",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
