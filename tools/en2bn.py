"""Convert English words to Bangla-script pronunciation using the CMU Pronouncing Dictionary."""
import sys, json, re
import cmudict

D = cmudict.dict()
CONS = {'B': 'ব', 'CH': 'চ', 'D': 'ড', 'DH': 'দ', 'F': 'ফ', 'G': 'গ', 'HH': 'হ', 'JH': 'জ', 'K': 'ক', 'L': 'ল', 'M': 'ম',
        'N': 'ন', 'NG': 'ং', 'P': 'প', 'R': 'র', 'S': 'স', 'SH': 'শ', 'T': 'ট', 'TH': 'থ', 'V': 'ভ', 'Z': 'জ', 'ZH': 'জ'}
# vowel: (independent, dependent sign)
VOW = {'AA': ('আ', 'া'), 'AE': ('অ্যা', '্যা'), 'AH': ('আ', 'া'), 'AO': ('অ', ''), 'AW': ('আউ', 'াউ'), 'AY': ('আই', 'াই'),
       'EH': ('এ', 'ে'), 'ER': ('আর', 'ার'), 'EY': ('এই', 'েই'), 'IH': ('ই', 'ি'), 'IY': ('ই', 'ি'), 'OW': ('ও', 'ো'),
       'OY': ('অয়', 'য়'), 'UH': ('উ', 'ু'), 'UW': ('উ', 'ু')}
ONSET2 = {('P', 'R'), ('B', 'R'), ('T', 'R'), ('D', 'R'), ('K', 'R'), ('G', 'R'), ('F', 'R'), ('TH', 'R'), ('SH', 'R'),
          ('P', 'L'), ('B', 'L'), ('K', 'L'), ('G', 'L'), ('F', 'L'), ('S', 'L'), ('S', 'T'), ('S', 'P'), ('S', 'K'),
          ('S', 'M'), ('S', 'N')}


def conv(ph):
    ph = [re.sub(r'\d', '', p) for p in ph]
    out = []
    i = 0
    n = len(ph)
    prev_cons = False  # previous emitted char is a consonant awaiting a vowel
    while i < n:
        p = ph[i]
        if p in VOW:
            ind, dep = VOW[p]
            if p == 'AO' and i > 0 and ph[i - 1] == 'W':
                dep = 'া'
            if p == 'AH' and i == n - 1 and out:  # final schwa e.g. "data" -> ডাটা
                dep = 'া'
            out.append(dep if prev_cons else ind)
            prev_cons = False
        elif p == 'W':
            nxt = ph[i + 1] if i + 1 < n else ''
            if nxt in ('IH', 'IY'):
                out.append('উই'); i += 2; prev_cons = False; continue
            if nxt in ('UW', 'UH'):
                out.append('উ'); i += 2; prev_cons = False; continue
            if prev_cons:
                out.append('ুয়'); prev_cons = True
            else:
                out.append('ওয়'); prev_cons = True
        elif p == 'Y':
            nxt = ph[i + 1] if i + 1 < n else ''
            if nxt in ('UW', 'UH'):
                out.append('িউ' if prev_cons else 'ইউ'); i += 2; prev_cons = False; continue
            out.append('ইয়' if not prev_cons else '্য' if False else 'িয়'); prev_cons = True
        else:
            c = CONS[p]
            if p == 'Z' and i == n - 1 and i > 0 and re.sub(r'\d', '', ph[i - 1]) not in VOW:
                c = 'স'
            if prev_cons and i > 0 and (re.sub(r'\d', '', ph[i - 1]), p) in ONSET2 and (i - 1 == 0 or re.sub(r'\d', '', ph[i - 2]) in VOW):
                out.append('্' + c)
            else:
                out.append(c)
            prev_cons = p != 'NG'
        i += 1
    return ''.join(out)


def word(w):
    w2 = w.lower()
    if w2 in D:
        return conv(D[w2][0])
    return None


if __name__ == '__main__':
    words = open(sys.argv[1], encoding='utf-8').read().split()
    res, miss = {}, []
    for w in words:
        r = word(w)
        if r: res[w] = r
        else: miss.append(w)
    json.dump(res, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
    print('converted', len(res), 'missing', len(miss))
    print(' '.join(miss))
    for t in ['welcome', 'fraction', 'mathematics', 'numerator', 'square', 'quarter', 'twelve', 'question', 'everyone', 'triangle', 'thousand', 'million', 'angle', 'data', 'you', 'yes', 'equals', 'percentage', 'equation', 'banana']:
        print(t, word(t))
