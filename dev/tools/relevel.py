"""補充單字（原 9–11 級）該放進第幾級：用法 python3 dev/tools/relevel.py ecdict.csv 新增單字清單.xlsx
官方 6012 字的使用頻率（ECDICT 的 bnc／frq 排名）當尺；衍生字再參考原形字的級別。最後套用人工校正 FIX。輸出 dev/plan/補充單字分級.csv 和 dev/plan/mvl.txt（照 WORDS 順序的級別數字，貼進 index.html 的 MVL）"""
import csv,json,re,sys,math,statistics as st,openpyxl
csv.field_size_limit(10**9)
t=open('index.html',encoding='utf8').read();i=t.index('const WORDS=')+12;W,_=json.JSONDecoder().raw_decode(t[i:])
wb=openpyxl.load_workbook(sys.argv[2],read_only=True)
kind={r[1]:r[5] for r in list(wb['新增單字'].iter_rows(values_only=True))[1:]}
off={}
for w in W:
  if w[2]<=6:off.setdefault(w[0].lower(),w[2])
ent=[w for w in W if 9<=w[2]<=11]
need={w[0].lower() for w in ent}|set(off);rk={}
for r in csv.DictReader(open(sys.argv[1],encoding='utf8')):
  k=r['word'].lower()
  if k in need:
    q=[int(r[c] or 0) for c in('bnc','frq')];q=[x for x in q if x>0]
    if q:rk[k]=min(rk.get(k,1e9),math.exp(sum(map(math.log,q))/len(q)))
med=[st.median(rk[w] for w,l in off.items() if l==L and w in rk) for L in range(1,7)]
cut=[math.sqrt(a*b) for a,b in zip(med,med[1:])]
def fl(w):
  r=rk.get(w,1e9);return 1+sum(r>c for c in cut)
IR={'unlucky':'lucky'}
PRE=['un','in','im','il','ir','dis','non','mis','re','over','under','fore','inter','out','sub','super','co','pre','anti']
SUF=['ly','ness','ment','ful','less','able','ible','er','or','ist','ism','ity','al','ial','ic','ical','ive','ative','ation','ition','ion','ure','y','ous','ish','en','ize','ship','hood','dom','ed','ing','s','ance','ence','ant','ent','ary','ery','ry','ward','wards','th','ality','ility','ability','ically','ally','ified','ee','ess','age']
def stems(w):
  o=set()
  for s in SUF:
    if w.endswith(s) and len(w)-len(s)>=3:
      b=w[:-len(s)];o|={b,b+'e',b+'y'}
      if b.endswith('i'):o.add(b[:-1]+'y')
      if b[-1]==b[-2]:o.add(b[:-1])
      if s in('ly',):o|={b+'le',b+'l',b+'ic'}
      if s=='y' :o.add(b+'le')
      if s=='ability':o|={b+'able'}
      if s=='ility':o|={b+'le'}
      if s=='ation':o|={b+'ate',b+'e'}
      if s=='ion':o|={b+'e',b[:-1]+'d',b[:-1]+'de',b[:-1]+'t'}
      if s in('ence','ance'):o|={b+'ent',b+'ant'}
  if w.endswith('bly'):o.add(w[:-1]+'e')
  return o
def base(w):
  c=set();q=[(w,0)];seen={w}
  while q:
    x,d=q.pop(0)
    if x!=w and x in off:c.add((d,-len(x),x));continue
    if d>=3:continue
    n=set(stems(x))
    for p in PRE:
      if x.startswith(p) and len(x)-len(p)>=3:n.add(x[len(p):])
    for y in n:
      if y not in seen:seen.add(y);q.append((y,d+1))
  return min(c)[2] if c else None
