import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { ExpenseCategory } from '@/services/expenses-service';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CategoryChip } from './category-chip';

type CategorySelectorProps = {
  categories: ExpenseCategory[];
  selectedId: string | null;
  onSelect: (categoryId: string) => void;
  isLoading?: boolean;
};

export function CategorySelector({
  categories,
  selectedId,
  onSelect,
  isLoading = false,
}: CategorySelectorProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Categoría</Text>
      
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {categories.map((category) => (
            <CategoryChip
              key={category.id}
              id={category.id}
              iconName={category.icon_name as any}
              label={category.name}
              isSelected={category.id === selectedId}
              onPress={() => onSelect(category.id)}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 12,
  },
  loadingContainer: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
});
