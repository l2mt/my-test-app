import { supabase } from '@/lib/supabase';

export type Expense = {
  id: string;
  user_id: string;
  category_id: string | null;
  amount: number;
  description: string | null;
  expense_date: string;
  receipt_url: string | null;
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
    return data || [];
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
    return data || [];
  },

  /**
   * Get monthly totals by category
   */
  async getMonthlyCategoryTotals(month: Date): Promise<MonthlyCategoryTotal[]> {
    const startOfMonth = new Date(month.getFullYear(), month.getMonth(), 1)
      .toISOString()
      .split('T')[0];
    const endOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0)
      .toISOString()
      .split('T')[0];

    const { data, error } = await supabase
      .from('monthly_category_totals')
      .select('*')
      .gte('month', startOfMonth)
      .lte('month', endOfMonth);

    if (error) throw error;
    return data || [];
  },

  /**
   * Get weekly totals for current month
   */
  async getWeeklyTotals(month: Date): Promise<WeeklyTotal[]> {
    const startOfMonth = new Date(month.getFullYear(), month.getMonth(), 1)
      .toISOString()
      .split('T')[0];
    const endOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0)
      .toISOString()
      .split('T')[0];

    const { data, error } = await supabase
      .from('weekly_expense_totals')
      .select('*')
      .gte('week_start', startOfMonth)
      .lte('week_start', endOfMonth)
      .order('week_start');

    if (error) throw error;
    return data || [];
  },

  /**
   * Create expense
   */
  async createExpense(
    expense: Omit<Expense, 'id' | 'user_id' | 'created_at' | 'updated_at'>
  ): Promise<Expense> {
    const { data, error} = await supabase
      .from('expenses')
      .insert({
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
    return data;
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
    return data;
  },

  /**
   * Delete expense
   */
  async deleteExpense(id: string): Promise<void> {
    const { error } = await supabase.from('expenses').delete().eq('id', id);

    if (error) throw error;
  },

  /**
   * Upload receipt image to Supabase Storage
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
      .from('receipts')
      .upload(fileName, blob, { contentType: 'image/jpeg' });

    if (error) throw error;

    const {
      data: { publicUrl },
    } = supabase.storage.from('receipts').getPublicUrl(fileName);

    return publicUrl;
  },

  /**
   * Delete receipt from storage
   */
  async deleteReceipt(receiptUrl: string): Promise<void> {
    const path = receiptUrl.split('/receipts/')[1];
    if (!path) return;

    const { error } = await supabase.storage.from('receipts').remove([path]);

    if (error) throw error;
  },
};
