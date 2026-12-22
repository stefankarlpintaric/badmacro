import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { paper: "var(--paper)", amber: "var(--amber)", obsidian: "var(--ink)" },
    },
  },
};

export default config;
