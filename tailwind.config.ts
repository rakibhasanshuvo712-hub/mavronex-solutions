import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        canvas: "#F6F5F0",
        canvasAlt: "#ECEAE2",
        ink: "#111315",
        inkMuted: "#4E545E",
        hairline: "#DDD9CE",
        cobalt: "#1B4DFF",
        cobaltDark: "#1238C4",
        vermilion: "#E5482E",
        emeraldBrand: "#0D7A5F",
      },
      animation: {
        marquee: "marquee 34s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
