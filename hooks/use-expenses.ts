import { ExpensesService } from '@/services/expenses-service';
import { getMonthKey } from '@/utils/date';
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

export function useExpense(expenseId?: string | null) {
  return useQuery({
    queryKey: ['expense', expenseId],
    queryFn: () => ExpensesService.getExpenseById(expenseId ?? ''),
    enabled: !!expenseId,
  });
}

export function useReceiptUrl(receiptRef?: string | null) {
  return useQuery({
    queryKey: ['receipt-url', receiptRef],
    queryFn: () => ExpensesService.getReceiptUrl(receiptRef ?? ''),
    enabled: !!receiptRef,
  });
}

export function useMonthlySummary(month: Date) {
  const monthKey = getMonthKey(month);
  return useQuery({
    queryKey: ['monthly-summary', monthKey],
    queryFn: () => ExpensesService.getMonthlyCategoryTotals(month),
  });
}

export function useWeeklyTotals(month: Date) {
  const monthKey = getMonthKey(month);
  return useQuery({
    queryKey: ['weekly-totals', monthKey],
    queryFn: () => ExpensesService.getWeeklyTotals(month),
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ExpensesService.createExpense,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
      if (data?.id) {
        queryClient.invalidateQueries({ queryKey: ['expense', data.id] });
      }
    },
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Parameters<typeof ExpensesService.updateExpense>[1] }) =>
      ExpensesService.updateExpense(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
      if (data?.id) {
        queryClient.invalidateQueries({ queryKey: ['expense', data.id] });
      }
    },
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ExpensesService.deleteExpense,
    onSuccess: (_data, expenseId) => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
      if (expenseId) {
        queryClient.removeQueries({ queryKey: ['expense', expenseId] });
      }
    },
  });
}
