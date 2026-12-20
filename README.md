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
