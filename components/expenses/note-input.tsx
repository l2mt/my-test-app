import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

type NoteInputProps = {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
};

export function NoteInput({
  value,
  onChange,
  placeholder = 'Escribe detalles del gasto (opcional)...',
}: NoteInputProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];
  const [isFocused, setIsFocused] = useState(false);
  const cardBackground = colorScheme === 'light' ? colors.cardBackground : '#1c2630';
  const softBorderColor = colorScheme === 'light' ? '#e5e7eb' : '#1f2937';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: cardBackground,
          borderColor: isFocused ? colors.primary : softBorderColor,
          shadowColor: isFocused ? colors.primary : '#000',
          shadowOpacity: isFocused ? 0.18 : 0.08,
          elevation: isFocused ? 4 : 2,
        },
      ]}
    >
      <View style={styles.labelContainer}>
        <MaterialIcons name="edit-note" size={16} color={colors.textSecondary} />
        <Text style={[styles.label, { color: colors.textSecondary }]}>NOTA</Text>
      </View>
      <TextInput
        style={[
          styles.input,
          {
            color: colors.textPrimary,
          },
        ]}
        value={value}
        onChangeText={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary + '60'}
        selectionColor={colors.primary}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  input: {
    fontSize: 16,
    minHeight: 60,
    padding: 0,
  },
});
