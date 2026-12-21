"""Download textbooks named in books/jobs/*.json and split them into chapter PDFs.

Job file: {"key": "6-science", "files": {"bn": "<drive id>", "en": "<drive id>"},
           "ranges": {"bn": [[first, last], ...], "en": [...]}}   (PDF page numbers, 1-based)
Without "ranges" for a language, only books/<key>/<lang>-pages.txt is written (the first and last
lines of each PDF page), so the ranges can be worked out.
"""
import glob, json, os, re
import gdown
from pypdf import PdfReader, PdfWriter

for job_path in sorted(glob.glob('books/jobs/*.json')):
    job = json.load(open(job_path, encoding='utf-8'))
    key = job['key']
    out = f'books/{key}'
    os.makedirs(out, exist_ok=True)
    for lang, fid in job['files'].items():
        src = f'/tmp/{key}-{lang}.pdf'
        if not os.path.exists(src):
            gdown.download(id=fid, output=src, quiet=False)
        rd = PdfReader(src)
        ranges = (job.get('ranges') or {}).get(lang)
        if not ranges:
            with open(f'{out}/{lang}-pages.txt', 'w', encoding='utf-8') as f:
                f.write(f'pages: {len(rd.pages)}\n')
                for i, pg in enumerate(rd.pages, 1):
                    try:
                        t = pg.extract_text() or ''
                    except Exception:
                        t = ''
                    lines = [re.sub(r'\s+', ' ', x).strip() for x in t.splitlines() if x.strip()]
                    head = ' | '.join(lines[:3])[:160]
                    tail = ' | '.join(lines[-2:])[:80]
                    f.write(f'{i}\t{head}\t###\t{tail}\n')
            continue
        os.makedirs(f'{out}/{lang}', exist_ok=True)
        for n, (a, z) in enumerate(ranges, 1):
            w = PdfWriter()
            for p in range(a, min(z, len(rd.pages)) + 1):
                w.add_page(rd.pages[p - 1])
            w.compress_identical_objects(remove_identicals=True, remove_orphans=True)
            with open(f'{out}/{lang}/ch{n:02d}.pdf', 'wb') as f:
                w.write(f)
        print(key, lang, len(ranges), 'chapters')
