"""Explicit, cached ElevenLabs narration. Reads credentials only from the environment."""
from pathlib import Path
import argparse,base64,hashlib,json,os,time,urllib.request,urllib.error
BASE='https://api.elevenlabs.io/v1'
def main():
 p=argparse.ArgumentParser();p.add_argument('story');p.add_argument('output');a=p.parse_args();story=json.loads(Path(a.story).read_text(encoding='utf-8'));out=Path(a.output);out.mkdir(parents=True,exist_ok=True)
 voice=story.get('voice_id') or os.environ.get('ELEVENLABS_VOICE_ID','JBFqnCBsd6RMkjVDRZzb');text=story['tts_text'];settings={'stability':.4,'similarity_boost':.8,'style':.3,'use_speaker_boost':True,'speed':story.get('speed',.85)};payload={'text':text,'model_id':'eleven_multilingual_v2','seed':20261128,'voice_settings':settings};digest=hashlib.sha256(json.dumps({'voice':voice,**payload},sort_keys=True).encode()).hexdigest();meta=out/'narration-meta.json'
 if meta.exists():
  cached=json.loads(meta.read_text());assert cached['request_sha256']==digest,'Existing take differs; choose another output folder.';print(json.dumps({'status':'cached','seconds':cached['seconds']}));return
 key=os.environ.get('ELEVENLABS_API_KEY');assert key,'Set ELEVENLABS_API_KEY privately before the explicit voice command.'
 def api(route,data=None):
  req=urllib.request.Request(BASE+route,data=json.dumps(data).encode() if data else None,headers={'xi-api-key':key,'Content-Type':'application/json'},method='POST' if data else 'GET')
  with urllib.request.urlopen(req,timeout=240) as response:return json.load(response)
 sub=api('/user/subscription');available=sub.get('character_limit',0)-sub.get('character_count',0);assert available>=len(text),'Existing allowance insufficient; no overage requested.'
 started=time.monotonic();r=api('/text-to-speech/'+voice+'/with-timestamps?output_format=mp3_44100_128',payload);b=base64.b64decode(r.pop('audio_base64'));align=r.get('alignment') or r.get('normalized_alignment');assert align and len(b)>1000
 (out/'narration.mp3').write_bytes(b);(out/'alignment.json').write_text(json.dumps(align),encoding='utf-8');exact=None
 try:
  history=api('/history?page_size=10&voice_id='+voice)
  for item in history.get('history',[]):
   if item.get('text')==text and item.get('voice_id')==voice:
    lo=item.get('character_count_change_from');hi=item.get('character_count_change_to');exact=abs(hi-lo) if lo is not None and hi is not None else None;break
 except Exception:pass
 receipt={'request_sha256':digest,'voice':'George','voice_id':voice,'model':payload['model_id'],'settings':settings,'characters':len(text),'api_calls':1,'seconds':max(align['character_end_times_seconds']),'request_seconds':round(time.monotonic()-started,2),'exact_history_credits':exact,'existing_allowance_only':True,'digital_speed_or_pitch_change':False}
 meta.write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:receipt[k] for k in ['voice','seconds','characters','exact_history_credits']}))
if __name__=='__main__':
 try:main()
 except urllib.error.HTTPError as e:print(json.dumps({'status':'failed','http_status':e.code,'private_response_withheld':True}));raise SystemExit(1)
