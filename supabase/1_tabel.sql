-- Jalankan duluan di Supabase: SQL Editor > New query > paste > Run
create table if not exists public.products (
  id bigint generated always as identity primary key,
  urutan int not null default 999,
  nama text not null,
  kategori text not null,
  foto text not null unique,          -- nama file di repo foto (P001.jpg) atau link https lengkap
  link_tokopedia text check (link_tokopedia like 'https://%'),
  link_shopee text check (link_shopee like 'https://%'),
  link_tiktok text check (link_tiktok like 'https://%'),
  aktif boolean not null default true -- false = disembunyikan dari web
);

-- Teks panduan. Untuk manfaat dan cara_pakai, tulis satu poin per baris.
alter table public.products add column if not exists kegunaan text;
alter table public.products add column if not exists manfaat text;
alter table public.products add column if not exists cara_pakai text;
alter table public.products add column if not exists perhatian text;

-- Publik cuma boleh MEMBACA produk yang aktif. Ubah data hanya lewat dashboard Supabase.
alter table public.products enable row level security;
revoke all on public.products from anon, authenticated;
grant select on public.products to anon;

drop policy if exists "publik baca produk aktif" on public.products;
create policy "publik baca produk aktif" on public.products
  for select to anon using (aktif);
