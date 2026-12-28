# Write one narration job per subject that records every Arabic word of its word banks with a native Arabic voice.
# tools/narrate.py (GitHub Actions) records them; tools/build_pron.py then lets each 🔊 play its own word.
import json, os, subprocess, hashlib
VOICE = 'ar-SA-ZariyahNeural'
W = json.loads(subprocess.run(['node', 'tools/arwords.js'], capture_output=True, text=True).stdout)
made = 0
for k, words in W.items():
    lines = [{'voice': VOICE, 'say': w, 'text': w, 'new_part': False} for w in words]
    rev = 'arw-' + hashlib.md5(json.dumps(words, ensure_ascii=False).encode()).hexdigest()[:8]
    p = f'voice/azure/arw-{k}.json'
    if os.path.exists(p) and json.load(open(p, encoding='utf-8')).get('rev') == rev: continue
    json.dump({'key': f'arw-{k}', 'lang': 'ar', 'out': f'audio/arw/{k}.m4a', 'lines': lines, 'prosody': {VOICE: {'rate': '-12%'}},
               'speak_lang': 'ar-SA', 'gap': 0.4, 'part_gap': 0.4, 'rev': rev, 'who': 'Zariyah (Microsoft Azure, Arabic)'},
              open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); made += 1
print('subjects', len(W), 'words', sum(len(v) for v in W.values()), 'chars', sum(len(w) for v in W.values() for w in v), '| jobs written', made)
