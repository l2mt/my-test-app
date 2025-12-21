import { Stack } from 'expo-router';
import { AuthColors } from '@/constants/auth-theme';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: AuthColors.background },
        animation: 'fade',
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen
        name="forgot-password"
        options={{
          presentation: 'modal',
          headerShown: true,
          headerTitle: 'Recuperar contraseña',
          headerStyle: { backgroundColor: AuthColors.background },
          headerTintColor: AuthColors.textPrimary,
        }}
      />
    </Stack>
  );
}
