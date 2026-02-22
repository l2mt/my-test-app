import { AppColors } from '@/constants/app-colors';
import { CategoryColors } from '@/constants/category-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type CategoryCardProps = {
  iconName: React.ComponentProps<typeof MaterialIcons>['name'];
  categoryName: string;
  amount: number;
  colorKey: keyof typeof CategoryColors;
  onPress?: () => void;
};

export function CategoryCard({
  iconName,
  categoryName,
  amount,
  colorKey,
  onPress,
}: CategoryCardProps) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];

  const categoryColor = colorKey in CategoryColors ? CategoryColors[colorKey] : null;
  const iconColor = categoryColor?.icon ?? colors.textSecondary;
  const iconBgColor = categoryColor?.bg[theme] ?? colors.cardBackground;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.cardBorder,
        },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={styles.backgroundIcon}>
        <MaterialIcons name={iconName} size={80} color={iconColor} style={{ opacity: 0.03 }} />
      </View>

      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
          <MaterialIcons name={iconName} size={24} color={iconColor} />
        </View>

        <View style={styles.textContainer}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            {categoryName}
          </Text>
          <Text style={[styles.amount, { color: colors.textPrimary }]}>
            ${amount.toFixed(2)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    minHeight: 100,
    position: 'relative',
    overflow: 'hidden',
  },
  backgroundIcon: {
    position: 'absolute',
    top: -8,
    right: -8,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 8,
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
    fontSize: 12,
    fontWeight: '500',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
  },
});
