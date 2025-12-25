export const AppColors = {
  light: {
    background: '#f6f7f8',
    cardBackground: '#ffffff',
    cardBorder: '#e5e7eb',
    textPrimary: '#111827',
    textSecondary: '#6b7280',
    primary: '#137fec',
    danger: '#ef4444',
    success: '#10b981',
    warning: '#f59e0b',
    surface: '#ffffff',
  },
  dark: {
    background: '#101922',
    cardBackground: '#192633',
    cardBorder: '#324d67',
    textPrimary: '#ffffff',
    textSecondary: '#92adc9',
    primary: '#137fec',
    danger: '#ef4444',
    success: '#10b981',
    warning: '#f59e0b',
    surface: '#19232c',
  },
} as const;

export type AppTheme = keyof typeof AppColors;
