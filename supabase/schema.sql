-- Archora Studio — Supabase schema, Row Level Security and storage.
-- Run in the Supabase SQL editor.

create table if not exists public.content_items (
  collection text not null check (collection in ('projects','posts','testimonials','categories')),
  id         text not null,
  data       jsonb not null,
  published  boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);

create table if not exists public.inquiries (
  id           uuid primary key,
  created_at   timestamptz not null default now(),
  status       text not null default 'new' check (status in ('new','contacted','archived')),
  full_name    text not null,
  email        text not null,
  phone        text not null,
  project_type text not null,
  budget       text not null,
  location     text not null,
  timeline     text not null,
  message      text not null
);

alter table public.content_items enable row level security;
alter table public.inquiries     enable row level security;

-- Public visitors may read PUBLISHED content only.
drop policy if exists "public read published" on public.content_items;
create policy "public read published" on public.content_items
  for select using (published = true);

-- No anon/authenticated policies exist for writes or for inquiries: all writes and inquiry
-- reads go through the server using the service-role key (which bypasses RLS) behind an
-- admin authorization check (ADMIN_EMAILS). Inquiries are therefore never readable publicly.

-- Public media bucket for project / journal images (uploads happen server-side).
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;
