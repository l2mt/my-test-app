import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Expense } from '@/services/expenses-service';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { TransactionItem } from './transaction-item';

type RecentActivityProps = {
  expenses: Expense[];
  onExpensePress?: (expense: Expense) => void;
  onSeeAllPress?: () => void;
  isLoading?: boolean;
};

export function RecentActivity({
  expenses = [],
  onExpensePress,
  onSeeAllPress,
  isLoading = false,
}: RecentActivityProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Actividad Reciente
        </Text>
        {onSeeAllPress && (
          <Pressable onPress={onSeeAllPress}>
            <Text style={[styles.seeAllButton, { color: colors.primary }]}>Ver Todo</Text>
          </Pressable>
        )}
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : expenses.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No hay gastos registrados
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {expenses.map((expense) => (
            <TransactionItem
              key={expense.id}
              expense={expense}
              onPress={onExpensePress ? () => onExpensePress(expense) : undefined}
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
    paddingBottom: 24,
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
  list: {
    gap: 12,
  },
  loadingContainer: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
});
