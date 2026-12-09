-- ============================================================
--  DapurNaya — Skema Supabase
--  Jalankan seluruh file ini di Supabase SQL Editor.
--  File ini aman dijalankan ulang (idempotent).
-- ============================================================

-- 1. Tabel konten utama
create table if not exists public.site_content (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

comment on table public.site_content is
  'Menyimpan konten website DapurNaya per bagian (pages, packages, gallery, dll).';

-- 2. Izin akses untuk Data API (PostgREST)
grant usage on schema public to anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

-- 3. Row Level Security
alter table public.site_content enable row level security;

drop policy if exists "Public can read content" on public.site_content;
create policy "Public can read content"
  on public.site_content
  for select
  using (true);

drop policy if exists "Authenticated can write content" on public.site_content;
create policy "Authenticated can write content"
  on public.site_content
  for all
  to authenticated
  using (true)
  with check (true);

-- 4. Trigger updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists site_content_set_updated_at on public.site_content;
create trigger site_content_set_updated_at
  before update on public.site_content
  for each row
  execute function public.set_updated_at();

-- 5. Storage untuk gambar
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

drop policy if exists "Public can read images" on storage.objects;
create policy "Public can read images"
  on storage.objects
  for select
  using (bucket_id = 'images');

drop policy if exists "Authenticated can upload images" on storage.objects;
create policy "Authenticated can upload images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'images');

drop policy if exists "Authenticated can update images" on storage.objects;
create policy "Authenticated can update images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'images');

drop policy if exists "Authenticated can delete images" on storage.objects;
create policy "Authenticated can delete images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'images');

-- ============================================================
--  Catatan keamanan:
--  - Hanya user yang login (authenticated) yang bisa menulis.
--  - Pastikan "Enable sign ups" dimatikan di Authentication > Providers > Email.
--  - Jangan pernah menaruh service_role key di frontend.
-- ============================================================
