import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Pressable,
} from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthHeader } from '@/components/auth/auth-header';
import { AuthInput } from '@/components/auth/auth-input';
import { AuthButton } from '@/components/auth/auth-button';
import { AuthColors } from '@/constants/auth-theme';
import { useAuth } from '@/context/auth-context';

const normalizeEmail = (value: string) => value.trim().toLowerCase();

function getLoginErrorCopy(error: Error) {
  const message = error.message.toLowerCase();

  if (
    message.includes('invalid login credentials') ||
    message.includes('invalid credentials')
  ) {
    return {
      title: 'Error de inicio de sesión',
      message: 'Credenciales incorrectas. Verifica tu correo y contraseña.',
    };
  }

  if (message.includes('email not confirmed') || message.includes('not confirmed')) {
    return {
      title: 'Confirma tu correo',
      message:
        'Tu correo aún no está confirmado. Revisa tu bandeja de entrada y vuelve a intentar.',
    };
  }

  if (message.includes('too many requests') || message.includes('rate limit')) {
    return {
      title: 'Demasiados intentos',
      message: 'Espera un momento e intenta de nuevo.',
    };
  }

  if (
    message.includes('failed to fetch') ||
    message.includes('network request failed') ||
    message.includes('fetcherror')
  ) {
    return {
      title: 'Sin conexión',
      message: 'No se pudo conectar. Revisa tu internet e intenta de nuevo.',
    };
  }

  return {
    title: 'Error de inicio de sesión',
    message: __DEV__
      ? `No se pudo iniciar sesión.\n\n${error.message}`
      : 'No se pudo iniciar sesión. Intenta de nuevo.',
  };
}

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      newErrors.email = 'Correo electrónico inválido';
    }

    if (!password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const { error } = await signIn(normalizeEmail(email), password);
      if (error) {
        const copy = getLoginErrorCopy(error);
        Alert.alert(copy.title, copy.message);
      }
    } catch {
      Alert.alert('Error', 'Ocurrió un error inesperado. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader />

          <View style={styles.content}>
            <Text style={styles.title}>Bienvenido de nuevo</Text>
            <Text style={styles.subtitle}>
              Gestiona el mantenimiento de tu vehículo.
            </Text>

            <View style={styles.form}>
              <AuthInput
                label="Correo electrónico"
                placeholder="ejemplo@correo.com"
                icon="mail"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                error={errors.email}
              />

              <View style={styles.passwordContainer}>
                <AuthInput
                  label="Contraseña"
                  placeholder="••••••••"
                  isPassword
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) setErrors({ ...errors, password: undefined });
                  }}
                  autoCapitalize="none"
                  autoComplete="password"
                  error={errors.password}
                />
                <Link href="/(auth)/forgot-password" asChild>
                  <Pressable style={styles.forgotPassword}>
                    <Text style={styles.forgotPasswordText}>
                      ¿Olvidaste tu contraseña?
                    </Text>
                  </Pressable>
                </Link>
              </View>

              <AuthButton
                title="Iniciar Sesión"
                onPress={handleLogin}
                isLoading={isLoading}
                disabled={!email.trim() || !password}
                style={styles.loginButton}
              />
            </View>

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>¿No tienes cuenta? </Text>
              <Link href="/(auth)/register" asChild>
                <Pressable>
                  <Text style={styles.registerLink}>Regístrate</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AuthColors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: AuthColors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: AuthColors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  form: {
    gap: 20,
  },
  passwordContainer: {
    gap: 4,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  forgotPasswordText: {
    color: AuthColors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    marginTop: 8,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingVertical: 32,
  },
  registerText: {
    color: AuthColors.textSecondary,
    fontSize: 14,
  },
  registerLink: {
    color: AuthColors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
