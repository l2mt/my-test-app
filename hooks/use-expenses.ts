import { ExpensesService } from '@/services/expenses-service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export function useCategories() {
  return useQuery({
    queryKey: ['expense-categories'],
    queryFn: ExpensesService.getCategories,
  });
}

export function useRecentExpenses(limit = 5) {
  return useQuery({
    queryKey: ['recent-expenses', limit],
    queryFn: () => ExpensesService.getRecentExpenses(limit),
  });
}

export function useMonthlySummary(month: Date) {
  return useQuery({
    queryKey: ['monthly-summary', month.toISOString()],
    queryFn: () => ExpensesService.getMonthlyCategoryTotals(month),
  });
}

export function useWeeklyTotals(month: Date) {
  return useQuery({
    queryKey: ['weekly-totals', month.toISOString()],
    queryFn: () => ExpensesService.getWeeklyTotals(month),
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ExpensesService.createExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
    },
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Parameters<typeof ExpensesService.updateExpense>[1] }) =>
      ExpensesService.updateExpense(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
    },
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ExpensesService.deleteExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
    },
  });
}
