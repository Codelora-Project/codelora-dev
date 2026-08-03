-- Roll back product badges and structured site content.
-- This permanently removes saved badge and content configuration data when executed.

begin;

alter table public.products drop column if exists highlight_badges;
alter table public.site_settings drop column if exists content_config;

commit;
