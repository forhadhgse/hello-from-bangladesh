import json, sys
sys.path.insert(0, '/home/claude/scripts')
import en2bn
tpl = open('tools/pron_template.js', encoding='utf-8').read()
tpl = tpl.replace("""        if (w.length === 1 && (prevNum || /[xyzmnkb]/.test(w))) out.push(LETTER[w.toLowerCase()]);
        else if (/^[a-z]$/.test(w) && w !== 'a') out.push(LETTER[w]);
        else out.push(enWord(w));""", """        if (w.length === 1 && w !== 'I' && (w !== 'a' || prevNum)) out.push(LETTER[w.toLowerCase()]);
        else out.push(enWord(w));""")
import glob, re
words = open('tools/en_words.txt', encoding='utf-8').read().split()
# every English word used in the lesson data and the app (only those the dictionary knows are kept)
seen = set(w.lower() for w in words)
for f in sorted(glob.glob('data/*.js')) + ['app.js']:
    for m in re.finditer(r"T\(\s*(['`])(?:\\.|(?!\1).)*\1\s*,\s*(['`])((?:\\.|(?!\2).)*)\2", open(f, encoding='utf-8').read()):
        for w in re.findall(r"[A-Za-z]+(?:'[a-z]+)?", m.group(3).replace('\\n', ' ')):
            lw = w.lower().replace("'s", '')
            if lw not in seen: seen.add(lw); words.append(lw)
extra = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion point over plus minus times divided by percent degrees squared cubed is less than greater perpendicular to angle equals first second third fourth fifth sixth seventh eighth ninth tenth".split()
en = {}
for w in words + extra:
    r = en2bn.word(w)
    if r: en[w] = r
# Bangla Academy rule (প্রমিত বাংলা বানানের নিয়ম): in non-tatsama (foreign) words write ি/উ-কার, never ী/ূ (ই/উ, never ঈ/ঊ).
# Applied to machine-made English and to Arabic readings. Hand-made entries are Bangla, Sanskrit or Pali
# names and words written in English letters, so they keep their native Bangla spelling.
import re as _re
KEEP_FOREIGN = {'ঈদ', 'আল-ঈদ'}
def foreign(v):
    return _re.sub(r'[\u0980-\u09FF-]+', lambda m: m.group(0) if m.group(0) in KEEP_FOREIGN else m.group(0).replace('ী', 'ি').replace('ঈ', 'ই').replace('ূ', 'ু').replace('ঊ', 'উ'), v)
