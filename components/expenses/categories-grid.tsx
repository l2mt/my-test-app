import { AppColors } from '@/constants/app-colors';
import { CategoryColors } from '@/constants/category-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { MonthlyCategoryTotal } from '@/services/expenses-service';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { CategoryCard } from './category-card';

type CategoriesGridProps = {
  categories: MonthlyCategoryTotal[];
  onCategoryPress?: (categoryId: string) => void;
  onSeeAllPress?: () => void;
  isLoading?: boolean;
};

export function CategoriesGrid({
  categories = [],
  onCategoryPress,
  onSeeAllPress,
  isLoading = false,
}: CategoriesGridProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  // Take top 4 categories
  const topCategories = categories.slice(0, 4);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Categorías</Text>
        {onSeeAllPress && (
          <Pressable onPress={onSeeAllPress}>
            <Text style={[styles.seeAllButton, { color: colors.primary }]}>Ver Todas</Text>
          </Pressable>
        )}
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <View style={styles.grid}>
          {topCategories.map((category) => (
            <CategoryCard
              key={category.category_id}
              iconName={category.icon_name as any}
              categoryName={category.category_name}
              amount={category.total_amount}
              colorKey={category.color_key as keyof typeof CategoryColors}
              onPress={() => onCategoryPress?.(category.category_id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  seeAllButton: {
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  loadingContainer: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
