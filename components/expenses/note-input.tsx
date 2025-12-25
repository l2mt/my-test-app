import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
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

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.cardBorder,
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
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary + '60'}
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
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    fontSize: 16,
    minHeight: 60,
    padding: 0,
  },
});
