import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthColors } from '@/constants/auth-theme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function RegisterScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialIcons name="person-add" size={48} color={AuthColors.primary} />
        </View>
        <Text style={styles.title}>Registro</Text>
        <Text style={styles.subtitle}>
          Esta funcionalidad estará disponible próximamente.
        </Text>
        <Link href="/(auth)/login" asChild>
          <Pressable style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={20} color={AuthColors.primary} />
            <Text style={styles.backButtonText}>Volver al inicio de sesión</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AuthColors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: AuthColors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: AuthColors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: AuthColors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButtonText: {
    color: AuthColors.primary,
    fontSize: 16,
    fontWeight: '500',
  },
});
