import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#18221f", muted: "#75817b", paper: "#f7f8f5", forest: "#126b52", mint: "#e5f2ec", line: "#e8ece8" }, boxShadow: { card: "0 8px 30px rgba(27,44,36,.05)" } } },
  plugins: [],
} satisfies Config;
