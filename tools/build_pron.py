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
manual = json.load(open('tools/en_manual.json', encoding='utf-8'))
ARABIC_IN_MANUAL = {'ismi', 'jazilan', 'masrur', 'masrura', 'hazin', 'marid', 'urid', 'tabiban', 'surah', 'surahs', "surah's"}
en.update({k: (foreign(v) if k in ARABIC_IN_MANUAL else v) for k, v in manual.items()})
ar = {}
for ln in open('tools/ar_pron.tsv', encoding='utf-8'):
    ln = ln.rstrip('\n')
    if ln: k, v = ln.split('\t'); ar[k] = v
ar = {k: foreign(v) for k, v in ar.items()}
tpl = foreign(tpl)
out = tpl.replace('__EN__', json.dumps(en, ensure_ascii=False, separators=(',', ':'))).replace('__AR__', json.dumps(ar, ensure_ascii=False, separators=(',', ':')))
# Bangla spelling rule for foreign words: use ি (hrasva i) instead of ী, and ই instead of ঈ.
# Established Bangla words are kept as they are.
open('pron.js', 'w', encoding='utf-8').write(out)
print('en', len(en), 'ar', len(ar))
