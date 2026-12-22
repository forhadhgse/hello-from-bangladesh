"""Make sample narrations in a voice modelled on a teacher's recording (runs in GitHub Actions).

For every job in voice/jobs/*.json that has no result yet:
  1. Cut a clean stretch of the teacher's own recording as the reference voice.
  2. Read the job's sentences with an open Bangla text-to-speech model:
       parler: ai4bharat/indic-parler-tts (a described voice: calm, clear, warm)
       mms:    facebook/mms-tts-ben
  3. Give that reading the colour of the teacher's voice (OpenVoice V2 tone colour converter).
  4. Make it a little deeper and smoother (pitch, gentle EQ, compression, even loudness).
Every step is tried on its own; a failure is written to report.json and the other variants still run.
"""
import json, glob, os, subprocess, traceback, time
import numpy as np, soundfile as sf

def sh(cmd): subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
def mp3(wav, out, extra=''):
    flt = 'aresample=24000,highpass=f=60,lowpass=f=9500' + (',' + extra if extra else '') + ',acompressor=threshold=-20dB:ratio=2.5:attack=15:release=200,loudnorm=I=-17:TP=-1.5'
    sh(['ffmpeg', '-y', '-i', wav, '-af', flt, '-ar', '24000', '-ac', '1', '-b:a', '64k', out])
DEEP = 'asetrate=24000*0.944,aresample=24000,atempo=1.0593,equalizer=f=160:t=q:w=1:g=2.5,equalizer=f=4500:t=q:w=1.5:g=1'   # about one semitone lower, warmer
SOFT = 'asetrate=24000*0.972,aresample=24000,atempo=1.0288,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=7000:t=q:w=1:g=-2'      # half a semitone lower, softer top

def join(parts, sr, gap=0.45):
    sil = np.zeros(int(sr * gap), dtype=np.float32)
    out = []
    for p in parts: out += [p.astype(np.float32), sil]
    return np.concatenate(out) if out else np.zeros(1, np.float32)

def to24(wav_in, wav_out): sh(['ffmpeg', '-y', '-i', wav_in, '-ar', '24000', '-ac', '1', wav_out])

def parler(lines, out_wav, desc):
    import torch
    from parler_tts import ParlerTTSForConditionalGeneration
    from transformers import AutoTokenizer
    mid = 'ai4bharat/indic-parler-tts'
    model = ParlerTTSForConditionalGeneration.from_pretrained(mid)
    tok = AutoTokenizer.from_pretrained(mid)
    dtok = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
    d = dtok(desc, return_tensors='pt'); parts = []
    torch.manual_seed(7)
    for l in lines:
        p = tok(l, return_tensors='pt')
        g = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask, prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        parts.append(g.cpu().numpy().squeeze())
    sf.write(out_wav, join(parts, model.config.sampling_rate), model.config.sampling_rate)

def mms(lines, out_wav):
    import torch
    from transformers import VitsModel, AutoTokenizer
    model = VitsModel.from_pretrained('facebook/mms-tts-ben'); tok = AutoTokenizer.from_pretrained('facebook/mms-tts-ben')
    torch.manual_seed(7); parts = []
    for l in lines:
        with torch.no_grad(): parts.append(model(**tok(l, return_tensors='pt')).waveform[0].numpy())
    sf.write(out_wav, join(parts, model.config.sampling_rate), model.config.sampling_rate)

_tcc = None
def converter():
    global _tcc
    if _tcc is None:
        from openvoice.api import ToneColorConverter
        _tcc = ToneColorConverter('ckpt/converter/config.json', device='cpu')
        _tcc.load_ckpt('ckpt/converter/checkpoint.pth')
    return _tcc

def clone(src_wav, ref_wav, out_wav, tau=0.3):
    t = converter()
    src_se = t.extract_se([src_wav]); tgt_se = t.extract_se([ref_wav])
    t.convert(audio_src_path=src_wav, src_se=src_se, tgt_se=tgt_se, output_path=out_wav, tau=tau)

for job in sorted(glob.glob('voice/jobs/*.json')):
    J = json.load(open(job, encoding='utf-8'))
    out = J['out']
    if os.path.exists(os.path.join(out, 'report.json')): continue
    os.makedirs(out, exist_ok=True); work = 'work_' + os.path.basename(out); os.makedirs(work, exist_ok=True)
    rep = {'job': job, 'made': [], 'errors': {}, 'seconds': {}}
    def step(name, fn):
        t0 = time.time()
        try: fn(); rep['made'].append(name)
        except Exception: rep['errors'][name] = traceback.format_exc()[-1500:]
        rep['seconds'][name] = round(time.time() - t0)
    a, b = J['ref_range']
    ref = f'{work}/ref.wav'
    step('reference', lambda: sh(['ffmpeg', '-y', '-ss', str(a), '-to', str(b), '-i', J['ref'], '-ar', '24000', '-ac', '1', '-af', 'highpass=f=70,afftdn=nf=-25', ref]))
    step('reference.mp3', lambda: mp3(ref, f'{out}/0-teacher-original.mp3'))
    lines = J['lines']
    step('parler', lambda: parler(lines, f'{work}/parler_raw.wav', J['desc']))
    if os.path.exists(f'{work}/parler_raw.wav'):
        step('parler24', lambda: to24(f'{work}/parler_raw.wav', f'{work}/parler.wav'))
        step('1-ai-voice', lambda: mp3(f'{work}/parler.wav', f'{out}/1-ai-voice-calm.mp3'))
        step('2-like-teacher', lambda: clone(f'{work}/parler.wav', ref, f'{work}/p_clone.wav'))
        if os.path.exists(f'{work}/p_clone.wav'):
            step('2-like-teacher.mp3', lambda: mp3(f'{work}/p_clone.wav', f'{out}/2-like-teacher.mp3'))
            step('3-like-teacher-soft', lambda: mp3(f'{work}/p_clone.wav', f'{out}/3-like-teacher-soft.mp3', SOFT))
            step('4-like-teacher-deep', lambda: mp3(f'{work}/p_clone.wav', f'{out}/4-like-teacher-deep.mp3', DEEP))
    step('mms', lambda: mms(lines, f'{work}/mms_raw.wav'))
    if os.path.exists(f'{work}/mms_raw.wav'):
        step('mms24', lambda: to24(f'{work}/mms_raw.wav', f'{work}/mms.wav'))
        step('1-open-ai-voice', lambda: mp3(f'{work}/mms.wav', f'{out}/1-open-ai-voice.mp3'))
        step('like-teacher', lambda: clone(f'{work}/mms.wav', ref, f'{work}/m_clone.wav'))
        if os.path.exists(f'{work}/m_clone.wav'):
            step('2-like-teacher', lambda: mp3(f'{work}/m_clone.wav', f'{out}/2-like-teacher.mp3'))
            step('3-like-teacher-soft', lambda: mp3(f'{work}/m_clone.wav', f'{out}/3-like-teacher-soft.mp3', SOFT))
            step('4-like-teacher-deep', lambda: mp3(f'{work}/m_clone.wav', f'{out}/4-like-teacher-deep.mp3', DEEP))
    json.dump(rep, open(os.path.join(out, 'report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k != 'errors'}, ensure_ascii=False), list(rep['errors']))
