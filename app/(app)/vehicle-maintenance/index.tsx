import { StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AppColors, type AppTheme } from '@/constants/app-colors';

export default function VehicleMaintenanceScreen() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Mantenimiento de Vehículos',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.textPrimary,
          headerShadowVisible: false,
        }}
      />

      <Text style={[styles.title, { color: colors.textPrimary }]}>Próximamente</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Estamos construyendo este módulo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 320,
  },
});
