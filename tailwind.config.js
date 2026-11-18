const defaultTheme = require("tailwindcss/defaultTheme");

/*
 * Palette follows 60 / 30 / 10:
 *   canvas (warm white) / ink (blue-black) / cobalt (single accent)
 * Contrast checked: body on canvas ~10:1, muted ~4.9:1, cobalt on canvas ~6.5:1.
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F6F3",
        panel: "#ECEAE5",
        line: "#E2E0DA",
        ink: { DEFAULT: "#111318", body: "#3D4049", muted: "#6B6F7B" },
        night: { DEFAULT: "#0F1115", line: "rgba(236,237,239,0.10)", text: "#ECEDEF", muted: "#9A9EAA" },
        cobalt: { DEFAULT: "#2742E6", hover: "#1F35C2", soft: "#E9ECFD", light: "#8FA0FF" },
      },
      fontFamily: {
        sans: ["Instrument Sans", ...defaultTheme.fontFamily.sans],
        serif: ["Instrument Serif", ...defaultTheme.fontFamily.serif],
        mono: ["IBM Plex Mono", ...defaultTheme.fontFamily.mono],
      },
      boxShadow: {
        frame: "0 1px 2px rgba(17,19,24,0.06), 0 12px 32px -12px rgba(17,19,24,0.22)",
        lift: "0 2px 4px rgba(17,19,24,0.06), 0 24px 48px -20px rgba(17,19,24,0.30)",
      },
    },
  },
  plugins: [],
};
