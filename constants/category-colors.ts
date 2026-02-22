export const CategoryColors = {
  vehicle: {
    icon: '#3b82f6',
    bg: { light: '#eff6ff', dark: 'rgba(59,130,246,0.1)' },
  },
  food: {
    icon: '#f97316',
    bg: { light: '#fff7ed', dark: 'rgba(249,115,22,0.1)' },
  },
  shopping: {
    icon: '#a855f7',
    bg: { light: '#faf5ff', dark: 'rgba(168,85,247,0.1)' },
  },
  home: {
    icon: '#10b981',
    bg: { light: '#ecfdf5', dark: 'rgba(16,185,129,0.1)' },
  },
  fuel: {
    icon: '#6366f1',
    bg: { light: '#eef2ff', dark: 'rgba(99,102,241,0.1)' },
  },
  coffee: {
    icon: '#14b8a6',
    bg: { light: '#f0fdfa', dark: 'rgba(20,184,166,0.1)' },
  },
  entertainment: {
    icon: '#ec4899',
    bg: { light: '#fdf2f8', dark: 'rgba(236,72,153,0.1)' },
  },
  services: {
    icon: '#8b5cf6',
    bg: { light: '#f5f3ff', dark: 'rgba(139,92,246,0.1)' },
  },
  other: {
    icon: '#64748b',
    bg: { light: '#f1f5f9', dark: 'rgba(148,163,184,0.12)' },
  },
} as const;

export type CategoryColorKey = keyof typeof CategoryColors;
