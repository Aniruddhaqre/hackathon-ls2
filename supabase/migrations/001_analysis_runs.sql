-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists public.analysis_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_domain text not null,
  competitor_domains text[] not null default '{}',
  location_code integer not null,
  location_label text,
  keyword_count integer not null default 0,
  keywords_raw text,
  mock_mode boolean not null default false,
  results jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists analysis_runs_user_id_created_at_idx
  on public.analysis_runs (user_id, created_at desc);

alter table public.analysis_runs enable row level security;

create policy "Users can view own analysis runs"
  on public.analysis_runs
  for select
  using (auth.uid() = user_id);

create policy "Users can insert own analysis runs"
  on public.analysis_runs
  for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own analysis runs"
  on public.analysis_runs
  for delete
  using (auth.uid() = user_id);
