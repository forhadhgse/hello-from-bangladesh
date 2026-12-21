# Aalonova | জাতীয় পাঠ্যক্রম

A free learning platform for Bangladeshi students in Classes 6–10, following the NCTB national curriculum (2012 curriculum books, in use for 2026). Content is shown in Bangla, with English and Arabic alongside.

Live: https://www.aalonova.com

## Structure

- `index.html` – app shell and styles
- `app.js` – pages, routing with Back/Forward, on-device accounts, lessons, step-by-step practice with help
- `anims.js` – SVG animations for each concept
- `data/subjects.js` – classes and the NCTB 2026 textbook list, with links to the official book PDFs
- `data/c6-math-1.js` … `c6-math-8.js` – Class 6 Mathematics, one file per chapter: concepts (story, animation, real-life use, rule), worked examples, practice problems with steps and hints, three-language word bank, teacher notes
- `lab.html` – the earlier maths lab (Classes 6–10 practice generators, graph tools, worksheet maker)

Accounts and progress are stored in the browser on each device (localStorage); there is no server.
- `pron.js` – Bangla-script pronunciation shown in brackets under every English and Arabic line. English comes from the CMU Pronouncing Dictionary converted to Bangla script (`tools/en2bn.py`) plus hand-written names and local words (`tools/en_manual.json`); Arabic is a hand-written word list (`tools/ar_pron.tsv`), read in pausal form without case endings. Rebuild with `python3 tools/build_pron.py` (needs `pip install cmudict`).

## Online accounts

- `api/` – Vercel Node functions: `signup`, `login`, `me` (GET profile, PUT edit, DELETE account), `progress`, `logout`. Shared code in `api/_lib.js`.
- Database: Neon Postgres (free plan, Singapore), connected through the Vercel integration (`DATABASE_URL` / `POSTGRES_URL`). Tables are created automatically on first use: `users`, `progress`, `sessions`, `login_fail`.
- Passwords are hashed with bcrypt; sessions use random tokens stored as SHA-256 hashes (180 days). Ten wrong passwords in 15 minutes locks that username for a while.
- Older device-only PIN accounts can be moved online once from the sign-in page; their stars come along.

## Bloom questions and quizzes (Class 6 maths)

- `data/c6-math-assess-a.js` (chapters 1–4) and `data/c6-math-assess-b.js` (chapters 5–8) hold, for each chapter:
  - `bloom`: six real-life questions, one per Bloom level (remember, understand, apply, analyse, evaluate, create), each with a model answer. The app shows the matching NCTB creative-question level (জ্ঞান, অনুধাবন, প্রয়োগ, উচ্চতর দক্ষতা).
  - `quiz`: multiple-choice items; `lvl` is the Bloom level and `out` the index of the chapter learning outcome it checks.
- Routes: `#/c/6/math/:n/bloom`, `#/c/6/math/:n/quiz`, `#/c/6/math/test` (24 questions, 3 per chapter, spread across Bloom levels), `#/c/6/math/results`.
- Results are reported by Bloom level and by learning outcome, saved on the device and synced through `POST /api/quiz` (table `quiz_attempts`).

## Recorded narration

- `audio/<class-subject>/<lang>/chNN.m4a` – chapters read by a teacher (AAC, 32 kbps mono, about 0.25 MB a minute). `data/voices.js` lists them with the start time of each line. Chapters without a recording use the phone's own voice.
- After changing a lesson's lines, re-time or re-record its audio.
