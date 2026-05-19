-- Supabase schema for products, orders, and admin access.
-- Run this in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "admin_users_select_self"
  on public.admin_users
  for select
  using (auth.uid() = user_id);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null,
  stock integer not null,
  image_url text,
  description text,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "products_read_all"
  on public.products
  for select
  using (true);

create policy "products_admin_insert"
  on public.products
  for insert
  with check (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

create policy "products_admin_update"
  on public.products
  for update
  using (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

create policy "products_admin_delete"
  on public.products
  for delete
  using (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  total numeric not null,
  payment_method text not null,
  status text not null,
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "orders_insert_any"
  on public.orders
  for insert
  with check (true);

create policy "orders_admin_select"
  on public.orders
  for select
  using (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

create policy "orders_admin_update"
  on public.orders
  for update
  using (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

create policy "orders_admin_delete"
  on public.orders
  for delete
  using (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  name text not null,
  price numeric not null,
  qty integer not null
);

alter table public.order_items enable row level security;

create policy "order_items_insert_any"
  on public.order_items
  for insert
  with check (true);

create policy "order_items_admin_select"
  on public.order_items
  for select
  using (exists (
    select 1 from public.admin_users where user_id = auth.uid()
  ));

-- Add your admin user after signup:
-- insert into public.admin_users (user_id) values ('YOUR_AUTH_USER_ID');
