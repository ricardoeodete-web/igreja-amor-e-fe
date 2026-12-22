import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

/* Tema da Igreja Amor e Fé, base neutral do Astryx.
   Direção pedida pelo cliente, inspirada na Passion City Church (Atlanta):
   fundo off-white quente com superfícies bege claro, tinta carvão quente,
   acento ciano; títulos em grotesca bold bem apertada (Inter Tight, no
   lugar da Helvetica Now) e corpo em grotesca humanista (Instrument Sans,
   no lugar da Owners). */
export const amorEFeTheme = defineTheme({
  name: "amor-e-fe",
  extends: neutralTheme,
  color: { accent: "#CB6843", neutralStyle: "warm", contrast: "standard" },
  typography: {
    scale: { base: 17, ratio: 1.2 },
    body: { family: "Instrument Sans", fallbacks: "ui-sans-serif, system-ui, sans-serif" },
    heading: {
      family: "Inter Tight",
      fallbacks: "Helvetica Neue, Arial, ui-sans-serif, sans-serif",
      weight: "semibold",
      weights: { 1: "semibold", 2: "semibold", 3: "semibold" },
    },
  },
  radius: { base: 4, multiplier: 2 },
  tokens: {
    "--color-background-body": ["#FAF3E7", "#171310"],
    "--color-background-surface": ["#F2E8D8", "#221D18"],
    "--color-background-card": ["#FFFCF6", "#2A241D"],
    "--color-background-inverted": ["#241A14", "#FAF3E7"],
    "--color-text-primary": ["#2B211A", "#2B211A"],
    "--color-text-secondary": ["#6E5F4E", "#6E5F4E"],
    "--color-on-accent": ["#FFF9F0", "#FFF9F0"],
    "--color-border": ["#D0C3B1", "#4A3C2E"],
    "--focus-outline-color": "var(--color-accent)",
    "--size-element-sm": "44px",
    "--size-element-md": "48px",
    "--size-element-lg": "52px",
  },
  components: {
    button: {
      base: { borderRadius: "var(--radius-full)" },
      "variant:primary": { backgroundColor: "var(--color-accent-deep)", color: "var(--color-on-accent)" },
    },
  },
});
