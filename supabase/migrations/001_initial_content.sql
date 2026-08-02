-- Codelora Dev — initial content schema
-- Review this file before running it manually in Supabase SQL Editor.
-- It creates new objects only and does not connect to or modify a remote project by itself.

begin;

create type public.content_status as enum ('draft', 'published', 'archived');
create type public.product_category as enum ('akademik', 'kreatif_lainnya');
create type public.faq_category as enum ('akademik', 'umum');
create type public.app_role as enum ('admin');

create table public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'admin',
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 5 and 180),
  category public.product_category not null,
  thumbnail_path text not null,
  short_description text not null check (char_length(short_description) >= 20),
  full_description text not null check (char_length(full_description) >= 20),
  featured boolean not null default false,
  price_amount integer not null check (price_amount >= 0),
  negotiable boolean not null default false,
  estimate text not null,
  tags text[] not null default '{}',
  features text[] not null default '{}',
  demo_url text,
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_publish_time_check check (status <> 'published' or published_at is not null)
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(question) >= 10),
  answer text not null check (char_length(answer) >= 20),
  category public.faq_category not null,
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint faqs_publish_time_check check (status <> 'published' or published_at is not null)
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) >= 2),
  customer_role text not null check (char_length(customer_role) >= 2),
  body text not null check (char_length(body) >= 20),
  rating smallint not null check (rating between 1 and 5),
  category public.product_category not null,
  avatar_path text,
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint testimonials_publish_time_check check (status <> 'published' or published_at is not null)
);

create table public.site_settings (
  singleton_key text primary key default 'global' check (singleton_key = 'global'),
  business_name text not null,
  whatsapp_number text not null check (whatsapp_number ~ '^[0-9]{8,15}$'),
  whatsapp_default_message text not null,
  site_url text not null,
  instagram_url text,
  tiktok_url text,
  seo_title text not null check (char_length(seo_title) >= 10),
  seo_description text not null check (char_length(seo_description) >= 30),
  updated_at timestamptz not null default now()
);

create index products_public_catalog_idx on public.products (status, category, sort_order, updated_at desc);
create index products_featured_idx on public.products (status, featured, sort_order) where featured = true;
create index faqs_public_order_idx on public.faqs (status, sort_order);
create index testimonials_public_order_idx on public.testimonials (status, sort_order);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_set_updated_at before update on public.products
for each row execute function public.set_updated_at();
create trigger faqs_set_updated_at before update on public.faqs
for each row execute function public.set_updated_at();
create trigger testimonials_set_updated_at before update on public.testimonials
for each row execute function public.set_updated_at();
create trigger site_settings_set_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_profiles
    where user_id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.admin_profiles enable row level security;
alter table public.products enable row level security;
alter table public.faqs enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;

create policy "admin can read own profile"
on public.admin_profiles for select to authenticated
using (user_id = (select auth.uid()));

create policy "public can read published products"
on public.products for select to anon, authenticated
using (status = 'published');
create policy "admin can read all products"
on public.products for select to authenticated
using ((select public.is_admin()));
create policy "admin can insert products"
on public.products for insert to authenticated
with check ((select public.is_admin()));
create policy "admin can update products"
on public.products for update to authenticated
using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public can read published faqs"
on public.faqs for select to anon, authenticated
using (status = 'published');
create policy "admin can read all faqs"
on public.faqs for select to authenticated
using ((select public.is_admin()));
create policy "admin can insert faqs"
on public.faqs for insert to authenticated
with check ((select public.is_admin()));
create policy "admin can update faqs"
on public.faqs for update to authenticated
using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public can read published testimonials"
on public.testimonials for select to anon, authenticated
using (status = 'published');
create policy "admin can read all testimonials"
on public.testimonials for select to authenticated
using ((select public.is_admin()));
create policy "admin can insert testimonials"
on public.testimonials for insert to authenticated
with check ((select public.is_admin()));
create policy "admin can update testimonials"
on public.testimonials for update to authenticated
using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public can read site settings"
on public.site_settings for select to anon, authenticated
using (true);
create policy "admin can insert site settings"
on public.site_settings for insert to authenticated
with check ((select public.is_admin()));
create policy "admin can update site settings"
on public.site_settings for update to authenticated
using ((select public.is_admin())) with check ((select public.is_admin()));

commit;
