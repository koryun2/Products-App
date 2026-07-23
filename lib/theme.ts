export const theme = {
  colors: {
    background: "#ffffff",
    hero: "#ececec",
    surface: "#ffffff",
    text: "#1a1a1a",
    textMuted: "#4a4a4a",
    textLight: "#6b6b6b",
    border: "#e5e5e5",
    borderDark: "#d4d4d4",
    primary: "#1f2937",
    primaryHover: "#111827",
    rating: "#1a1a1a",
    skeleton: "#e5e5e5",
    imageBg: "#f5f5f5",
  },
  breakpoints: {
    sm: "640px",
    lg: "1024px",
    xl: "1280px",
  },
  shadow: {
    sm: "none",
    md: "0 1px 3px rgb(0 0 0 / 0.08)",
    lg: "0 4px 12px rgb(0 0 0 / 0.08)",
  },
} as const;
