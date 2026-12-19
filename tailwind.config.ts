import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bakery: {
          ink:      "#23191b",
          inkSoft:  "#473637",
          muted:    "#7A625A",
          subtle:   "#74615b",
          line:     "#E7D6CF",
          surface:  "#FFFFFF",
          bg:       "#fffaf0",
          cream:    "#F8E9DA",
          rose:     "#932e40",
          roseDeep: "#8F2F2A",
          gold:     "#D4A23F",
          goldLight:"#ffdb9c",
          sage:     "#607E66",
          pistachio:"#ccdabe",
          berry:    "#792338",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Cinzel", "serif"],
        sub:     ["var(--font-sub)", "Barlow Condensed", "sans-serif"],
        body:    ["var(--font-body)", "Lora", "serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -30px rgba(36,19,14,0.35)",
        card: "0 1px 0 rgba(36,19,14,0.04), 0 14px 28px -22px rgba(36,19,14,0.32)",
      },
    },
  },
  plugins: [],
};

export default config;
