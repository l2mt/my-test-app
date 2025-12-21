export const AppColors = {
  light: {
    background: '#f6f7f8',
    cardBackground: '#ffffff',
    cardBorder: '#e5e7eb',
    textPrimary: '#111827',
    textSecondary: '#6b7280',
    primary: '#137fec',
    danger: '#ef4444',
  },
  dark: {
    background: '#101922',
    cardBackground: '#192633',
    cardBorder: '#324d67',
    textPrimary: '#ffffff',
    textSecondary: '#92adc9',
    primary: '#137fec',
    danger: '#ef4444',
  },
} as const;

export type AppTheme = keyof typeof AppColors;
