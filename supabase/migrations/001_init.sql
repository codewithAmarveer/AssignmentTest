-- ============================================================
-- Ajaia Docs — Initial Database Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  name text
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid());

-- Allow email lookup for sharing UI
create policy "profiles_select_all" on public.profiles
  for select using (true);

-- ============================================================
-- DOCUMENTS
-- ============================================================
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Untitled Document',
  content jsonb,
  owner_id uuid references auth.users(id) on delete cascade not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.documents enable row level security;

-- Owner can do everything
create policy "documents_owner_all" on public.documents
  for all using (owner_id = auth.uid());

-- Shared users can select
create policy "documents_shared_select" on public.documents
  for select using (
    exists (
      select 1 from public.shares
      where shares.document_id = documents.id
        and shares.shared_with = auth.uid()
    )
  );

-- Shared edit users can update
create policy "documents_shared_update" on public.documents
  for update using (
    exists (
      select 1 from public.shares
      where shares.document_id = documents.id
        and shares.shared_with = auth.uid()
        and shares.permission = 'edit'
    )
  );

-- ============================================================
-- SHARES
-- ============================================================
create table public.shares (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references public.documents(id) on delete cascade not null,
  shared_with uuid references auth.users(id) on delete cascade not null,
  permission text check (permission in ('view', 'edit')) not null default 'view',
  created_at timestamptz default now(),
  unique(document_id, shared_with)
);

alter table public.shares enable row level security;

-- Document owner can manage shares
create policy "shares_owner_manage" on public.shares
  for all using (
    exists (
      select 1 from public.documents
      where documents.id = shares.document_id
        and documents.owner_id = auth.uid()
    )
  );

-- Shared user can see their own share rows
create policy "shares_shared_user_select" on public.shares
  for select using (shared_with = auth.uid());

-- ============================================================
-- UPDATED_AT auto-trigger
-- ============================================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger documents_updated_at
  before update on public.documents
  for each row execute procedure public.handle_updated_at();
