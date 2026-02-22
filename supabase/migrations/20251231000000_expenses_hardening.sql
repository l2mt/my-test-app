-- =====================================================
-- EXPENSES HARDENING (CATEGORY REQUIRED + SECURE VIEWS)
-- =====================================================

-- Ensure a system "Otros" category exists for legacy rows.
insert into public.expense_categories (id, user_id, name, icon_name, color_key, is_system)
values ('00000000-0000-0000-0000-000000000009', null, 'Otros', 'category', 'other', true)
on conflict (id) do nothing;

-- Backfill any legacy expenses without category.
update public.expenses
set category_id = '00000000-0000-0000-0000-000000000009'
where category_id is null;

-- Enforce category is required and prevent deleting categories in use.
alter table public.expenses drop constraint if exists expenses_category_id_fkey;
alter table public.expenses alter column category_id set not null;
alter table public.expenses
  add constraint expenses_category_id_fkey
  foreign key (category_id) references public.expense_categories(id) on delete restrict;

-- Recreate views with security_invoker and auth filtering.
drop view if exists public.monthly_category_totals;
create view public.monthly_category_totals
with (security_invoker = true) as
select
  e.user_id,
  e.category_id,
  c.name as category_name,
  c.icon_name,
  c.color_key,
  date_trunc('month', e.expense_date)::date as month,
  sum(e.amount) as total_amount,
  count(*) as transaction_count
from public.expenses e
join public.expense_categories c on c.id = e.category_id
where e.user_id = auth.uid()
group by e.user_id, e.category_id, c.name, c.icon_name, c.color_key, date_trunc('month', e.expense_date)::date;

drop view if exists public.weekly_expense_totals;
create view public.weekly_expense_totals
with (security_invoker = true) as
select
  e.user_id,
  date_trunc('week', e.expense_date)::date as week_start,
  sum(e.amount) as total_amount
from public.expenses e
where e.user_id = auth.uid()
group by e.user_id, date_trunc('week', e.expense_date)::date;
