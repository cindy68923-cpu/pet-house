"""把遊戲的配樂先錄成音檔 music/*.m4a（手機不用即時演奏，久了才不會抖）。
用法：python dev/tools/music_render.py [曲名…]（不寫＝全部；只能在 Mac 上跑，要用 afconvert）
樂譜在 src/music.js 和 index.html 的 ST（cafe、out）；改了樂譜或樂器就重跑，並把 index.html 裡 music/…m4a 的 ?v= 加 1。
每首錄一整輪，最後的餘音疊回開頭，頭尾再各多錄 0.25 秒（MPAD），所以循環沒有縫。音量照原本即時演奏的大小。"""
import sys,base64,subprocess,wave,tempfile,os
from pathlib import Path
import numpy as np
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[2];SR=44100;PAD=.25
h=(R/'index.html').read_text('utf8');m=(R/'src/music.js').read_text('utf8')
js=h[h.index('const SND=(()=>{'):h.index('window.SNDX=SND;')]+m[:m.index('// 現在的畫面該放哪一首')]
SEED="let _s=20270101;Math.random=()=>{_s=(_s*1664525+1013904223)>>>0;return _s/4294967296};\n"
REC='''async([k,raw])=>{_s=20270101;const L=SND._len(k),c=new OfflineAudioContext(1,Math.ceil(44100*(L+8)),44100);SND._off(c,raw);SND._sched(3,k);
for(let t=2;t<L;t+=2)c.suspend(t).then(()=>{SND._sched(Math.min(t+3,L-.05),k);c.resume()});
const d=(await c.startRendering()).getChannelData(0),u=new Uint8Array(d.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(0,u.subarray(i,i+32768));return [L,btoa(s)]}'''
out=R/'music';out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERR',e))
    g.set_content('<script>'+SEED+js+'window.SND=SND;window.KS=["cafe","out",...Object.keys(MUS)]</script>')
    for k in sys.argv[1:] or g.evaluate('KS'):
        L,d=g.evaluate(REC,[k,True]);a=np.frombuffer(base64.b64decode(d),'<f4').astype(float)
        _,d=g.evaluate(REC,[k,False]);ref=np.frombuffer(base64.b64decode(d),'<f4').astype(float)
        n=round(L*SR);x=a[:n].copy();t=a[n:];x[:len(t)]+=t
        x*=np.sqrt((ref[:n]**2).mean()/(x**2).mean());pk=abs(x).max()
        if pk>.8:x*=.8/pk
        q=round(PAD*SR);y=np.concatenate([x[-q:],x,x[:q*2]])
        w=tempfile.mktemp('.wav')
        with wave.open(w,'wb') as f:f.setparams((1,2,SR,0,'NONE',''));f.writeframes((y*32767).astype('<i2').tobytes())
        subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',w,str(out/f'{k}.m4a')],check=True);os.remove(w)
        print(f'{k:7}{L:6.1f}s peak {pk:.2f} rms {np.sqrt((x**2).mean()):.3f} {(out/f"{k}.m4a").stat().st_size//1024}KB')
    b.close()
