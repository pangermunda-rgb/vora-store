import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: { colors: { ink: "#0A0A0A", gold: "#D4B483", paper: "#FAF8F5" },
    fontFamily: { display: ["var(--font-display)", "serif"], sans: ["var(--font-sans)", "sans-serif"] } } },
  plugins: [] } satisfies Config;
