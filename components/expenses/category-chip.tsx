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

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        isSelected
          ? {
              backgroundColor: colors.primary,
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }
          : {
              backgroundColor: colorScheme === 'light' ? '#e5e7eb' : colors.cardBackground,
            },
        pressed && { opacity: 0.8 },
      ]}
    >
      <MaterialIcons
        name={iconName}
        size={18}
        color={isSelected ? '#FFFFFF' : colors.textSecondary}
      />
      <Text
        style={[
          styles.label,
          { color: isSelected ? '#FFFFFF' : colors.textPrimary },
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
