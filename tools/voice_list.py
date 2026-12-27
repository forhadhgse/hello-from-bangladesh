"""List the Azure voices this key's region offers for Bangla and English (incl. multilingual HD voices)
and read a short sample passage with each candidate (runs in GitHub Actions; outputs go to voice/, not the site)."""
import json, os, sys, urllib.request, html, time, glob
KEY, REGION = os.environ.get('AZURE_SPEECH_KEY', ''), os.environ.get('AZURE_SPEECH_REGION', '')
if not KEY: print('no key'); sys.exit(0)
req = urllib.request.Request(f'https://{REGION}.tts.speech.microsoft.com/cognitiveservices/voices/list', headers={'Ocp-Apim-Subscription-Key': KEY})
voices = json.load(urllib.request.urlopen(req, timeout=60))
keep = [v for v in voices if v['Locale'].startswith(('bn-', 'en-GB', 'en-IN')) or 'bn-BD' in v.get('SecondaryLocaleList', []) or 'bn-IN' in v.get('SecondaryLocaleList', [])]
os.makedirs('voice/azure-samples', exist_ok=True)
json.dump([{k: v.get(k) for k in ('ShortName', 'Gender', 'Locale', 'VoiceType', 'SecondaryLocaleList', 'StyleList')} for v in keep], open('voice/azure-samples/voices.json', 'w'), indent=1)
print('region', REGION, 'voices', len(voices), 'kept', len(keep))
job = json.load(open('voice/azure-samples/job.json', encoding='utf-8'))
URL = f'https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1'
rep = {}
for s in job['samples']:
    out = f"voice/azure-samples/{s['name']}.mp3"
    if os.path.exists(out): continue
    text = job['text'][s['lang']]
    inner = f"<prosody rate='{s.get('rate', '0%')}' pitch='{s.get('pitch', '0%')}'>{html.escape(text)}</prosody>"
    if s.get('wrap'): inner = f"<lang xml:lang='{s['wrap']}'>{inner}</lang>"
    ssml = f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xmlns:mstts='https://www.w3.org/2001/mstts' xml:lang='{s['wrap'] or s['voice'][:5]}'><voice name='{s['voice']}'>{inner}</voice></speak>" if s.get('wrap') else f"<speak version='1.0' xml:lang='{s['voice'][:5]}'><voice name='{s['voice']}'>{inner}</voice></speak>"
    r = urllib.request.Request(URL, data=ssml.encode(), method='POST', headers={'Ocp-Apim-Subscription-Key': KEY, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3', 'User-Agent': 'aalonova'})
    try:
        open(out, 'wb').write(urllib.request.urlopen(r, timeout=90).read()); rep[s['name']] = 'ok'
    except Exception as e:
        rep[s['name']] = f'failed: {getattr(e, "code", "")} {str(e)[:200]}'
    time.sleep(1)
json.dump(rep, open('voice/azure-samples/report.json', 'w'), indent=1); print(rep)
