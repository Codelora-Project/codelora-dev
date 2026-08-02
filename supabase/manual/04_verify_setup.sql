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
where id in ('brand-assets', 'product-images', 'testimonial-avatars')
order by id;

select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public'
  and table_name = 'site_settings'
  and column_name in (
    'logo_path', 'footer_logo_path', 'favicon_path', 'og_image_path',
    'tagline', 'footer_description', 'business_email', 'business_hours',
    'announcement_enabled', 'announcement_text'
  )
order by column_name;

select routine_name, security_type
from information_schema.routines
where routine_schema = 'public'
  and routine_name in ('is_admin', 'swap_content_order')
order by routine_name;

select table_name, constraint_name
from information_schema.table_constraints
where table_schema = 'public'
  and constraint_name in (
    'products_demo_url_http_check', 'products_thumbnail_path_check',
    'testimonials_avatar_path_check', 'site_settings_site_url_http_check',
    'site_settings_instagram_url_http_check', 'site_settings_tiktok_url_http_check',
    'site_settings_logo_path_check', 'site_settings_footer_logo_path_check',
    'site_settings_favicon_path_check', 'site_settings_og_image_path_check'
  )
order by table_name, constraint_name;