# 人工校正：原形字認錯、複合字、頻率低但很生活化的字
FIX={w:int(l) for l,s in {
1:'reader',
2:'overly curly nineteenth impossible seller smoker southeast northeast southwest northwest sunset sunrise bedtime classroom sunshine bedside armchair unknown unhappy',
3:'immediately girlfriend boyfriend sunlight moonlight daytime midday raincoat bookcase wallpaper footprint fingerprint handshake laptop kitten teddy buddy newborn teen calf teaspoon tablespoon staircase stairway fingertip fingernail rooftop roadside hillside worldwide nationwide lifestyle daylight downhill barefoot footstep sweetheart farmhouse farmland pathway walkway firefighter newcomer earnings unfortunately surprisingly truly raspberry unwanted noun adjective verb unfinished upcoming dart mosaic',
4:'unemployed taxpayer backup hue halfway heartbeat checkpoint runaway typewriter headlight horseback waterfront waterway skyline snapshot soundtrack artwork paperwork billboard newsletter highland cockpit runway battlefield saucepan graveyard gunshot shotgun gunfire gunman toddler tractor crisp crust homemade nylon query modem memo crunch crumb unlimited talented biologist mathematician sticker racer turnaround eyewitness rectangular fuzzy crossroads tattoo mural cinnamon parsley plank finale supplier repeatedly increasingly mammoth cellar geographic untouched unseen unchanged unspoken baggy lavender wasp fiddle marsh chuckle whisk mummy butler snort hound beak geometric triangular numerical buck dietary periodically',
5:'reliability insure descendant muster kinship retaliation inmate implant displace elite module nonetheless siren interface barrage affective contraction warden pastor charter impair pollen petal waver pageant resonance legion alteration deterioration antiquity gravy banish commence rustic insulation underlie override oversight foremost forefront coefficient reactor misconduct notation overtime impart infuse forearm lineage motorist disarm unsettle unrest recount containment baseline benchmark blueprint footnote turnover takeover sideline loophole lookout standpoint drawback withstand downside shortfall setback safeguard ballroom courthouse courtroom marketplace wetland landowner lightweight heavyweight warfare wartime postwar comeback freshwater armor downturn hardwood landfill cutback payroll noteworthy showdown stronghold gateway pantry scarlet shoreline maximize collaborate signify unpaid upbringing utmost deception vibrant volcanic mythology comic collide dilute factual biotechnology multimedia nostalgia renovation secrecy sideways terminology visibility pollutant overwhelmingly multinational maternal inhale famine adventurous accessibility absorption attentive appendix breathtaking binoculars cassette charcoal compartment conjunction degrade dice embassy fortress hesitant infrared insulin introductory craftsman knuckle limestone hive lame metallic migrate nanny omission orchestrate compression pamphlet paralysis parasite periodic pierce plaster plight prairie provocative raft reel repetitive scanner simulate simulation spike stump swirl unbearable unbelievable unidentified unpredictable visible vault verify vintage wedge arthritis aquatic atmospheric boutique chatter exquisite extravagant floral foliage geological hiss tread truce uranium voltage turkey',
6:'gunner',
}.items() for w in s.split()}
FIX.update(turkey=3,periodic=4)
out=[];from collections import Counter;C=Counter()
for w in ent:
  e=w[0].lower();f=fl(e);k=kind.get(w[0],'');b=base(e) if w[2]==10 else None
  if w[2]==9:L=1 if w[3].startswith('num') or (w[0][0].isupper()) else min(f,2)
  elif b:B=off[b];L=B if e.endswith('ly') and stems(e)&{b} else max(B,min(f,B+2))
  else:L=max(f,3)
  L=FIX.get(w[0],min(L,6));C[w[2],L]+=1;out.append([w[0],w[1],w[3],k,w[2],b or '',off.get(b,''),f,L])
miss=[w for w in FIX if w not in {x[0] for x in out}];print('校正表裡用不到的字',miss)
csv.writer(open('dev/plan/補充單字分級.csv','w',encoding='utf-8-sig',newline='')).writerows([['單字','中文','詞性','分類','原級','原形字','原形字級','頻率級','新級']]+out)
print([round(m) for m in med],[round(c) for c in cut]);print(sorted(C.items()))
open('dev/plan/mvl.txt','w').write(''.join(str(x[-1]) for x in out))
