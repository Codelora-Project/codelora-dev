-- Security constraints and atomic content ordering.
-- Run manually in each Supabase project after reviewing the migration.

begin;

alter table public.products
  add constraint products_demo_url_http_check
    check (demo_url is null or demo_url ~* '^https?://'),
  add constraint products_thumbnail_path_check
    check (thumbnail_path ~* '^https?://' or thumbnail_path ~* '^[0-9a-f-]{36}/');

alter table public.testimonials
  add constraint testimonials_avatar_path_check
    check (avatar_path is null or avatar_path ~* '^https?://' or avatar_path ~* '^[0-9a-f-]{36}/');

alter table public.site_settings
  add constraint site_settings_site_url_http_check
    check (site_url ~* '^https?://'),
  add constraint site_settings_instagram_url_http_check
    check (instagram_url is null or instagram_url ~* '^https?://'),
  add constraint site_settings_tiktok_url_http_check
    check (tiktok_url is null or tiktok_url ~* '^https?://'),
  add constraint site_settings_logo_path_check
    check (logo_path is null or logo_path ~* '^https?://' or logo_path ~* '^[0-9a-f-]{36}/'),
  add constraint site_settings_footer_logo_path_check
    check (footer_logo_path is null or footer_logo_path ~* '^https?://' or footer_logo_path ~* '^[0-9a-f-]{36}/'),
  add constraint site_settings_favicon_path_check
    check (favicon_path is null or favicon_path ~* '^https?://' or favicon_path ~* '^[0-9a-f-]{36}/'),
  add constraint site_settings_og_image_path_check
    check (og_image_path is null or og_image_path ~* '^https?://' or og_image_path ~* '^[0-9a-f-]{36}/');

create or replace function public.swap_content_order(
  target_collection text,
  target_id uuid,
  target_direction integer
)
returns boolean
language plpgsql
set search_path = public
as $$
declare
  current_order integer;
  neighbor_id uuid;
  neighbor_order integer;
begin
  if not public.is_admin() then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;
  if target_direction not in (-1, 1) then
    raise exception 'Direction must be -1 or 1' using errcode = '22023';
  end if;

  if target_collection = 'faqs' then
    select sort_order into current_order from public.faqs where id = target_id and status <> 'archived' for update;
    if current_order is null then return false; end if;
    if target_direction = -1 then
      select id, sort_order into neighbor_id, neighbor_order from public.faqs
      where status <> 'archived' and sort_order < current_order order by sort_order desc limit 1 for update;
    else
      select id, sort_order into neighbor_id, neighbor_order from public.faqs
      where status <> 'archived' and sort_order > current_order order by sort_order asc limit 1 for update;
    end if;
    if neighbor_id is null then return false; end if;
    update public.faqs set sort_order = case id when target_id then neighbor_order else current_order end
    where id in (target_id, neighbor_id);
  elsif target_collection = 'testimonials' then
    select sort_order into current_order from public.testimonials where id = target_id and status <> 'archived' for update;
    if current_order is null then return false; end if;
    if target_direction = -1 then
      select id, sort_order into neighbor_id, neighbor_order from public.testimonials
      where status <> 'archived' and sort_order < current_order order by sort_order desc limit 1 for update;
    else
      select id, sort_order into neighbor_id, neighbor_order from public.testimonials
      where status <> 'archived' and sort_order > current_order order by sort_order asc limit 1 for update;
    end if;
    if neighbor_id is null then return false; end if;
    update public.testimonials set sort_order = case id when target_id then neighbor_order else current_order end
    where id in (target_id, neighbor_id);
  else
    raise exception 'Unsupported collection' using errcode = '22023';
  end if;

  return true;
end;
$$;

revoke all on function public.swap_content_order(text, uuid, integer) from public;
grant execute on function public.swap_content_order(text, uuid, integer) to authenticated;

commit;
