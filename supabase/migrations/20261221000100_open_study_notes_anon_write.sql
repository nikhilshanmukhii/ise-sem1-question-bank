-- Open anon + authenticated INSERT/DELETE policies for personal-use Library uploads
-- Project: ise-question-bank (wvcbtaeeplsddnuhtbyb, ap-south-1 Mumbai)

-- 1. public.study_notes: allow anon + authenticated INSERT and DELETE (idempotent)
drop policy if exists "Admin can insert study notes" on public.study_notes;
drop policy if exists "Anyone can insert study notes" on public.study_notes;
create policy "Anyone can insert study notes"
  on public.study_notes for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admin can delete study notes" on public.study_notes;
drop policy if exists "Anyone can delete study notes" on public.study_notes;
create policy "Anyone can delete study notes"
  on public.study_notes for delete
  to anon, authenticated
  using (true);

-- 2. storage.objects (study-pdfs bucket): allow anon + authenticated INSERT and DELETE (idempotent)
drop policy if exists "Admin upload study-pdfs" on storage.objects;
drop policy if exists "Anyone upload study-pdfs" on storage.objects;
create policy "Anyone upload study-pdfs"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'study-pdfs');

drop policy if exists "Admin delete study-pdfs" on storage.objects;
drop policy if exists "Anyone delete study-pdfs" on storage.objects;
create policy "Anyone delete study-pdfs"
  on storage.objects for delete
  to anon, authenticated
  using (bucket_id = 'study-pdfs');
