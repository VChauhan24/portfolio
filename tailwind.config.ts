import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{js,ts,jsx,tsx}"], theme: { extend: { fontFamily: { sans: ["var(--font-manrope)", "sans-serif"] } } }, plugins: [] } satisfies Config;