en = {k: foreign(v) for k, v in en.items()}
# South Asian / British spelling of common sound groups (the dictionary's split vowels read badly in Bangla)
def sound_fix(k, v):
    for a, b in (('str', ('স্টর', 'স্ট্র')), ('ntr', ('ন্টর', 'ন্ট্র')), ('ctr', ('ক্টর', 'ক্ট্র')), ('spr', ('স্পর', 'স্প্র')), ('scr', ('স্কর', 'স্ক্র')), ('spl', ('স্পল', 'স্প্ল'))):
        if a in k and not _re.search(a + '$', k): v = v.replace(*b)
    for a, b in (('াউআর', 'াওয়ার'), ('আউআর', 'আওয়ার'), ('াইআর', 'ায়ার'), ('আইআর', 'আয়ার'), ('িআ', 'িয়া'), ('ইআ', 'ইয়া'), ('োআ', 'োয়া'), ('ুআ', 'ুয়া'), ('আইআ', 'আইয়া'), ('াইআ', 'াইয়া'), ('াইএ', 'ায়ে'), ('য়ন্ট', 'য়েন্ট'), ('ইংগ', 'ইঙ্গ'), ('্যাংগ', '্যাঙ্গ'), ('িংগ', 'িঙ্গ')):
        v = v.replace(a, b)
    for a, b in (('ncl', ('নকল', 'নক্ল')), ('ncr', ('নকর', 'নক্র')), ('ngr', ('নগর', 'নগ্র')), ('ngr', ('ংগর', 'ংগ্র')), ('mbr', ('ম্বর', 'ম্ব্র')), ('ergr', ('ারগর', 'ারগ্র')), ('btr', ('বটর', 'বট্র'))):
        if a in k: v = v.replace(*b)
    for a, b in (('ইক্স্প', 'এক্সপ'), ('ক্স্ট', 'ক্সট'), ('ক্স্প', 'ক্সপ'), ('কউই', 'কুই'), ('সউই', 'সুই'), ('গিয়াল', 'গুল'), ('কিয়াল', 'কুল'), ('িংই', 'িঙ্গি'), ('েল্ফ', 'েলফ'), ('স্ফের', 'স্ফিয়ার'), ('়িয়', '়ি')):
        v = v.replace(a, b)
    if k.endswith('ted'): v = _re.sub('টিড$', 'টেড', v)
    if k.endswith('ded'): v = _re.sub('ডিড$', 'ডেড', v)
    if k.endswith('s'): v = _re.sub('ারজ$', 'ারস', v)
    if _re.search('(ear|eer|ere|ier)s?$', k): v = _re.sub('([ক-হড়ঢ়য়]|্[ক-হ])ির(স|জ)?$', lambda m: m.group(1) + 'িয়ার' + (m.group(2) or ''), v)
    if _re.search('(are|air|ear|ares|airs)$', k): v = _re.sub('ের(স|জ)?$', lambda m: 'েয়ার' + (m.group(1) or ''), v)
    return v
en = {k: sound_fix(k, v) for k, v in en.items()}
manual = json.load(open('tools/en_manual.json', encoding='utf-8'))
ARABIC_IN_MANUAL = {'ismi', 'jazilan', 'masrur', 'masrura', 'hazin', 'marid', 'urid', 'tabiban', 'surah', 'surahs', "surah's"}
en.update({k: (foreign(v) if k in ARABIC_IN_MANUAL else v) for k, v in manual.items()})
ar = {}
for ln in open('tools/ar_pron.tsv', encoding='utf-8'):
    ln = ln.rstrip('\n')
    if ln: k, v = ln.split('\t'); ar[k] = v
ar = {k: foreign(v) for k, v in ar.items()}
tpl = foreign(tpl)
# ---- Low bandwidth: split the tables. Words used by the app itself (or by many subjects) stay in pron.js;
# the rest go into one small pack per subject (pron/<key>.js), loaded together with that subject's lessons.
import os, collections
def subj_key(f):
    m = re.match(r'c(\d+)-([a-z]+\d*)(?:-(?:\d+|assess-[a-z]|video|parts|terms|px\d+))?\.js$', os.path.basename(f))
    return f'{m.group(1)}-{m.group(2)}' if m else None
TRE = re.compile(r"T\(\s*(['`])(?:\\.|(?!\1).)*\1\s*,\s*(['`])((?:\\.|(?!\2).)*)\2\s*,\s*(['`])((?:\\.|(?!\4).)*)\4")
TRE2 = re.compile(r"T\(\s*(['`])(?:\\.|(?!\1).)*\1\s*,\s*(['`])((?:\\.|(?!\2).)*)\2")
AR_STRIP = re.compile('[\u064B-\u0652\u0640\u0670]')
def words_of(src):
    e, a = set(), set()
    for m in TRE2.finditer(src):
        for w in re.findall(r"[A-Za-z]+(?:'[a-z]+)?", m.group(3).replace('\\n', ' ')):
            lw = w.lower(); e.add(lw); e.add(lw.replace("'s", ''))
    for m in TRE.finditer(src):
        for w in re.findall('[\u0621-\u064A\u0671\u064B-\u0652\u0640\u0670]+', m.group(5)):
            k = AR_STRIP.sub('', w); a.add(k)
            if k[:1] in 'وبلف': a.add(k[1:])
    return e, a
