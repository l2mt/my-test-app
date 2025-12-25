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
  type NativeSyntheticEvent,
  type TextInputChangeEventData,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthHeader } from '@/components/auth/auth-header';
import { AuthInput } from '@/components/auth/auth-input';
import { AuthButton } from '@/components/auth/auth-button';
import { AuthColors } from '@/constants/auth-theme';
import { useAuth } from '@/context/auth-context';

const normalizeEmail = (value: string) => value.trim().toLowerCase();

function getRegisterErrorCopy(error: Error) {
  const message = error.message.toLowerCase();

  if (
    message.includes('already registered') ||
    message.includes('already exists') ||
    message.includes('user already')
  ) {
    return {
      title: 'Correo ya registrado',
      message: 'Ese correo ya tiene una cuenta. Inicia sesión o usa otro correo.',
    };
  }

  if (message.includes('invalid email') || message.includes('email address')) {
    return {
      title: 'Correo inválido',
      message: 'Ingresa un correo electrónico válido.',
    };
  }

  if (message.includes('password') && message.includes('character')) {
    return {
      title: 'Contraseña inválida',
      message: 'La contraseña debe tener al menos 6 caracteres.',
    };
  }

  if (message.includes('timeout')) {
    return {
      title: 'Tiempo de espera',
      message: 'La solicitud tardó demasiado. Intenta de nuevo.',
    };
  }

  if (message.includes('signups not allowed') || message.includes('signup is disabled')) {
    return {
      title: 'Registro deshabilitado',
      message: 'El registro está deshabilitado en este momento.',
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
    title: 'Error de registro',
    message: __DEV__
      ? `No se pudo registrar.\n\n${error.message}`
      : 'No se pudo registrar. Intenta de nuevo.',
  };
}

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (errors.email) setErrors({ ...errors, email: undefined });
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (errors.password) setErrors({ ...errors, password: undefined });
  };

  const handleEmailNativeChange = (
    event: NativeSyntheticEvent<TextInputChangeEventData>
  ) => {
    handleEmailChange(event.nativeEvent.text);
  };

  const handlePasswordNativeChange = (
    event: NativeSyntheticEvent<TextInputChangeEventData>
  ) => {
    handlePasswordChange(event.nativeEvent.text);
  };

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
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

  const handleRegister = async () => {
    if (isLoading) {
      console.log('[auth][register] already loading');
      return;
    }

    if (!validateForm()) {
      console.log('[auth][register] validation failed');
      return;
    }

    console.log('[auth][register] submit');
    setIsLoading(true);
    try {
      const { data, error } = await signUp(normalizeEmail(email), password);
      if (error) {
        const copy = getRegisterErrorCopy(error);
        Alert.alert(copy.title, copy.message);
        return;
      }

      if (!data?.user) {
        Alert.alert('Error de registro', 'No se pudo crear la cuenta. Intenta de nuevo.');
        return;
      }

      const identities = data.user.identities ?? [];
      if (identities.length === 0) {
        Alert.alert(
          'Cuenta existente',
          'Ese correo ya tiene una cuenta o está pendiente de confirmación. Revisa tu correo o intenta iniciar sesión.'
        );
        return;
      }

      Alert.alert(
        'Cuenta creada',
        'Te enviamos un correo para confirmar tu cuenta. Luego podrás iniciar sesión.',
        [
          {
            text: 'Ir a iniciar sesión',
            onPress: () => router.replace('/(auth)/login'),
          },
        ]
      );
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
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader />

          <View style={styles.content}>
            <Text style={styles.title}>Crear cuenta</Text>
            <Text style={styles.subtitle}>
              Regístrate para comenzar a gestionar tus gastos.
            </Text>

            <View style={styles.form}>
              <AuthInput
                label="Correo electrónico"
                placeholder="ejemplo@correo.com"
                icon="mail"
                value={email}
                onChangeText={handleEmailChange}
                onChange={handleEmailNativeChange}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                error={errors.email}
              />

              <AuthInput
                label="Contraseña"
                placeholder="••••••••"
                isPassword
                value={password}
                onChangeText={handlePasswordChange}
                onChange={handlePasswordNativeChange}
                autoCapitalize="none"
                autoComplete="password"
                error={errors.password}
              />

              <AuthButton
                title="Crear cuenta"
                onPress={handleRegister}
                isLoading={isLoading}
                disabled={isLoading}
                style={styles.registerButton}
              />
            </View>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>¿Ya tienes cuenta? </Text>
              <Pressable
                onPress={() => {
                  console.log('[auth][register] login link pressed');
                  router.replace('/(auth)/login');
                }}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityRole="button"
              >
                <Text style={styles.loginLink}>Inicia sesión</Text>
              </Pressable>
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
  registerButton: {
    marginTop: 8,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingVertical: 32,
  },
  loginText: {
    color: AuthColors.textSecondary,
    fontSize: 14,
  },
  loginLink: {
    color: AuthColors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
