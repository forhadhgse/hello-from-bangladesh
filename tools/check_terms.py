# Report non-standard term variants (window.TERMS) found in a chapter's texts: chapter data, textbook parts, quick checks, films.
import re, json, subprocess, unicodedata as u, sys
N = lambda s: u.normalize('NFC', s)
def load_terms():
    js = 'global.window=global;eval(require("fs").readFileSync("data/c6-science-terms.js","utf8"));process.stdout.write(JSON.stringify(TERMS))'
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True).stdout or '{}')
def chapter_text(key):
    n = int(key.split('-')[-1]); out = []
    import glob, os
    for f in sorted(glob.glob('data/c6-science-[0-9].js')):
        ch = N(open(f).read())
        a = ch.find(f'add({n}, {{')
        if a < 0: continue
        b = ch.find('add(', a + 5); out.append(('chapter data', ch[a:b if b > 0 else None]))
    px = f'data/c6-science-px{n}.js'
    if os.path.exists(px): out.append(('part pages', N(open(px).read())))
    pt = N(open('data/c6-science-parts.js').read())
    a = pt.find(f"BOOKPARTS['{key}']"); b = pt.find("BOOKPARTS['", a + 10)
    if a >= 0: out.append(('textbook parts', pt[a:b if b > 0 else None]))
    for tag in ('PARTX', 'PARTAR', 'PARTW', 'PARTADD'):
        a = pt.find(f"{tag}['{key}']")
        if a >= 0: out.append((tag, pt[a:pt.find('\n];', a) if pt.find('\n];', a) > 0 else None]))
    vd = N(open('data/c6-science-video.js').read())
    for m in re.finditer(r"VIDEOS\['(" + re.escape(key) + r"-\d+)'\]", vd):
        e = vd.find("VIDEOS['", m.end()); out.append(('film ' + m.group(1), vd[m.start():e if e > 0 else None]))
    return out
bad = 0
for key, terms in load_terms().items():
    for where, text in chapter_text(key):
        for t in terms:
            for v in t[3]:
                c = len(re.findall(re.escape(N(v)), text))
                if c: bad += c; print(f'TERM {key} {where}: "{v}" ×{c} → use "{t[0]}"')
print('terms check:', 'ok' if not bad else f'{bad} non-standard term(s)')
