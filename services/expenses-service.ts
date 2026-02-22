import { supabase } from '@/lib/supabase';
import {
  addDays,
  getMonthDateRange,
  parseLocalDateString,
  toLocalDateString,
} from '@/utils/date';

const RECEIPTS_BUCKET = 'receipts';

const extractReceiptPath = (receiptRef: string): string => {
  if (!receiptRef) return '';
  const marker = `/${RECEIPTS_BUCKET}/`;
  const markerIndex = receiptRef.indexOf(marker);
  const pathWithQuery =
    markerIndex === -1
      ? receiptRef
      : receiptRef.slice(markerIndex + marker.length);
  return pathWithQuery.split('?')[0];
};

export type Expense = {
  id: string;
  user_id: string;
  category_id: string;
  amount: number;
  description: string | null;
  expense_date: string;
  receipt_url: string | null; // Storage path in receipts bucket
  created_at: string;
  updated_at: string;
  category?: ExpenseCategory;
};

export type ExpenseCategory = {
  id: string;
  name: string;
  icon_name: string;
  color_key: string;
  is_system: boolean;
};

export type MonthlyCategoryTotal = {
  category_id: string;
  category_name: string;
  icon_name: string;
  color_key: string;
  month: string;
  total_amount: number;
  transaction_count: number;
};

export type WeeklyTotal = {
  week_start: string;
  total_amount: number;
};

const coerceNumber = (value: unknown, fallback = 0): number => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
};

const normalizeDateString = (value: string): string => {
  if (!value) return value;
  return value.includes('T') ? toLocalDateString(new Date(value)) : value;
};

const normalizeExpense = (expense: Expense): Expense => ({
  ...expense,
  amount: coerceNumber((expense as Expense & { amount: unknown }).amount),
});

const normalizeMonthlyTotal = (
  row: MonthlyCategoryTotal
): MonthlyCategoryTotal => ({
  ...row,
  month: normalizeDateString(row.month),
  total_amount: coerceNumber(
    (row as MonthlyCategoryTotal & { total_amount: unknown }).total_amount
  ),
  transaction_count: coerceNumber(
    (row as MonthlyCategoryTotal & { transaction_count: unknown }).transaction_count
  ),
});

const normalizeWeeklyTotal = (row: WeeklyTotal): WeeklyTotal => ({
  ...row,
  week_start: normalizeDateString(row.week_start),
  total_amount: coerceNumber(
    (row as WeeklyTotal & { total_amount: unknown }).total_amount
  ),
});

export const ExpensesService = {
  /**
   * Fetch all available categories (system + user's own)
   */
  async getCategories(): Promise<ExpenseCategory[]> {
    const { data, error } = await supabase
      .from('expense_categories')
      .select('*')
      .order('name');

    if (error) throw error;
    return data || [];
  },

  /**
   * Fetch expenses for a date range
   */
  async getExpenses(startDate: string, endDate: string): Promise<Expense[]> {
    const { data, error } = await supabase
      .from('expenses')
      .select(`
        *,
        category:expense_categories(*)
      `)
      .gte('expense_date', startDate)
      .lte('expense_date', endDate)
      .order('expense_date', { ascending: false });

    if (error) throw error;
    return (data || []).map((expense) => normalizeExpense(expense));
  },

  /**
   * Fetch recent expenses (limit)
   */
  async getRecentExpenses(limit: number): Promise<Expense[]> {
    const { data, error } = await supabase
      .from('expenses')
      .select(`
        *,
        category:expense_categories(*)
      `)
      .order('expense_date', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return (data || []).map((expense) => normalizeExpense(expense));
  },

  /**
   * Fetch a single expense by ID
   */
  async getExpenseById(expenseId: string): Promise<Expense> {
    const { data, error } = await supabase
      .from('expenses')
      .select(`
        *,
        category:expense_categories(*)
      `)
      .eq('id', expenseId)
      .single();

    if (error) throw error;
    return normalizeExpense(data);
  },

  /**
   * Get monthly totals by category
   */
  async getMonthlyCategoryTotals(month: Date): Promise<MonthlyCategoryTotal[]> {
    const { start: startOfMonth, end: endOfMonth } = getMonthDateRange(month);

    const { data, error } = await supabase
      .from('monthly_category_totals')
      .select('*')
      .gte('month', startOfMonth)
      .lte('month', endOfMonth);

    if (error) throw error;
    return (data || []).map((row) => normalizeMonthlyTotal(row));
  },

  /**
   * Get weekly totals for current month
   */
  async getWeeklyTotals(month: Date): Promise<WeeklyTotal[]> {
    const { start: startOfMonth, end: endOfMonth } = getMonthDateRange(month);
    const startDate = parseLocalDateString(startOfMonth);
    const rangeStart = toLocalDateString(addDays(startDate, -6));

    const { data, error } = await supabase
      .from('weekly_expense_totals')
      .select('*')
      .gte('week_start', rangeStart)
      .lte('week_start', endOfMonth)
      .order('week_start');

    if (error) throw error;
    return (data || []).map((row) => normalizeWeeklyTotal(row));
  },

  /**
   * Create expense
   */
  async createExpense(
    expense: Omit<Expense, 'id' | 'user_id' | 'created_at' | 'updated_at'>
  ): Promise<Expense> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      throw new Error('Not authenticated');
    }

    const { data, error } = await supabase
      .from('expenses')
      .insert({
        user_id: user.id,
        category_id: expense.category_id,
        amount: expense.amount,
        description: expense.description,
        expense_date: expense.expense_date,
        receipt_url: expense.receipt_url,
      })
      .select(`
        *,
        category:expense_categories(*)
      `)
      .single();

    if (error) throw error;
    return normalizeExpense(data);
  },

  /**
   * Update expense
   */
  async updateExpense(id: string, updates: Partial<Expense>): Promise<Expense> {
    const { data, error } = await supabase
      .from('expenses')
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        category:expense_categories(*)
      `)
      .single();

    if (error) throw error;
    return normalizeExpense(data);
  },

  /**
   * Delete expense
   */
  async deleteExpense(id: string): Promise<void> {
    const { error } = await supabase.from('expenses').delete().eq('id', id);

    if (error) throw error;
  },

  /**
   * Upload receipt image to Supabase Storage.
   * Returns storage path (bucket-relative), not a public URL.
   */
  async uploadReceipt(expenseId: string, imageUri: string): Promise<string> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const fileName = `${user.id}/${expenseId}_${Date.now()}.jpg`;
    const response = await fetch(imageUri);
    const blob = await response.blob();

    const { error } = await supabase.storage
      .from(RECEIPTS_BUCKET)
      .upload(fileName, blob, { contentType: 'image/jpeg' });

    if (error) throw error;

    return fileName;
  },

  /**
   * Create a signed URL for a private receipt.
   */
  async getReceiptUrl(
    receiptRef: string,
    expiresInSeconds = 60 * 5
  ): Promise<string> {
    const path = extractReceiptPath(receiptRef);
    if (!path) {
      throw new Error('Receipt path missing');
    }

    const { data, error } = await supabase.storage
      .from(RECEIPTS_BUCKET)
      .createSignedUrl(path, expiresInSeconds);

    if (error) throw error;

    return data.signedUrl;
  },

  /**
   * Delete receipt from storage
   */
  async deleteReceipt(receiptRef: string): Promise<void> {
    const path = extractReceiptPath(receiptRef);
    if (!path) return;

    const { error } = await supabase.storage
      .from(RECEIPTS_BUCKET)
      .remove([path]);

    if (error) throw error;
  },
};
