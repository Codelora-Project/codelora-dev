begin;

drop function if exists public.swap_content_order(text, uuid, integer);

alter table public.products
  drop constraint if exists products_demo_url_http_check,
  drop constraint if exists products_thumbnail_path_check;
alter table public.testimonials
  drop constraint if exists testimonials_avatar_path_check;
alter table public.site_settings
  drop constraint if exists site_settings_site_url_http_check,
  drop constraint if exists site_settings_instagram_url_http_check,
  drop constraint if exists site_settings_tiktok_url_http_check,
  drop constraint if exists site_settings_logo_path_check,
  drop constraint if exists site_settings_footer_logo_path_check,
  drop constraint if exists site_settings_favicon_path_check,
  drop constraint if exists site_settings_og_image_path_check;

commit;
