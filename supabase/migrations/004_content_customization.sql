-- Codelora Dev — product badges and structured editable site content
-- Additive migration: apply before deploying the matching application code.

begin;

alter table public.products
  add column if not exists highlight_badges text[] not null default '{}';

alter table public.site_settings
  add column if not exists content_config jsonb not null default '{}'::jsonb
  check (jsonb_typeof(content_config) = 'object');

update public.products
set highlight_badges = array['Garansi Revisi Dosen']
where category = 'akademik'
  and cardinality(highlight_badges) = 0;

commit;
