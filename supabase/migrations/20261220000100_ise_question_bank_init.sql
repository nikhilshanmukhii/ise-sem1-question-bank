-- ISE 1st-Year Question Bank & Notes Portal — Initial Schema
-- Project: ise-question-bank (ap-south-1 Mumbai)

create extension if not exists pgcrypto;

-- 1. Study Notes (auto-organized by subject & module, public read, owner/admin write)
create table if not exists public.study_notes (
  id uuid primary key default gen_random_uuid(),
  subject_code text not null,
  subject_name text not null,
  module_no integer not null default 1 check (module_no between 1 and 6),
  title text not null,
  description text default '',
  file_path text not null unique,
  file_url text not null,
  file_size_bytes bigint default 0,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_study_notes_subject_module
  on public.study_notes (subject_code, module_no, created_at desc);

alter table public.study_notes enable row level security;

drop policy if exists "Public can read study notes" on public.study_notes;
create policy "Public can read study notes"
  on public.study_notes for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated users can insert own notes" on public.study_notes;
drop policy if exists "Admin can insert study notes" on public.study_notes;
create policy "Admin can insert study notes"
  on public.study_notes for insert
  to authenticated
  with check (
    auth.uid() = uploaded_by
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com'
  );

drop policy if exists "Uploaders can update own notes" on public.study_notes;
drop policy if exists "Admin can update study notes" on public.study_notes;
create policy "Admin can update study notes"
  on public.study_notes for update
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com');

drop policy if exists "Uploaders can delete own notes" on public.study_notes;
drop policy if exists "Admin can delete study notes" on public.study_notes;
create policy "Admin can delete study notes"
  on public.study_notes for delete
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com');

-- 2. Study Progress (strict per-user RLS, optional Google Sign-In)
create table if not exists public.study_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  subject_code text not null,
  status text not null default 'completed' check (status in ('completed', 'review', 'in_progress')),
  bookmarked boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, question_id)
);

create index if not exists idx_study_progress_user
  on public.study_progress (user_id, subject_code);

alter table public.study_progress enable row level security;

drop policy if exists "Users read own study progress" on public.study_progress;
create policy "Users read own study progress"
  on public.study_progress for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users insert own study progress" on public.study_progress;
create policy "Users insert own study progress"
  on public.study_progress for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users update own study progress" on public.study_progress;
create policy "Users update own study progress"
  on public.study_progress for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own study progress" on public.study_progress;
create policy "Users delete own study progress"
  on public.study_progress for delete
  to authenticated
  using (auth.uid() = user_id);

-- 3. Storage Buckets: study-images & study-pdfs (public read, authenticated upload)
insert into storage.buckets (id, name, public)
values ('study-images', 'study-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('study-pdfs', 'study-pdfs', true)
on conflict (id) do nothing;

drop policy if exists "Public read study-images" on storage.objects;
create policy "Public read study-images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'study-images');

drop policy if exists "Public read study-pdfs" on storage.objects;
create policy "Public read study-pdfs"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'study-pdfs');

drop policy if exists "Authenticated upload study-pdfs" on storage.objects;
drop policy if exists "Admin upload study-pdfs" on storage.objects;
create policy "Admin upload study-pdfs"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'study-pdfs'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com'
  );

drop policy if exists "Admin update study-pdfs" on storage.objects;
create policy "Admin update study-pdfs"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'study-pdfs'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com'
  )
  with check (
    bucket_id = 'study-pdfs'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com'
  );

drop policy if exists "Admin delete study-pdfs" on storage.objects;
create policy "Admin delete study-pdfs"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'study-pdfs'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'nikhil.shanmukhii@gmail.com'
  );
