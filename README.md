# 1st-Year ISE Question Bank & Notes Portal

Open-access 1st-Year ISE Question Bank, typed answers, BIET Chemistry Lab videos, and live Study Notes Library powered by **Supabase (`ise-question-bank`, `ap-south-1` Mumbai)** and **Vercel**.

## Architecture
- `web/index.html` — Lightweight portal shell (`~264 KB` raw / `~67 KB` gzipped; all 61 embedded WebP image occurrences offloaded to Supabase Storage `study-images/`).
- `web/typed-answers.js` — Extracted `window.TYPED` answers module for fast caching and clean maintainability.
- `web/portal-supabase.js` — Live Supabase integration (uses public `anon` key only):
  - Open-access **Notes & Resources Library** (`public.study_notes` + `study-pdfs/` bucket), auto-grouped by subject & module with SVG file-type icons (`PDF`, `PPTX`, `DOCX`, `IMG`), size badges, and View/Download buttons.
  - **BIET Engineering Chemistry Lab Videos** (`BCSCHE112`, Expts 01–08) integrated cleanly.
  - Fast **on-demand Search bar** across subjects, modules, questions, study notes, and lab videos.
  - Optional **Sign in with Google** to sync completed/bookmarked questions with `public.study_progress` (`localStorage` fallback when signed out).
  - Admin-only **+ Upload Note / PDF** modal (gated in both UI and PostgreSQL/Storage RLS to `nikhil.shanmukhii@gmail.com`).
- `supabase/migrations/20261220000100_ise_question_bank_init.sql` — Schema, RLS policies, unique `file_path` constraint, and `study-images` / `study-pdfs` public-read Storage buckets.
- `vercel.json` — Static Vercel deployment config (`outputDirectory: "web"`, `cleanUrls: true`).

## Supabase Project
- **Project:** `ise-question-bank` (`ap-south-1` Mumbai)
- **Ref:** `wvcbtaeeplsddnuhtbyb`
- **Google OAuth setup (one-time in Dashboard):**
  1. Go to Supabase Dashboard → **Authentication → Providers → Google** and enable Google with your OAuth Client ID & Secret.
  2. Go to **Authentication → URL Configuration** and add your live Vercel URL to **Redirect URLs**.
