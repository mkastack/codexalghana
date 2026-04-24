INSERT INTO public.user_roles (user_id, role)
VALUES ('40060e44-b964-40a6-bc97-766354acd056', 'admin')
ON CONFLICT (user_id, role) DO NOTHING;