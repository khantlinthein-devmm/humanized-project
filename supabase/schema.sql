-- Agape Interfaith Community Forum Schema (Supabase / PostgreSQL)
-- Run this script in your Supabase SQL Editor to enable live Forum persistence.

create table if not exists public.forum_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  category text not null check (category in ('general', 'reflections', 'projects', 'questions')),
  author_name text not null,
  faith_tag text default '',
  likes integer not null default 0,
  flagged boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.forum_replies (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.forum_posts(id) on delete cascade,
  content text not null,
  author_name text not null,
  faith_tag text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_forum_posts_created_at on public.forum_posts(created_at desc);
create index if not exists idx_forum_replies_post_id on public.forum_replies(post_id, created_at asc);

-- Enable Row Level Security
alter table public.forum_posts enable row level security;
alter table public.forum_replies enable row level security;

-- Public read access for non-flagged posts
create policy "Public can read forum posts"
  on public.forum_posts for select
  using (flagged = false);

create policy "Public can create forum posts"
  on public.forum_posts for insert
  with check (char_length(title) >= 3 and char_length(content) >= 5);

create policy "Public can update likes or flag"
  on public.forum_posts for update
  using (true)
  with check (true);

create policy "Public can read forum replies"
  on public.forum_replies for select
  using (true);

create policy "Public can create forum replies"
  on public.forum_replies for insert
  with check (char_length(content) >= 2);