def natkey(f): return [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', f)]
data_files = sorted((f for f in glob.glob('data/c*.js') if subj_key(f)), key=natkey)
groups = collections.OrderedDict()
for f in data_files: groups.setdefault(subj_key(f), []).append(f)
core_e, core_a = set(extra) | set(w.lower() for w in open('tools/en_words.txt', encoding='utf-8').read().split()), set()
for f in ['app.js', 'data/subjects.js', 'data/build.js', 'sound.js']:
    e, a = words_of(open(f, encoding='utf-8').read()); core_e |= e; core_a |= a
use_e, use_a = {}, {}
for k, fs in groups.items():
    src = ''.join(open(f, encoding='utf-8').read() for f in fs) + (open('anims.js', encoding='utf-8').read() if k.endswith('-math') else '')
    use_e[k], use_a[k] = words_of(src)
cnt_e = collections.Counter(w for s in use_e.values() for w in s); cnt_a = collections.Counter(w for s in use_a.values() for w in s)
core_e |= {w for w, c in cnt_e.items() if c >= 4}; core_a |= {w for w, c in cnt_a.items() if c >= 4}
# words no subject uses (dynamic text, names) stay in the core too
used_e = set(cnt_e) ; used_a = set(cnt_a)
EN_core = {k: v for k, v in en.items() if k in core_e or k not in used_e}
AR_core = {k: v for k, v in ar.items() if k in core_a or k not in used_a}
js = lambda d: json.dumps(d, ensure_ascii=False, separators=(',', ':'))
out = tpl.replace('__EN__', js(EN_core)).replace('__AR__', js(AR_core))
open('pron.js', 'w', encoding='utf-8').write(out)
os.makedirs('pron', exist_ok=True)
for old in glob.glob('pron/*.js'): os.remove(old)
import hashlib
packs = {}
for k in groups:
    pe = {w: en[w] for w in sorted(use_e[k]) if w in en and w not in EN_core}
    pa = {w: ar[w] for w in sorted(use_a[k]) if w in ar and w not in AR_core}
    pack = f'window.pronAdd({js(pe)},{js(pa)});\n'
    # recorded Arabic words (voice/azure/arw-<key>.json, made by tools/narrate.py): where each word sits in the subject's recording
    _jp = f'voice/azure/arw-{k}.json'
    if os.path.exists(_jp):
        _J = json.load(open(_jp, encoding='utf-8')); _o = _J['out']
        if os.path.exists(_o) and os.path.exists(_o + '.json'):
            _r = json.load(open(_o + '.json')); _t = _r['t']
            if len(_t) == len(_J['lines']):
                _w = {L['text']: [round(_t[i], 2), round((_t[i + 1] - _J['gap'] * .6) if i + 1 < len(_t) else _r['dur'], 2)] for i, L in enumerate(_J['lines'])}
                _src = f"{_o}?v={hashlib.md5(open(_o, 'rb').read()).hexdigest()[:8]}"
                pack += f'(window.ARW = window.ARW || {{}})[{js(k)}] = {{ src: {js(_src)}, w: {js(_w)} }};\n'
    open(f'pron/{k}.js', 'w', encoding='utf-8').write(pack)
    packs[k] = f'pron/{k}.js'
print('en', len(en), 'ar', len(ar), '| core en', len(EN_core), 'ar', len(AR_core))

# ---- Version stamps (?v=hash) so phones keep files cached until they really change, and a manifest of
# which files each subject needs, so a page downloads only its own subject.
import hashlib
ver = lambda f: hashlib.md5(open(f, 'rb').read()).hexdigest()[:8]
manifest = {}
for k, fs in groups.items():
    lst = fs + (['anims.js'] if k.endswith('-math') else []) + [packs[k]]
    manifest[k] = [f'{f}?v={ver(f)}' for f in lst]
import subprocess as _sp
_stats = _sp.run(['node', 'tools/stats.js'], capture_output=True, text=True).stdout or '{}'
manifest['_video'] = [f'video.js?v={ver("video.js")}']
# narrations of video lessons (voice/azure/*-vid-*.json, made by tools/narrate.py) go into data/vidaudio.js
_va = {}
for _jp in sorted(glob.glob('voice/azure/*-vid-*.json')):
    _J = json.load(open(_jp, encoding='utf-8')); _o = _J['out'] + '.json'
    if os.path.exists(_o) and os.path.exists(_J['out']):
        _r = json.load(open(_o)); _va[_J['key']] = {'src': f"{_J['out']}?v={ver(_J['out'])}", 't': _r['t'], 'dur': _r['dur']}
open('data/vidaudio.js', 'w', encoding='utf-8').write('// Generated by tools/build_pron.py: recorded narrations of video lessons.\nwindow.VIDAUDIO = ' + json.dumps(_va) + ';\n')
manifest['_video'].insert(0, f'data/vidaudio.js?v={ver("data/vidaudio.js")}')
open('data/manifest.js', 'w', encoding='utf-8').write('// Generated by tools/build_pron.py: the files each subject needs.\nwindow.MANIFEST = ' + json.dumps(manifest, indent=0) + ';\n// [chapters, concepts, worked examples + practice questions] per subject, for the bookshelf\nwindow.MSTAT = ' + _stats + ';\n')
# AI narrations made by tools/narrate.py (audio/.../*-ai.m4a + .json) join the list of recorded voices
import re as _re
vtxt = open('data/voices.js', encoding='utf-8').read()
for meta in sorted(glob.glob('audio/**/*-ai.m4a.json', recursive=True)):
    m = json.load(open(meta)); f = meta[:-5]
    if not os.path.exists(f): continue
    job = f"voice/azure/{m['key']}.json"   # goes live only once the job file says "approved": true
    if not (os.path.exists(job) and json.load(open(job, encoding='utf-8')).get('approved')):
        vtxt = _re.sub(r"^'" + _re.escape(m['key']) + r"-ai':.*\n", '', vtxt, flags=_re.M); continue
    line = f"'{m['key']}-ai': {{ src: '{f}?v={ver(f)}', mb: {m['mb']}, dur: {m['dur']}, t: {json.dumps(m['t'])} }},"
    pat = _re.compile(r"^'" + _re.escape(m['key']) + r"-ai':.*$", _re.M)
    vtxt = pat.sub(lambda _: line, vtxt) if pat.search(vtxt) else vtxt.replace('window.VOICES = {\n', 'window.VOICES = {\n' + line + '\n', 1)
open('data/voices.js', 'w', encoding='utf-8').write(vtxt)
core = ['data/subjects.js', 'data/build.js', 'data/manifest.js', 'pron.js', 'sound.js', 'data/voices.js', 'app.js']
block = '<!--SCRIPTS-->\n' + ''.join(f'<script src="{f}?v={ver(f)}"></script>\n' for f in core) + '<!--/SCRIPTS-->'
html = open('index.html', encoding='utf-8').read()
if '<!--SCRIPTS-->' in html:
    html = re.sub(r'<!--SCRIPTS-->.*?<!--/SCRIPTS-->', lambda m: block, html, flags=re.S)
else:
    i = html.index('<script src="data/subjects.js"'); j = html.index('<script src="app.js"></script>') + len('<script src="app.js"></script>')
    html = html[:i] + block + html[j:]
html = re.sub(r'(navigator\.serviceWorker\.register\(\'/sw\.js)(\?v=[0-9a-f]+)?', lambda m: m.group(1) + '?v=' + ver('sw.js') if os.path.exists('sw.js') else m.group(0), html)
open('index.html', 'w', encoding='utf-8').write(html)
# chapter terminology check (non-standard variants of fixed terms)
_ct = _sp.run(['python3', 'tools/check_terms.py'], capture_output=True, text=True).stdout.strip()
if _ct: print(_ct)
