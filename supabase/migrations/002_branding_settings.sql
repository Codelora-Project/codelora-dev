-- Codelora Dev — branding and extended public settings
-- Additive migration: safe to apply before deploying the matching application code.

begin;

alter table public.site_settings
  add column if not exists logo_path text,
  add column if not exists footer_logo_path text,
  add column if not exists favicon_path text,
  add column if not exists og_image_path text,
  add column if not exists tagline text not null default 'Academic & Edu Tech'
    check (char_length(tagline) <= 80),
  add column if not exists footer_description text not null default 'Platform pendampingan koding & bantuan akademik terpercaya untuk mahasiswa dan siswa. Pengerjaan cepat, harga transparan & bisa nego, garansi revisi dosen.'
    check (char_length(footer_description) between 30 and 300),
  add column if not exists business_email text,
  add column if not exists business_hours text
    check (business_hours is null or char_length(business_hours) <= 120),
  add column if not exists announcement_enabled boolean not null default false,
  add column if not exists announcement_text text
    check (announcement_text is null or char_length(announcement_text) <= 160);

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'site_settings_active_announcement_check'
      and conrelid = 'public.site_settings'::regclass
  ) then
    alter table public.site_settings
      add constraint site_settings_active_announcement_check
      check (
        not announcement_enabled
        or char_length(trim(coalesce(announcement_text, ''))) between 5 and 160
      );
  end if;
end;
$$;

commit;
