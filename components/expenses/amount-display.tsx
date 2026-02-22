import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

type AmountDisplayProps = {
  value: number;
  onChange: (value: number) => void;
};

export function AmountDisplay({ value, onChange }: AmountDisplayProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  const [displayValue, setDisplayValue] = useState(value > 0 ? value.toFixed(2) : '');

  const handleChange = (text: string) => {
    // Remove non-numeric characters except decimal point
    const cleaned = text.replace(/[^0-9.]/g, '');
    
    // Prevent multiple decimal points
    const parts = cleaned.split('.');
    const formatted = parts.length > 2 
      ? `${parts[0]}.${parts.slice(1).join('')}`
      : cleaned;

    setDisplayValue(formatted);
    
    const numericValue = parseFloat(formatted) || 0;
    onChange(numericValue);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>MONTO</Text>
      <View style={styles.inputContainer}>
        <Text style={[styles.currencySymbol, { color: colors.textPrimary }]}>$</Text>
        <TextInput
          style={[styles.input, { color: colors.textPrimary }]}
          value={displayValue}
          onChangeText={handleChange}
          keyboardType="decimal-pad"
          placeholder="0.00"
          placeholderTextColor={colors.textSecondary + '40'}
          selectionColor={colors.primary}
          selectTextOnFocus
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.6,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currencySymbol: {
    fontSize: 48,
    fontWeight: '800',
    marginRight: 4,
  },
  input: {
    fontSize: 48,
    fontWeight: '800',
    textAlign: 'center',
    minWidth: 120,
  },
});
