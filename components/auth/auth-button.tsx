import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  type ViewStyle,
} from 'react-native';
import { AuthColors } from '@/constants/auth-theme';

type AuthButtonProps = {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'text';
  style?: ViewStyle;
};

export function AuthButton({
  title,
  onPress,
  isLoading = false,
  disabled = false,
  variant = 'primary',
  style,
}: AuthButtonProps) {
  const isDisabled = disabled || isLoading;

  if (variant === 'text') {
    return (
      <Pressable onPress={onPress} disabled={isDisabled}>
        <Text style={[styles.textButton, isDisabled && styles.textButtonDisabled]}>
          {title}
        </Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        isDisabled && styles.buttonDisabled,
        pressed && !isDisabled && styles.buttonPressed,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={AuthColors.textPrimary} />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: AuthColors.primary,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: AuthColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },
  buttonText: {
    color: AuthColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  textButton: {
    color: AuthColors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  textButtonDisabled: {
    opacity: 0.6,
  },
});
