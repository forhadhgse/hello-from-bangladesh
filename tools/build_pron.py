import json, sys
sys.path.insert(0, '/home/claude/scripts')
import en2bn
tpl = open('tools/pron_template.js', encoding='utf-8').read()
tpl = tpl.replace("""        if (w.length === 1 && (prevNum || /[xyzmnkb]/.test(w))) out.push(LETTER[w.toLowerCase()]);
        else if (/^[a-z]$/.test(w) && w !== 'a') out.push(LETTER[w]);
        else out.push(enWord(w));""", """        if (w.length === 1 && w !== 'I' && (w !== 'a' || prevNum)) out.push(LETTER[w.toLowerCase()]);
        else out.push(enWord(w));""")
words = open('tools/en_words.txt', encoding='utf-8').read().split()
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
open('pron.js', 'w', encoding='utf-8').write(out)
print('en', len(en), 'ar', len(ar))
