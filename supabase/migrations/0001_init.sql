-- =============================================================================
-- StudyMate – University Student Task Management System
-- Migration: 0001_init.sql
-- Description: Core schema, constraints, indexes, triggers, and RLS policies
-- =============================================================================

-- Ensure pgcrypto is available for gen_random_uuid()
create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Profiles Table
-- Extends Supabase auth.users with student profile metadata.
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 2. Categories Table
-- Per-user academic task categories (e.g., Assignments, Exams, Labs, Projects).
-- -----------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 50),
  created_at timestamptz not null default now()
);

create unique index if not exists categories_user_lower_name_idx
  on public.categories (user_id, lower(trim(name)));

create index if not exists categories_user_id_idx
  on public.categories (user_id);

-- -----------------------------------------------------------------------------
-- 3. Tasks Table
-- Academic tasks owned by authenticated students.
-- -----------------------------------------------------------------------------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  category_id uuid null references public.categories (id) on delete set null,
  title varchar(160) not null check (char_length(trim(title)) >= 2),
  description text not null default '',
  deadline timestamptz not null,
  priority varchar(10) not null check (priority in ('High', 'Medium', 'Low')),
  status varchar(15) not null check (status in ('Pending', 'In Progress', 'Completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tasks_user_id_idx on public.tasks (user_id);
create index if not exists tasks_category_id_idx on public.tasks (category_id);
create index if not exists tasks_deadline_idx on public.tasks (deadline);
create index if not exists tasks_status_idx on public.tasks (status);
create index if not exists tasks_priority_idx on public.tasks (priority);
create index if not exists tasks_user_status_deadline_idx
  on public.tasks (user_id, status, deadline);

-- -----------------------------------------------------------------------------
-- 4. Triggers & Functions
-- -----------------------------------------------------------------------------

-- Automatically refresh updated_at whenever a task row changes
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_tasks_set_updated_at on public.tasks;
create trigger trg_tasks_set_updated_at
  before update on public.tasks
  for each row
  execute function public.set_updated_at();

-- Prevent attaching another user's category to a task
create or replace function public.validate_task_category_owner()
returns trigger
language plpgsql
as $$
declare
  category_owner uuid;
begin
  if new.category_id is not null then
    select user_id into category_owner
    from public.categories
    where id = new.category_id;

    if category_owner is null or category_owner <> new.user_id then
      raise exception 'Selected category does not belong to the current user.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_tasks_validate_category_owner on public.tasks;
create trigger trg_tasks_validate_category_owner
  before insert or update on public.tasks
  for each row
  execute function public.validate_task_category_owner();

-- Automatically create a profile row and starter categories on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  derived_name text;
begin
  derived_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(split_part(new.email, '@', 1), ''),
    'Student'
  );

  if char_length(derived_name) < 2 then
    derived_name := 'Student';
  end if;

  insert into public.profiles (id, full_name)
  values (new.id, derived_name)
  on conflict (id) do nothing;

  insert into public.categories (user_id, name)
  values
    (new.id, 'Assignments'),
    (new.id, 'Exams'),
    (new.id, 'Projects'),
    (new.id, 'Labs'),
    (new.id, 'Reading')
  on conflict do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 5. Row Level Security (RLS)
-- Enforce strict per-user isolation at the database level.
-- -----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.tasks enable row level security;

-- Profiles policies
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Categories policies
drop policy if exists "Users can view own categories" on public.categories;
create policy "Users can view own categories"
  on public.categories for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create own categories" on public.categories;
create policy "Users can create own categories"
  on public.categories for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own categories" on public.categories;
create policy "Users can update own categories"
  on public.categories for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own categories" on public.categories;
create policy "Users can delete own categories"
  on public.categories for delete
  to authenticated
  using (auth.uid() = user_id);

-- Tasks policies
drop policy if exists "Users can view own tasks" on public.tasks;
create policy "Users can view own tasks"
  on public.tasks for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create own tasks" on public.tasks;
create policy "Users can create own tasks"
  on public.tasks for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own tasks" on public.tasks;
create policy "Users can update own tasks"
  on public.tasks for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own tasks" on public.tasks;
create policy "Users can delete own tasks"
  on public.tasks for delete
  to authenticated
  using (auth.uid() = user_id);
