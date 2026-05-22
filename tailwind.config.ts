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
        sky: { DEFAULT: "#0EA5E9", soft: "#7DD3FC", pale: "#E0F2FE" },
        mint: { DEFAULT: "#10B981", soft: "#6EE7B7", pale: "#D1FAE5" },
        ink: { DEFAULT: "#0C3547", mid: "#1e5f7a", mute: "#4a8fa8", deep: "#081820" },
        "site-bg": "#F8FCFF",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "DM Sans", "sans-serif"],
        serif: ["var(--font-dm-serif)", "DM Serif Display", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
