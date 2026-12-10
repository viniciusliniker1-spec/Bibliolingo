export const colors = {
  navy: "#10243e",
  teal: "#18a999",
  // Texto pequeno precisa de contraste >= 4.5:1 (WCAG AA) também sobre os
  // fundos claros #eef4f8, #e8f7f4, #e5f7f4 e #d8f2ee: 5.05–5.95:1.
  tealDark: "#097068",
  background: "#eef4f8",
  surface: "#ffffff",
  gold: "#f2b84b",
  goldDark: "#9a6410",
  rose: "#e45d72",
  success: "#18794e",
  error: "#b4233c",
  text: "#10243e",
  // >= 4.5:1 sobre branco, #eef4f8, #d8f2ee e #e8edf1 (4.98–5.87:1).
  muted: "#56667a",
  border: "#d7e2e9",
  disabled: "#9ba9b6"
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  full: 999
} as const;
