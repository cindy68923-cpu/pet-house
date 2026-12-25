"""錄製沒有錄音檔的單字（三個部分合在一起，當作記錄；要重錄時依序拆開執行）。
需要：piper-tts、Hugging Face rhasspy/piper-voices 的 en_US-ljspeech-high（放在 rec_work/lj_dl/v.onnx）、macOS 的 afconvert。
rec_work/todo.json＝[[單字, 檔名代號（audKey）], …]"""
# ===== 1. KK 音標轉換和合成（ljlib） =====
import json,re,wave,io,numpy as np
S='./rec_work/'
from piper import PiperVoice,SynthesisConfig
v=PiperVoice.load(S+'lj_dl/v.onnx');SR=22050
K=dict(re.findall(r'"([^"]+)":\s*"([^"]*)"',open('kk.js',encoding='utf8').read()))
# KK → 模型學過的符號（英式寫法的標記，聲音是美式）
M=[('ɛr','eəɹ'),('ɪr','iəɹ'),('ʊr','ʊəɹ'),('ɔr','ɔːɹ'),('or','ɔːɹ'),('ɑr','ɑːɹ'),('aɪ','aɪ'),('aʊ','aʊ'),('ɔɪ','ɔɪ'),('tʃ','tʃ'),('dʒ','dʒ'),('hw','w'),('ḷ','əl'),('ṇ','ən'),('ŋ','ŋ'),('ɝ','ɜː'),('ɚ','əɹ'),('æ','a'),('e','eɪ'),('o','əʊ'),('i','iː'),('u','uː'),('ɑ','ɒ'),('ɔ','ɔː'),('r','ɹ'),('g','ɡ')]
V=set('aeiouæɑɔəɚɛɝɪʊʌ')
def ipa(k):
    k=k.split('/')[0].split(';')[0].replace('l̩','ḷ').replace('n̩','ṇ').strip();out='';st='';i=0
    while i<len(k):
        c=k[i]
        if c in 'ˋˈ':st='ˈ';i+=1;continue
        if c in 'ˏˌ':st='ˌ';i+=1;continue
        if c==' ':out+=' ';i+=1;continue
        for a,b in M:
            if k.startswith(a,i):
                # 母音＋r 後面還有母音時，r 屬於下一個音節
                break
        else:a=b=c
        nx=bool(k[i+len(a):].lstrip('ˋˏˈˌ')) and k[i+len(a):].lstrip('ˋˏˈˌ')[0] in 'aeiouæɑɔəɚɛɝɪʊʌḷṇ'
        if nx and a in('ɛr','ɪr','ʊr'):b={'ɛr':'ɛɹ','ɪr':'ɪɹ','ʊr':'ʊɹ'}[a]
        if nx and a=='ɝ':b='ɜːɹ'
        if st and (a[0] in V or a in 'ḷṇ'):out+=st;st=''
        out+=b;i+=len(a)
    if 'ˈ' not in out:
        j=next((j for j,c in enumerate(out) if c in 'aeiəɛɒɑɔɜɪʊʌu'),0);out=out[:j]+'ˈ'+out[j:]
    return re.sub('ɪ$','i',out) if not re.search('[aeɔ]ɪ$',out) else out
def syn(p,ls=1.28,ns=.35,nw=.25):
    p=p+'.';a=v.phoneme_ids_to_audio(v.phonemes_to_ids(list(p)),SynthesisConfig(length_scale=ls,noise_scale=ns,noise_w_scale=nw));a=a[0] if isinstance(a,tuple) else a
    a=np.asarray(a,float).ravel();e=np.where(abs(a)>abs(a).max()*.015)[0];return a[max(0,e[0]-400):e[-1]+1400]
def save(a,f):
    with wave.open(f,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a/abs(a).max()*25000).astype(np.int16).tobytes())

# ===== 2. 錄音 =====
import sys,os,subprocess,time
a,n=int(sys.argv[1]),int(sys.argv[2]);T=json.load(open(S+'todo.json'));t0=time.time();R={}
for i,(w,k) in enumerate(T):
    if i%n!=a:continue
    f=S+f'rec/{i}'
    if os.path.exists(f+'.m4a'):continue
    p=ipa(K[w]);x=syn(p);x=x/np.sqrt((x[abs(x)>abs(x).max()*.05]**2).mean())*3300;x=np.clip(x,-32000,32000);x[:150]*=np.linspace(0,1,150);x[-400:]*=np.linspace(1,0,400)
    with wave.open(f+'.wav','wb') as o:o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes(x.astype(np.int16).tobytes())
    subprocess.run(['afconvert','--no-filler','-f','m4af','-d','aac','-b','32000',f+'.wav',f+'.m4a'],check=True)
    if len(sys.argv)>3 and time.time()-t0>float(sys.argv[3]):break
print(a,'完成',round(time.time()-t0))

# ===== 3. 去掉空白填充、打包成 aud/x*.js =====
import json,struct,base64,collections,os
S='./rec_work/';T=json.load(open(S+'todo.json'));R='aud/'
def slim(b):  # 去掉 free（空白填充）和 udta，修正資料位置
    P=[];a=0
    while a<len(b):
        n=struct.unpack('>I',b[a:a+4])[0] or len(b)-a;P.append([b[a+4:a+8],b[a:a+n]]);a+=n
    k=[p[0] for p in P];assert k.index(b'moov')<k.index(b'mdat')
    m=dict(P)[b'moov'];i=m.index(b'udta')-4;n=struct.unpack('>I',m[i:i+4])[0];m=m[:i]+m[i+n:];m=struct.pack('>I',len(m))+m[4:]
    old=sum(len(p[1]) for p in P[:k.index(b'mdat')]);new=len(dict(P)[b'ftyp'])+len(m);j=m.index(b'stco')+8;c=struct.unpack('>I',m[j:j+4])[0]
    for q in range(c):
        o=j+4+q*4;m=m[:o]+struct.pack('>I',struct.unpack('>I',m[o:o+4])[0]-old+new)+m[o+4:]
    return dict(P)[b'ftyp']+m+dict(P)[b'mdat']
G=collections.OrderedDict();miss=0
for i,(w,k) in enumerate(T):
    f=S+f'rec/{i}.m4a'
    if not os.path.exists(f):miss+=1;continue
    G.setdefault(k,{})[w]=base64.b64encode(slim(open(f,'rb').read())).decode()
s=0
for k,o in G.items():
    t='AUDSET('+json.dumps(o,separators=(',',':'))+')';s+=len(t);open(R+k+'.js','w').write(t)
print('檔案',len(G),'字',sum(map(len,G.values())),'缺',miss,'總MB',round(s/1e6,1),'平均KB',round(s/len(G)/1e3))
