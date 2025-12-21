import { Stack } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AppColors, type AppTheme } from '@/constants/app-colors';

export default function AppLayout() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: AppColors[theme].background },
        animation: 'fade',
      }}
    />
  );
}
