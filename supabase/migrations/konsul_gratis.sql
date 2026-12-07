-- ============================================
-- KONSUL GRATIS: PENDAFTAR SESI KONSULTASI GRATIS
-- Teman Skripsi · Desember 2026
-- Jalankan di Supabase SQL Editor
-- ============================================

create table if not exists konsul_gratis_signups (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  kampus text not null,
  jurusan text not null,
  judul_topik text,
  tahap text not null
    check (tahap in ('belum_judul', 'proposal', 'bab_1_3', 'olah_data', 'sidang')),
  kendala text not null,
  sumber text not null
    check (sumber in ('tiktok', 'instagram', 'teman', 'lainnya')),
  sumber_lainnya text,
  status text not null default 'baru'
    check (status in ('baru', 'dihubungi', 'terjadwal', 'hadir', 'batal')),
  catatan_admin text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_konsul_gratis_created on konsul_gratis_signups(created_at desc);
create index if not exists idx_konsul_gratis_phone on konsul_gratis_signups(phone);

-- RLS nyala tanpa policy: cuma service role (server) yang bisa baca/tulis.
-- Form publik nulis lewat /api/konsul-gratis, admin baca lewat /api/admin/konsul-gratis.
alter table konsul_gratis_signups enable row level security;
