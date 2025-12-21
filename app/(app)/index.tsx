import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { AuthHeader } from '@/components/auth/auth-header';
import { ModuleCard } from '@/components/menu/module-card';
import { AppColors, type AppTheme } from '@/constants/app-colors';
import { mainMenuModules } from '@/constants/main-menu';
import { useAuth } from '@/context/auth-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function MainMenuScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];

  const handleSignOut = () => {
    if (isSigningOut) return;

    Alert.alert('Cerrar sesión', '¿Seguro que deseas cerrar sesión?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Cerrar sesión',
        style: 'destructive',
        onPress: async () => {
          setIsSigningOut(true);
          try {
            await signOut();
          } catch {
            setIsSigningOut(false);
            Alert.alert('Error', 'No se pudo cerrar sesión. Intenta de nuevo.');
          }
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AuthHeader gradientEndColor={colors.background} />

        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <View style={styles.headerCopy}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>
              Menú Principal
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Selecciona un módulo para comenzar.
            </Text>
          </View>

          <View style={styles.modules}>
            {mainMenuModules.map((module) => (
              <ModuleCard
                key={module.id}
                theme={theme}
                title={module.title}
                description={module.description}
                iconName={module.iconName}
                accentColor={module.accentColor}
                accentBackgroundColor={module.accentBackground[theme]}
                onPress={() => router.push(module.route)}
              />
            ))}
          </View>

          <View style={styles.footer}>
            <Pressable
              onPress={handleSignOut}
              disabled={isSigningOut}
              style={({ pressed }) => [
                styles.logoutButton,
                pressed && styles.logoutButtonPressed,
                isSigningOut && styles.logoutButtonDisabled,
              ]}
            >
              <MaterialIcons name="logout" size={20} color={colors.textSecondary} />
              <Text style={[styles.logoutText, { color: colors.textSecondary }]}>
                Cerrar Sesión
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  headerCopy: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  modules: {
    gap: 20,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 32,
    alignItems: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  logoutButtonPressed: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
  },
  logoutButtonDisabled: {
    opacity: 0.6,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
