import type { ComponentProps } from 'react';
import type MaterialIcons from '@expo/vector-icons/MaterialIcons';

export type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];

export type MainMenuModule = {
  id: 'personal-expenses' | 'vehicle-maintenance';
  title: string;
  description: string;
  iconName: MaterialIconName;
  accentColor: string;
  accentBackground: {
    light: string;
    dark: string;
  };
  route: '/(app)/personal-expenses' | '/(app)/vehicle-maintenance';
};

export const mainMenuModules: MainMenuModule[] = [
  {
    id: 'personal-expenses',
    title: 'Gastos Personales',
    description:
      'Administra tu presupuesto, registra gastos y visualiza reportes financieros.',
    iconName: 'account-balance-wallet',
    accentColor: '#059669',
    accentBackground: {
      light: '#ecfdf5',
      dark: 'rgba(16, 185, 129, 0.18)',
    },
    route: '/(app)/personal-expenses',
  },
  {
    id: 'vehicle-maintenance',
    title: 'Mantenimiento de Vehículos',
    description:
      'Historial de servicios, reparaciones mecánicas y control de kilometraje.',
    iconName: 'car-repair',
    accentColor: '#137fec',
    accentBackground: {
      light: '#eff6ff',
      dark: 'rgba(19, 127, 236, 0.18)',
    },
    route: '/(app)/vehicle-maintenance',
  },
];
