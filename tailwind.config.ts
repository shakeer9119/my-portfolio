import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070B16",
          900: "#0B1120",
          850: "#0F1629",
          800: "#151E35",
          700: "#1E2944",
          600: "#2C3B5C",
        },
        lavender: {
          50: "#F4F4FF",
          100: "#E8EAFE",
          200: "#D5D8FD",
          300: "#B4BAFA",
          400: "#8F96F4",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.03), 0 1px 1px rgba(15, 23, 42, 0.02)",
        "card-hover":
          "0 6px 20px -4px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)",
        "card-dark": "0 1px 2px rgba(0, 0, 0, 0.28)",
        modal:
          "0 24px 60px -12px rgba(7, 11, 22, 0.32), 0 4px 16px rgba(7, 11, 22, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
