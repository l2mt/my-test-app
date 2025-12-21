import { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  Text,
  type TextInputProps,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { AuthColors } from '@/constants/auth-theme';

type AuthInputProps = TextInputProps & {
  label?: string;
  icon?: keyof typeof MaterialIcons.glyphMap;
  isPassword?: boolean;
  error?: string;
};

export function AuthInput({
  label,
  icon,
  isPassword = false,
  error,
  style,
  ...props
}: AuthInputProps) {
  const [isSecure, setIsSecure] = useState(isPassword);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.container,
          isFocused && styles.containerFocused,
          error && styles.containerError,
        ]}
      >
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={AuthColors.placeholder}
          secureTextEntry={isSecure}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setIsSecure(!isSecure)}
            style={styles.iconContainer}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons
              name={isSecure ? 'visibility' : 'visibility-off'}
              size={20}
              color={AuthColors.placeholder}
            />
          </Pressable>
        ) : icon ? (
          <View style={styles.iconContainer}>
            <MaterialIcons name={icon} size={20} color={AuthColors.placeholder} />
          </View>
        ) : null}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    color: AuthColors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AuthColors.inputBackground,
    borderWidth: 1,
    borderColor: AuthColors.inputBorder,
    borderRadius: 12,
    height: 48,
    overflow: 'hidden',
  },
  containerFocused: {
    borderColor: AuthColors.inputBorderFocused,
  },
  containerError: {
    borderColor: AuthColors.error,
  },
  input: {
    flex: 1,
    color: AuthColors.textPrimary,
    fontSize: 16,
    paddingHorizontal: 16,
    height: '100%',
  },
  iconContainer: {
    paddingRight: 16,
  },
  errorText: {
    color: AuthColors.error,
    fontSize: 12,
    marginTop: 2,
  },
});
