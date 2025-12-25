import { AddExpenseFAB } from '@/components/expenses/add-expense-fab';
import { CategoriesGrid } from '@/components/expenses/categories-grid';
import { MonthlySummaryCard } from '@/components/expenses/monthly-summary-card';
import { RecentActivity } from '@/components/expenses/recent-activity';
import { ScreenHeader } from '@/components/screen-header';
import { AppColors, type AppTheme } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useMonthlySummary, useRecentExpenses, useWeeklyTotals } from '@/hooks/use-expenses';
import { Stack, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function PersonalExpensesScreen() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];
  const router = useRouter();

  const currentMonth = new Date();
  
  const { data: categories = [], isLoading: loadingCategories } = useMonthlySummary(currentMonth);
  const { data: weeklyTotals = [], isLoading: loadingWeekly } = useWeeklyTotals(currentMonth);
  const { data: recentExpenses = [], isLoading: loadingRecent } = useRecentExpenses(5);

  // Calculate total for the month
  const monthTotal = categories.reduce((sum, cat) => sum + cat.total_amount, 0);
  
  // Transform weekly data for chart
  const weeklyData = weeklyTotals.map(w => w.total_amount);
  
  // Calculate current week index
  const currentWeekIndex = Math.floor((currentMonth.getDate() - 1) / 7);

  const handleAddExpense = () => {
    router.push('/add-expense');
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
          totalAmount={monthTotal}
          weeklyData={weeklyData}
          currentWeekIndex={currentWeekIndex}
          isLoading={loadingWeekly}
        />

        <CategoriesGrid
          categories={categories}
          isLoading={loadingCategories}
        />

        <RecentActivity
          expenses={recentExpenses}
          isLoading={loadingRecent}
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
