/**
 * Centralized TypeScript design tokens matching src/app/globals.css.
 * Use these constants whenever JS/TS code needs token values directly.
 */
export const designTokens = {
  colors: {
    navy: "#0B1220",
    white: "#FFFFFF",
    surfaceSoft: "#F8FAFC",
    primary: "#2563EB",
    primaryHover: "#1D4ED8",
    accent: "#14B8A6",
    accentHover: "#0D9488",
    textMain: "#0F172A",
    textSecondary: "#475569",
    border: "#E2E8F0",
  },
  radius: {
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
  },
  layout: {
    maxContainerWidth: "1200px",
    headerHeight: "72px",
  },
} as const;
