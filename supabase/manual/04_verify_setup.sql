-- Read-only verification. Expected counts before seed: zero content rows.

select table_name
from information_schema.tables
where table_schema = 'public'
  and table_name in ('admin_profiles', 'products', 'faqs', 'testimonials', 'site_settings')
order by table_name;

select schemaname, tablename, policyname, roles, cmd
from pg_policies
where schemaname in ('public', 'storage')
  and tablename in ('admin_profiles', 'products', 'faqs', 'testimonials', 'site_settings', 'objects')
order by schemaname, tablename, policyname;

select
  (select count(*) from public.admin_profiles) as admin_count,
  (select count(*) from public.products) as product_count,
  (select count(*) from public.faqs) as faq_count,
  (select count(*) from public.testimonials) as testimonial_count,
  (select count(*) from public.site_settings) as settings_count;

select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
where id in ('product-images', 'testimonial-avatars')
order by id;
