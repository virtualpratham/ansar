-- A new project needs the bucket itself in addition to the existing object policies.
-- Keep any existing bucket and its files unchanged.
insert into storage.buckets (id, name, public, file_size_limit)
values ('product-images', 'product-images', false, 10485760)
on conflict (id) do nothing;

grant execute on function public.has_role(uuid, public.app_role) to authenticated;
