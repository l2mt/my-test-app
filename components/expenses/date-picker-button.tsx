import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

type DatePickerButtonProps = {
  value: Date;
  onChange: (date: Date) => void;
};

export function DatePickerButton({ value, onChange }: DatePickerButtonProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];
  const [showPicker, setShowPicker] = useState(false);
  const cardBackground = colorScheme === 'light' ? colors.cardBackground : '#1c2630';
  const softBorderColor = colorScheme === 'light' ? '#e5e7eb' : '#1f2937';

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hoy';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Ayer';
    }

    const weekday = date.toLocaleDateString('es-ES', { weekday: 'short' });
    const day = date.getDate();
    const month = date.toLocaleDateString('es-ES', { month: 'short' });
    const year = date.getFullYear();

    return `${weekday}, ${day} ${month} ${year}`;
  };

  const handleChange = (_: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  return (
    <>
      <Pressable
        onPress={() => setShowPicker(true)}
        style={({ pressed }) => [
          styles.container,
          {
            backgroundColor: cardBackground,
            borderColor: softBorderColor,
          },
          pressed && { borderColor: colors.primary + '80', opacity: 0.9 },
        ]}
      >
        <View style={styles.content}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: colors.primary + '15' },
            ]}
          >
            <MaterialIcons name="calendar-today" size={20} color={colors.primary} />
          </View>
          <View style={styles.textContainer}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>FECHA</Text>
            <Text style={[styles.value, { color: colors.textPrimary }]}>
              {formatDate(value)}
            </Text>
          </View>
        </View>
        <MaterialIcons name="chevron-right" size={24} color={colors.textSecondary} />
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={value}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          maximumDate={new Date()}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    gap: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
});
