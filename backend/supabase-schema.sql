-- Mood Deck initial Supabase schema (review before applying to a live project).
-- Private emotional, journal and wellbeing records are owner-only by default.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  username text unique,
  bio text not null default '',
  interests text[] not null default '{}',
  location text,
  photo_url text,
  visibility text not null default 'discoverable' check (visibility in ('discoverable','friends','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mood_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mood text not null,
  mood_group text,
  intensity smallint not null check (intensity between 1 and 5),
  triggers text[] not null default '{}',
  note text not null default '',
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default '',
  body text not null,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.wellbeing_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sleep_hours numeric(4,1) check (sleep_hours is null or sleep_hours between 0 and 24),
  water_glasses smallint check (water_glasses is null or water_glasses between 0 and 30),
  movement text,
  stress_level smallint check (stress_level is null or stress_level between 1 and 5),
  energy text,
  note text not null default '',
  occurred_on date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.saved_words (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  source text not null default '',
  content_type text not null check (content_type in ('verse','quote')),
  created_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'light' check (theme in ('light','dark','system')),
  text_size text not null default 'medium' check (text_size in ('small','medium','large','xlarge')),
  line_spacing text not null default 'normal' check (line_spacing in ('normal','relaxed','wide')),
  reading_font text not null default 'default',
  contrast text not null default 'standard' check (contrast in ('standard','high')),
  reduce_motion boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.reminder_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default false,
  reminder_time time,
  timezone text,
  reminder_types text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  visibility text not null default 'public' check (visibility in ('public','friends')),
  created_at timestamptz not null default now()
);

create table if not exists public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.mood_entries enable row level security;
alter table public.journal_entries enable row level security;
alter table public.wellbeing_logs enable row level security;
alter table public.saved_words enable row level security;
alter table public.user_preferences enable row level security;
alter table public.reminder_preferences enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;

-- Profile rows are private to their owner for this first secure migration.
create policy "profile owner select" on public.profiles for select to authenticated using (id = auth.uid());
create policy "profile owner insert" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "profile owner update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "mood owner all" on public.mood_entries for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "journal owner all" on public.journal_entries for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "wellbeing owner all" on public.wellbeing_logs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "saved words owner all" on public.saved_words for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "preferences owner all" on public.user_preferences for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "reminders owner all" on public.reminder_preferences for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "read public community posts" on public.community_posts for select to authenticated using (visibility = 'public' or user_id = auth.uid());
create policy "create own community posts" on public.community_posts for insert to authenticated with check (user_id = auth.uid());
create policy "update own community posts" on public.community_posts for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "delete own community posts" on public.community_posts for delete to authenticated using (user_id = auth.uid());
create policy "read comments on visible posts" on public.community_comments for select to authenticated using (exists (select 1 from public.community_posts p where p.id = post_id and (p.visibility = 'public' or p.user_id = auth.uid())));
create policy "create own comments" on public.community_comments for insert to authenticated with check (user_id = auth.uid() and exists (select 1 from public.community_posts p where p.id = post_id and (p.visibility = 'public' or p.user_id = auth.uid())));
create policy "delete own comments" on public.community_comments for delete to authenticated using (user_id = auth.uid());

create index if not exists mood_entries_user_time_idx on public.mood_entries(user_id, occurred_at desc);
create index if not exists journal_entries_user_time_idx on public.journal_entries(user_id, occurred_at desc);
create index if not exists wellbeing_logs_user_day_idx on public.wellbeing_logs(user_id, occurred_on desc);
create index if not exists community_posts_time_idx on public.community_posts(created_at desc);
create index if not exists community_comments_post_time_idx on public.community_comments(post_id, created_at asc);
