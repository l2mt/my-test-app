import { AddExpenseFAB } from '@/components/expenses/add-expense-fab';
import { CategoriesGrid } from '@/components/expenses/categories-grid';
import { MonthlySummaryCard } from '@/components/expenses/monthly-summary-card';
import { RecentActivity } from '@/components/expenses/recent-activity';
import { ScreenHeader } from '@/components/screen-header';
import { AppColors, type AppTheme } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useMonthlySummary, useRecentExpenses, useWeeklyTotals } from '@/hooks/use-expenses';
import type { Expense } from '@/services/expenses-service';
import { addDays, getWeekStart, toLocalDateString } from '@/utils/date';
import { Stack, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function PersonalExpensesScreen() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];
  const router = useRouter();

  const currentMonth = useMemo(() => new Date(), []);

  const { data: categories = [], isLoading: loadingCategories } = useMonthlySummary(currentMonth);
  const { data: weeklyTotals = [], isLoading: loadingWeekly } = useWeeklyTotals(currentMonth);
  const { data: recentExpenses = [], isLoading: loadingRecent } = useRecentExpenses(5);

  // Calculate total for the month
  const monthTotal = categories.reduce((sum, cat) => sum + cat.total_amount, 0);

  const monthName = useMemo(
    () => currentMonth.toLocaleDateString('es-ES', { month: 'long' }),
    [currentMonth]
  );

  const weekStarts = useMemo(() => {
    const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    const firstWeekStart = getWeekStart(startOfMonth);
    const lastWeekStart = getWeekStart(endOfMonth);

    const weeks: string[] = [];
    let cursor = firstWeekStart;
    while (cursor <= lastWeekStart) {
      weeks.push(toLocalDateString(cursor));
      cursor = addDays(cursor, 7);
    }
    return weeks;
  }, [currentMonth]);

  const weeklyData = useMemo(() => {
    const totalsByWeek = new Map(
      weeklyTotals.map((week) => [week.week_start, week.total_amount] as const)
    );
    return weekStarts.map((weekStart) => totalsByWeek.get(weekStart) ?? 0);
  }, [weekStarts, weeklyTotals]);

  const weeklyLabels = useMemo(
    () => weekStarts.map((_, index) => `Sem ${index + 1}`),
    [weekStarts]
  );

  const currentWeekIndex = useMemo(() => {
    const today = new Date();
    const isCurrentMonth =
      today.getFullYear() === currentMonth.getFullYear() &&
      today.getMonth() === currentMonth.getMonth();
    if (!isCurrentMonth) {
      return -1;
    }
    const currentWeekStart = toLocalDateString(getWeekStart(today));
    return weekStarts.indexOf(currentWeekStart);
  }, [currentMonth, weekStarts]);

  const handleAddExpense = () => {
    router.push('/(app)/personal-expenses/add-expense');
  };

  const handleExpensePress = (expense: Expense) => {
    router.push({
      pathname: '/(app)/personal-expenses/[expenseId]',
      params: { expenseId: expense.id },
    });
  };

  const handleNotifications = () => {
    // TODO: Navigate to notifications
    console.log('Notifications');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <ScreenHeader
        title="Mis Gastos"
        subtitle="Resumen Financiero"
        showAvatar
        rightAction={{
          iconName: 'notifications',
          onPress: handleNotifications,
          badge: false,
        }}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <MonthlySummaryCard
          monthName={monthName}
          totalAmount={monthTotal}
          weeklyData={weeklyData}
          currentWeekIndex={currentWeekIndex}
          weeklyLabels={weeklyLabels}
          isLoading={loadingWeekly}
        />

        <CategoriesGrid
          categories={categories}
          isLoading={loadingCategories}
        />

        <RecentActivity
          expenses={recentExpenses}
          isLoading={loadingRecent}
          onExpensePress={handleExpensePress}
        />
      </ScrollView>

      <AddExpenseFAB onPress={handleAddExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 24,
    paddingBottom: 100,
  },
});
