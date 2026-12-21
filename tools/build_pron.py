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
manual = json.load(open('tools/en_manual.json', encoding='utf-8'))
en.update(manual)
ar = {}
for ln in open('tools/ar_pron.tsv', encoding='utf-8'):
    ln = ln.rstrip('\n')
    if ln: k, v = ln.split('\t'); ar[k] = v
out = tpl.replace('__EN__', json.dumps(en, ensure_ascii=False, separators=(',', ':'))).replace('__AR__', json.dumps(ar, ensure_ascii=False, separators=(',', ':')))
# Bangla spelling rule for foreign words: use ি (hrasva i) instead of ী, and ই instead of ঈ.
# Established Bangla words are kept as they are.
import re as _re
_B = '\u0980-\u09FF'
def _fix(m):
    t = m.group(0)
    return t if t in ('ঈদ', 'ঈশ্বর', 'আল-ঈদ') else t.replace('ী', 'ি').replace('ঈ', 'ই')
out = _re.sub(f'[{_B}-]+', _fix, out)
open('pron.js', 'w', encoding='utf-8').write(out)
print('en', len(en), 'ar', len(ar))
