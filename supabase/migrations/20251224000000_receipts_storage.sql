-- =====================================================
-- RECEIPTS STORAGE
-- =====================================================

-- Add receipt_url column to expenses table
alter table public.expenses 
  add column if not exists receipt_url text;

-- Create storage bucket for receipts
insert into storage.buckets (id, name, public)
values ('receipts', 'receipts', false)
on conflict do nothing;

-- =====================================================
-- STORAGE POLICIES
-- =====================================================

-- Policy: Users can upload receipts to their own folder
create policy "Users can upload own receipts"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'receipts' and 
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Policy: Users can view their own receipts
create policy "Users can view own receipts"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'receipts' and 
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Policy: Users can delete their own receipts
create policy "Users can delete own receipts"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'receipts' and 
    (storage.foldername(name))[1] = auth.uid()::text
  );
