import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, Text } from 'react-native';

type CategoryChipProps = {
  id: string;
  iconName: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  isSelected: boolean;
  onPress: () => void;
};

export function CategoryChip({
  iconName,
  label,
  isSelected,
  onPress,
}: CategoryChipProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];
  const inactiveBackground = colorScheme === 'light' ? '#e5e7eb' : '#1c2630';
  const inactiveTextColor = colorScheme === 'light' ? '#374151' : '#cbd5e1';
  const inactiveIconColor = colorScheme === 'light' ? '#6b7280' : '#94a3b8';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        isSelected
          ? {
              backgroundColor: colors.primary,
              borderColor: colors.primary,
              borderWidth: 2,
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 6,
            }
          : {
              backgroundColor: inactiveBackground,
              borderColor: 'transparent',
              borderWidth: 0,
            },
        pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
      ]}
    >
      <MaterialIcons
        name={iconName}
        size={18}
        color={isSelected ? '#FFFFFF' : inactiveIconColor}
      />
      <Text
        style={[
          styles.label,
          {
            color: isSelected ? '#FFFFFF' : inactiveTextColor,
            fontWeight: isSelected ? '700' : '500',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    height: 40,
    borderRadius: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});
