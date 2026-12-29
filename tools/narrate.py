"""Narrate chapters with Azure neural voices (runs in GitHub Actions with the repository's own Azure key).

Each job in voice/azure/*.json lists the audiobook's lines in order, who reads each one and how.
For a job whose audio file does not exist yet:
  - every line is read with Azure Speech (SSML: voice, slightly slower and deeper),
  - the lines are joined with short breaths between sentences and longer pauses between parts,
  - one small mono AAC file is written (about 32 kbit/s), plus the start time of every line,
    so the app can highlight the line being read.
Secrets needed: AZURE_SPEECH_KEY and AZURE_SPEECH_REGION (e.g. eastus).
"""
import glob, json, os, subprocess, sys, time, urllib.request, urllib.error, html
import numpy as np, soundfile as sf

KEY, REGION = os.environ.get('AZURE_SPEECH_KEY', ''), os.environ.get('AZURE_SPEECH_REGION', '')
if not KEY or not REGION:
    print('No Azure key yet (secrets AZURE_SPEECH_KEY / AZURE_SPEECH_REGION). Nothing to do.'); sys.exit(0)
URL = f'https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1'
SR = 24000

# Bangla: the multilingual HD voice reads স close to ছ. Spoken Bangla says স as শ, except before
# ক খ ট ঠ ত থ ন প ফ ম র ল (স্কেল, স্তর, স্নান), after a hasanta (বক্স), and in English loanwords (সেকেন্ড).
import re as _re
_S_KEEP_WORDS = ('সেকেন্ড', 'সেন্টি', 'সেলসিয়াস', 'সিলিন্ডার', 'সিস্টেম', 'সুইচ', 'সাইকেল', 'সার্কিট', 'সোডিয়াম', 'সেল', 'সিমেন্ট', 'সাইন্স', 'সায়েন্স', 'সিগন্যাল', 'সোলার', 'স্টেশন', 'সাপ্লাই', 'সেন্সর', 'সিরিজ')
def bn_s(text):
    def word(m):
        w = m.group(0)
        if w.startswith(_S_KEEP_WORDS) or 'স' not in w: return w
        out = []
        for i, ch in enumerate(w):
            if ch == 'স':
                nxt = w[i + 1:i + 3]; prev = w[i - 1] if i else ''
                if (len(nxt) == 2 and nxt[0] == '\u09CD' and nxt[1] in 'কখটঠতথনপফমরল') or prev == '\u09CD': out.append(ch)
                else: out.append('শ')
            else: out.append(ch)
        return ''.join(out)
    return _re.sub(r'[\u0980-\u09FF]+', word, text)

def say(text, voice, pros, out_mp3, speak_lang=None):
    lang = speak_lang or voice[:5]
    p = f"rate='{pros.get('rate', '0%')}'" + (f" pitch='{pros['pitch']}'" if pros.get('pitch') else '')
    if lang.startswith('bn'): text = bn_s(text)
    body = f"<prosody {p}>{html.escape(text)}</prosody>"
    if speak_lang and not voice.startswith(speak_lang):   # a multilingual (HD) voice told which language to speak
        body = f"<lang xml:lang='{speak_lang}'>{body}</lang>"
    ssml = (f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xmlns:mstts='https://www.w3.org/2001/mstts' xml:lang='{lang}'>"
            f"<voice name='{voice}'>{body}</voice></speak>")
    for attempt in range(8):
        req = urllib.request.Request(URL, data=ssml.encode('utf-8'), method='POST', headers={
            'Ocp-Apim-Subscription-Key': KEY, 'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'aalonova-narrate'})
        try:
            with urllib.request.urlopen(req, timeout=60) as r: open(out_mp3, 'wb').write(r.read()); return
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504): time.sleep(4 * (attempt + 1)); continue
            raise RuntimeError(f'Azure said {e.code}: {e.read()[:300]!r}')
        except urllib.error.URLError: time.sleep(4 * (attempt + 1))
    raise RuntimeError('Azure did not answer after several tries')

def wav(mp3):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    # shorten only long silences at the ends; never cut into speech. Soft final sounds (হ, য়, breathy endings)
    # are far quieter than the peak, so the threshold is tiny and the margins are generous.
    if not len(a): return a
    thr = max(1e-4, 0.002 * float(np.max(np.abs(a))))
    loud = np.where(np.abs(a) > thr)[0]
    if not len(loud): return a
    return a[max(0, loud[0] - int(0.12 * SR)): min(len(a), loud[-1] + int(0.30 * SR))]

done = []
for path in sorted(glob.glob('voice/azure/*.json')):
    J = json.load(open(path, encoding='utf-8'))
    if os.path.exists(J['out']) and json.load(open(J['out'] + '.json')).get('job_rev') == J.get('rev'): continue
    os.makedirs(os.path.dirname(J['out']), exist_ok=True); tmp = 'tmp_narrate'; os.makedirs(tmp, exist_ok=True)
    parts, starts, t = [], [], 0.0
    for i, L in enumerate(J['lines']):
        if i: gap = J['part_gap'] if L.get('new_part') else J['gap']; parts.append(np.zeros(int(gap * SR), np.float32)); t += gap
        m = f'{tmp}/{i:03d}.mp3'; say(L['say'], L['voice'], J['prosody'].get(L['voice'], {}), m, J.get('speak_lang')); time.sleep(0.4)
        a = wav(m); starts.append(round(t, 2)); parts.append(a); t += len(a) / SR
    parts.append(np.zeros(int(0.6 * SR), np.float32))
    sf.write(f'{tmp}/all.wav', np.concatenate(parts), SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{tmp}/all.wav', '-af', 'highpass=f=60,loudnorm=I=-17:TP=-1.5', '-c:a', 'aac', '-b:a', '32k', '-ar', str(SR), '-ac', '1', '-movflags', '+faststart', J['out']], check=True)
    res = {'key': J['key'], 'src': J['out'], 'who': J.get('who', ''), 't': starts, 'dur': round(t + 0.6, 1), 'mb': round(os.path.getsize(J['out']) / 1048576, 1),
           'voices': sorted({L['voice'] for L in J['lines']})}
    res['job_rev'] = J.get('rev')
    json.dump(res, open(J['out'] + '.json', 'w'), indent=0)
    done.append(J['key']); print('made', J['key'], res['dur'], 's', res['mb'], 'MB')
print('done', done)
