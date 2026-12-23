import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

/* Tema da Igreja Amor e Fé, base neutral do Astryx.
   Direção de cor inspirada na referência LetraCerta (marotti.tech):
   creme quente + espresso + terracota. Títulos em Inter Tight e corpo em Instrument Sans. */
export const amorEFeTheme = defineTheme({
  name: "amor-e-fe",
  extends: neutralTheme,
  color: { accent: "#C56D4B", neutralStyle: "warm", contrast: "standard" },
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
    "--color-background-body": ["#F8EBDD", "#1F1512"],
    "--color-background-surface": ["#EDE3D8", "#2B1D18"],
    "--color-background-card": ["#FFF9F2", "#3A2A23"],
    "--color-background-inverted": ["#1F1512", "#F8EBDD"],
    "--color-text-primary": ["#2B1D18", "#2B1D18"],
    "--color-text-secondary": ["#7A6254", "#A8907F"],
    "--color-on-accent": ["#FFF1E6", "#FFF1E6"],
    "--color-border": ["#D9CABC", "#4E3A31"],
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
