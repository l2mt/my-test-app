-- =====================================================
-- EXPENSE CATEGORIES
-- =====================================================
create table if not exists public.expense_categories (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  icon_name text not null,           -- MaterialIcons name
  color_key text not null,           -- Mapea a CategoryColors
  is_system boolean default false,   -- true = categoría predefinida
  created_at timestamptz default now()
);

alter table public.expense_categories enable row level security;

-- Policies: Users see system categories + their own
create policy "Users can view categories"
  on public.expense_categories for select to authenticated
  using (is_system = true or user_id = auth.uid());

create policy "Users can insert own categories"
  on public.expense_categories for insert to authenticated
  with check (user_id = auth.uid() and is_system = false);

create policy "Users can update own categories"
  on public.expense_categories for update to authenticated
  using (user_id = auth.uid() and is_system = false);

create policy "Users can delete own categories"
  on public.expense_categories for delete to authenticated
  using (user_id = auth.uid() and is_system = false);

-- =====================================================
-- EXPENSES
-- =====================================================
create table if not exists public.expenses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  category_id uuid references public.expense_categories(id) on delete set null,
  amount numeric(12, 2) not null check (amount > 0),
  description text,                -- Nota libre: "Shell Gas Station", "Café con amigos", etc.
  expense_date date not null default current_date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.expenses enable row level security;

create policy "Users can view own expenses"
  on public.expenses for select to authenticated
  using (user_id = auth.uid());

create policy "Users can insert own expenses"
  on public.expenses for insert to authenticated
  with check (user_id = auth.uid());

create policy "Users can update own expenses"
  on public.expenses for update to authenticated
  using (user_id = auth.uid());

create policy "Users can delete own expenses"
  on public.expenses for delete to authenticated
  using (user_id = auth.uid());

-- Trigger for updated_at
create trigger on_expense_updated
  before update on public.expenses
  for each row execute function public.handle_updated_at();

-- Index for date-based queries
create index idx_expenses_user_date on public.expenses(user_id, expense_date desc);

-- =====================================================
-- VIEWS FOR DASHBOARD
-- =====================================================

-- Monthly summary by category
create or replace view public.monthly_category_totals as
select
  e.user_id,
  e.category_id,
  c.name as category_name,
  c.icon_name,
  c.color_key,
  date_trunc('month', e.expense_date) as month,
  sum(e.amount) as total_amount,
  count(*) as transaction_count
from public.expenses e
join public.expense_categories c on c.id = e.category_id
group by e.user_id, e.category_id, c.name, c.icon_name, c.color_key, date_trunc('month', e.expense_date);

-- Weekly totals for bar chart
create or replace view public.weekly_expense_totals as
select
  user_id,
  date_trunc('week', expense_date) as week_start,
  sum(amount) as total_amount
from public.expenses
group by user_id, date_trunc('week', expense_date);
