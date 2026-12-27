-- Conquest Supabase Schema + Row-Level Security (RLS)
-- Run this in your Supabase project's SQL Editor.

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  started boolean not null default false,
  since bigint,
  updated_at timestamptz not null default now()
);

create table if not exists public.goals (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('Goal', 'Task')),
  title text not null,
  target integer not null default 1,
  logs jsonb not null default '{}'::jsonb,
  archived boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.habits (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  target integer not null default 1,
  logs jsonb not null default '{}'::jsonb,
  archived boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.notes (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  at bigint not null,
  text text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.recovery_events (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  event_type text not null default 'craving',
  at bigint not null,
  urge integer,
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security on every private table
alter table public.profiles enable row level security;
alter table public.goals enable row level security;
alter table public.habits enable row level security;
alter table public.notes enable row level security;
alter table public.recovery_events enable row level security;

-- Profiles policies
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = user_id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = user_id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "profiles_delete_own" on public.profiles
  for delete using (auth.uid() = user_id);

-- Goals policies
create policy "goals_select_own" on public.goals
  for select using (auth.uid() = user_id);
create policy "goals_insert_own" on public.goals
  for insert with check (auth.uid() = user_id);
create policy "goals_update_own" on public.goals
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "goals_delete_own" on public.goals
  for delete using (auth.uid() = user_id);

-- Habits policies
create policy "habits_select_own" on public.habits
  for select using (auth.uid() = user_id);
create policy "habits_insert_own" on public.habits
  for insert with check (auth.uid() = user_id);
create policy "habits_update_own" on public.habits
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "habits_delete_own" on public.habits
  for delete using (auth.uid() = user_id);

-- Notes policies
create policy "notes_select_own" on public.notes
  for select using (auth.uid() = user_id);
create policy "notes_insert_own" on public.notes
  for insert with check (auth.uid() = user_id);
create policy "notes_update_own" on public.notes
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "notes_delete_own" on public.notes
  for delete using (auth.uid() = user_id);

-- Recovery events policies
create policy "recovery_events_select_own" on public.recovery_events
  for select using (auth.uid() = user_id);
create policy "recovery_events_insert_own" on public.recovery_events
  for insert with check (auth.uid() = user_id);
create policy "recovery_events_update_own" on public.recovery_events
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "recovery_events_delete_own" on public.recovery_events
  for delete using (auth.uid() = user_id);
