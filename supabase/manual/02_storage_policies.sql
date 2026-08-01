-- Run only AFTER you manually create these PUBLIC buckets in Storage:
-- 1. product-images       (2 MB, image/jpeg,image/png,image/webp)
-- 2. testimonial-avatars  (2 MB, image/jpeg,image/png,image/webp)

begin;

create policy "public can view codelora media"
on storage.objects for select to anon, authenticated
using (bucket_id in ('product-images', 'testimonial-avatars'));

create policy "admin can upload codelora media"
on storage.objects for insert to authenticated
with check (
  bucket_id in ('product-images', 'testimonial-avatars')
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "admin can update codelora media"
on storage.objects for update to authenticated
using (
  bucket_id in ('product-images', 'testimonial-avatars')
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id in ('product-images', 'testimonial-avatars')
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "admin can delete codelora media"
on storage.objects for delete to authenticated
using (
  bucket_id in ('product-images', 'testimonial-avatars')
  and (select public.is_admin())
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

commit;
