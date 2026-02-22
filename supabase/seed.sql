-- Optional seed data for local development.
-- Example:
-- insert into public.profiles (id, email, full_name, role)
-- values ('00000000-0000-0000-0000-000000000000', 'admin@ejemplo.com', 'Admin', 'admin');

-- System expense categories (visible to all users)
insert into public.expense_categories (id, user_id, name, icon_name, color_key, is_system) values
  ('00000000-0000-0000-0000-000000000001', null, 'Vehículo', 'directions-car', 'vehicle', true),
  ('00000000-0000-0000-0000-000000000002', null, 'Alimentos', 'restaurant', 'food', true),
  ('00000000-0000-0000-0000-000000000003', null, 'Compras', 'shopping-bag', 'shopping', true),
  ('00000000-0000-0000-0000-000000000004', null, 'Hogar', 'home', 'home', true),
  ('00000000-0000-0000-0000-000000000005', null, 'Combustible', 'local-gas-station', 'fuel', true),
  ('00000000-0000-0000-0000-000000000006', null, 'Café', 'local-cafe', 'coffee', true),
  ('00000000-0000-0000-0000-000000000007', null, 'Entretenimiento', 'movie', 'entertainment', true),
  ('00000000-0000-0000-0000-000000000008', null, 'Servicios', 'receipt', 'services', true),
  ('00000000-0000-0000-0000-000000000009', null, 'Otros', 'category', 'other', true)
on conflict do nothing;
