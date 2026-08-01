-- Replace the placeholder with the UUID from Authentication > Users.
-- Do not send the UUID together with passwords or secret keys.

insert into public.admin_profiles (user_id, role)
values ('REPLACE_WITH_AUTH_USER_UUID'::uuid, 'admin')
on conflict (user_id) do update set role = excluded.role;

select user_id, role, created_at
from public.admin_profiles
where user_id = 'REPLACE_WITH_AUTH_USER_UUID'::uuid;
