-- ============================================================
-- ALIEN TRANSLATOR — Supabase Database Schema
-- Run this in the Supabase SQL Editor
-- ============================================================

-- 1. TRANSLATIONS TABLE
-- (The "users" table is managed automatically by Supabase Auth)

create table if not exists public.translations (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete cascade not null,
  original_text   text not null,
  translated_text text not null,
  language    text not null check (language in ('galactic', 'nebula', 'xor')),
  created_at  timestamptz default now() not null
);

-- 2. INDEX for faster user queries
create index if not exists translations_user_id_idx
  on public.translations (user_id, created_at desc);

-- 3. ROW LEVEL SECURITY — users can only see/modify their own rows
alter table public.translations enable row level security;

-- Policy: read own translations
create policy "Users can read own translations"
  on public.translations
  for select
  using (auth.uid() = user_id);

-- Policy: insert own translations
create policy "Users can insert own translations"
  on public.translations
  for insert
  with check (auth.uid() = user_id);

-- Policy: delete own translations
create policy "Users can delete own translations"
  on public.translations
  for delete
  using (auth.uid() = user_id);

-- ============================================================
-- VERIFY: Run this to confirm setup worked
-- ============================================================
-- select count(*) from public.translations;
