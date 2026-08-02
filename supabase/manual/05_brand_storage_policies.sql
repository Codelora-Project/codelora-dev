-- Run only AFTER manually creating a PUBLIC bucket named `brand-assets`:
-- - file size limit: 2 MB
-- - allowed MIME types: image/jpeg, image/png, image/webp

begin;

create policy "public can view brand assets"
on storage.objects for select to anon, authenticated
using (bucket_id = 'brand-assets');

create policy "admin can upload brand assets"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'brand-assets'
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "admin can update brand assets"
on storage.objects for update to authenticated
using (
  bucket_id = 'brand-assets'
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'brand-assets'
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "admin can delete brand assets"
on storage.objects for delete to authenticated
using (
  bucket_id = 'brand-assets'
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

commit;
