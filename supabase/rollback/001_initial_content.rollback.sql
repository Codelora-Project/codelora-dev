-- DESTRUCTIVE MANUAL ROLLBACK
-- This permanently removes all Codelora content tables and their data.
-- Never run it as a routine fix. Review and back up data first.

begin;

drop policy if exists "public can view codelora media" on storage.objects;
drop policy if exists "admin can upload codelora media" on storage.objects;
drop policy if exists "admin can update codelora media" on storage.objects;
drop policy if exists "admin can delete codelora media" on storage.objects;

drop table if exists public.site_settings;
drop table if exists public.testimonials;
drop table if exists public.faqs;
drop table if exists public.products;
drop table if exists public.admin_profiles;
drop function if exists public.is_admin();
drop function if exists public.set_updated_at();
drop type if exists public.app_role;
drop type if exists public.faq_category;
drop type if exists public.product_category;
drop type if exists public.content_status;

commit;
