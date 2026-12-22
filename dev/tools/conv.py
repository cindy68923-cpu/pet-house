import json,re,cmudict
D=cmudict.dict()
WORD=['']
V={'AA':'ɑ','AE':'æ','AH':'ʌ','AO':'ɔ','AW':'aʊ','AY':'aɪ','EH':'ɛ','ER':'ɝ','EY':'e','IH':'ɪ','IY':'i','OW':'o','OY':'ɔɪ','UH':'ʊ','UW':'u'}
C={'B':'b','CH':'tʃ','D':'d','DH':'ð','F':'f','G':'g','HH':'h','JH':'dʒ','K':'k','L':'l','M':'m','N':'n','NG':'ŋ','P':'p','R':'r','S':'s','SH':'ʃ','T':'t','TH':'θ','V':'v','W':'w','Y':'j','Z':'z','ZH':'ʒ'}
ON2={'pl','bl','kl','gl','fl','sl','pr','br','tr','dr','kr','gr','fr','θr','ʃr','sp','st','sk','sm','sn','sw','tw','dw','kw','gw','θw','pj','bj','kj','gj','fj','vj','mj','hj','spl','spr','str','skr','skw','skj','spj','dj','tj','nj','θj','lj','sj','zj','hw'}
def legal(cl):
    if not cl: return True
    if len(cl)==1: return cl[0]!='ŋ'
    return ''.join(cl) in ON2
def conv(ph):
    segs=[]  # (sym, isvowel, stress)
    ph=list(ph)
    ones=[i for i,p in enumerate(ph) if p.endswith('1')]
    for i in ones[:-1]: ph[i]=ph[i][:-1]+'2'
    lastv=max(i for i,p in enumerate(ph) if p[-1].isdigit())
    for idx,p in enumerate(ph):
        i_last=idx==lastv
        m=re.match(r'([A-Z]+)(\d)?',p);b,s=m.group(1),m.group(2)
        if b in V:
            s=int(s);v=V[b]
            if b=='AH' and s==0: v='ə'
            if b=='ER' and s==0: v='ɚ'
            if b=='IY' and s==0: v='ɪ'
            if b=='IY' and s==2 and i_last: v='ɪ';s=0
            if b=='UW' and s==0: v='ʊ*'
            segs.append([v,1,s])
        else: segs.append([C[b],0,None])
    # ER0 before vowel -> ə + r
    i=0
    while i<len(segs)-1:
        if segs[i][0]=='ɚ' and segs[i+1][1]: segs[i:i+1]=[['ə',1,0],['r',0,None]]
        i+=1
    for i in range(len(segs)):
        if segs[i][0]=='ʊ*': segs[i][0]='ʊ' if i+1<len(segs) and segs[i+1][1] else 'u'
    W=WORD[0]
    for i in range(1,len(segs)):
        if segs[i][0]=='u' and segs[i-1][0] in('t','d','n','θ') and re.search('tu|du|nu|thu|tew|dew|new|neu|deu|teu',W):
            segs[i][0]='ju'
        if segs[i][0]=='ɔ' and i+1<len(segs) and segs[i+1][0]=='r' and re.search('oar|ore|our|oor',W):
            segs[i][0]='o'
    # syllabic l/n
    if len(segs)>=3 and segs[-2][0]=='ə' and segs[-1][0]=='l' and not segs[-3][1] and segs[-3][0]!='r':
        segs=segs[:-2]+[['ḷ',1,0]]
    elif len(segs)>=3 and segs[-2][0]=='ə' and segs[-1][0]=='n' and segs[-3][0] in('t','d'):
        segs=segs[:-2]+[['ṇ',1,0]]
    vi=[i for i,s in enumerate(segs) if s[1]]
    marks={}
    if len(vi)>1:
        prev=-1
        for k,i in enumerate(vi):
            st=segs[i][2]
            if st==2 and k+1<len(vi) and segs[vi[k+1]][2]==1: continue
            if st in(1,2):
                lo=vi[k-1]+1 if k>0 else 0
                cons=[segs[j][0] for j in range(lo,i)]
                n=len(cons)
                start=i
                for t in range(n,-1,-1):
                    if legal(cons[n-t:]): start=i-t;break
                if k==0: start=0
                marks[start]='ˋ' if st==1 else 'ˏ'
    out=''
    for j,s in enumerate(segs):
        out+=marks.get(j,'')+s[0]
    return out
def pstress(ph):
    v=[i for i,p in enumerate(ph) if p[-1].isdigit()]
    return [k for k,i in enumerate(v) if ph[i].endswith('1')]
def pick(word,pos):
    vs=D[word]
    if len(vs)==1: return vs[0]
    ps=[pstress(v) for v in vs]
    if len(set(tuple(p) for p in ps))>1 and len(set(len([x for x in v if x[-1].isdigit()]) for v in vs))==1:
        if pos.startswith('v'): return max(vs,key=lambda v:pstress(v)[0] if pstress(v) else 0)
        if pos.startswith(('n','adj')): return min(vs,key=lambda v:pstress(v)[0] if pstress(v) else 9)
    return vs[0]
def kk(w,pos):
    toks=re.findall(r"[a-zA-Z']+",w)
    r=[]
    for t in toks:
        t=t.lower();WORD[0]=t
        if t not in D: return None
        r.append(conv(pick(t,pos)))
    return ' '.join(r)
if __name__=='__main__':
    W=json.load(open('/tmp/words.json'));J=json.load(open('/tmp/jzx.json'))
    same=diff=0;ex=[]
    for w in W:
        if w[0] in J and J[w[0]][0]:
            k=kk(w[0],w[3])
            if k is None: continue
            if k==J[w[0]][0]: same+=1
            else: diff+=1;ex.append((w[0],k,J[w[0]][0]))
    print(same,diff)
    for e in ex[:60]: print(e)

HOMO=set('record object present conflict contract desert produce insult permit progress project protest rebel refund subject suspect contest convert convict decrease increase export import transport extract compound compact combat discount conduct console content digest defect escort exploit address ally addict abstract accent attribute complex concrete contrast perfect upset survey torment transfer update upgrade implant incline insert intern invite outline recall reject segment frequent minute refuse excess discharge detail combine dictate'.split())
FUNC={'a':'ə','an':'æn','and':'ænd','can':'kæn','as':'æz','for':'fɔr','to':'tu','of':'ɑv','from':'frɑm','at':'æt','than':'ðæn','that':'ðæt','was':'wɑz','were':'wɝ','have':'hæv','has':'hæz','had':'hæd','the':'ðə','or':'ɔr','but':'bʌt','some':'sʌm','them':'ðɛm','us':'ʌs','your':'jʊr','you':'ju','be':'bi','been':'bɪn','does':'dʌz','because':'bɪˋkɔz','again':'əˋgɛn','against':'əˋgɛnst','into':'ˋɪntu','would':'wʊd','could':'kʊd','should':'ʃʊd','must':'mʌst','will':'wɪl','shall':'ʃæl','am':'æm','are':'ɑr','is':'ɪz','his':'hɪz','her':'hɝ','him':'hɪm','my':'maɪ','by':'baɪ','do':'du','what':'hwɑt','when':'hwɛn','where':'hwɛr','which':'hwɪtʃ','why':'hwaɪ','while':'hwaɪl','white':'hwaɪt','whether':'ˋhwɛðɚ','either':'ˋiðɚ','neither':'ˋniðɚ','read':'rid','live':'lɪv','use':'juz','wind':'wɪnd','tear':'tɪr','close':'kloz','bow':'baʊ','dove':'dʌv','bass':'bes','lead':'lid','wound':'wund','row':'ro','sow':'so','fine':'faɪn','fire':'faɪr','flour':'flaʊr','hour':'aʊr','our':'aʊr','calm':'kɑm','palm':'pɑm','often':'ˋɔfən','data':'ˋdetə','route':'rut','either':'ˋiðɚ','economic':'ˏikəˋnɑmɪk','economics':'ˏikəˋnɑmɪks','economical':'ˏikəˋnɑmɪkḷ','effect':'ɪˋfɛkt','effective':'ɪˋfɛktɪv','emotion':'ɪˋmoʃən','emotional':'ɪˋmoʃənḷ','emergency':'ɪˋmɝdʒənsɪ','emerge':'ɪˋmɝdʒ','erupt':'ɪˋrʌpt','buffet':'bʌˋfe','debut':'deˋbju','decade':'ˋdɛked','essay':'ˋɛse','fertile':'ˋfɝtḷ','finance':'fəˋnæns','financial':'faɪˋnænʃəl','direct':'dəˋrɛkt','during':'ˋdjʊrɪŋ','ear':'ɪr','era':'ˋɪrə','exile':'ˋɛgzaɪl','curry':'ˋkɝɪ','current':'ˋkɝənt','cooperate':'koˋɑpəˏret','cooperation':'koˏɑpəˋreʃən','combine':'kəmˋbaɪn','detach':'dɪˋtætʃ','amateur':'ˋæməˏtʃʊr','coupon':'ˋkupɑn','arithmetic':'əˋrɪθməˏtɪk','automobile':'ˋɔtəməˏbil','fiance':'ˏfiɑnˋse','aunt':'ænt','clothes':'kloðz','cruel':'ˋkruəl','dial':'ˋdaɪəl','fuel':'ˋfjuəl','diary':'ˋdaɪərɪ','dual':'ˋdjuəl','aisle':'aɪl','foreign':'ˋfɔrɪn','foreigner':'ˋfɔrɪnɚ','forest':'ˋfɔrɪst','every':'ˋɛvrɪ','already':'ɔlˋrɛdɪ','always':'ˋɔlwez','either':'ˋiðɚ','fall':'fɔl','beyond':'bɪˋjɑnd','O.K.':'ˋoˋke','T-shirt':'ˋtiˏʃɝt','antonym':'ˋæntəˏnɪm','brassiere':'brəˋzɪr','dragonfly':'ˋdrægənˏflaɪ','examinee':'ɪgˏzæməˋni','stomachache':'ˋstʌməkˏek','toothache':'ˋtuθˏek','Mr.':'ˋmɪstɚ','Mrs.':'ˋmɪsɪz','Ms.':'mɪz','sine qua non':'ˏsaɪnɪ kwe ˋnɑn','bon mot':'bɑn ˋmo','faux pas':'fo ˋpɑ','terra incognita':'ˋtɛrə ɪnˋkɑgnɪtə'}
def score(v,t):
    k=conv(v);s=len(v)*1.0
    if re.search('alm|alk|olk|ould|alf',t) and 'l' in k: s-=3
    if 'ɔ' in k and re.search('au|aw|ough|alk|all|o(ss|st|f|g|th|ng)',t): s+=1
    if 'ɑ' in k and re.search('au|aw|ough|alk|all|o(ss|st|f|g|th|ng)',t): s-=1
    s+=0.5*sum(1 for p in v if p in('AE1','AE2'))-0.5*sum(1 for p in v if p in('EH1','EH2'))*('a' in t and 'e' not in t)
    s+=0.3*k.count('ɪ')-0.3*v.count('AE0')-1.5*sum(1 for p in v if p in('AO0','AO2') )*('or' in t)
    return s
def pick2(word,pos):
    vs=D[word]
    if len(vs)==1: return vs[0]
    ps=[pstress(v) for v in vs]
    if word in HOMO:
        p1=pos.split('/')[0]
        if p1.startswith('v'): return max(vs,key=lambda v:(pstress(v)[0] if pstress(v) else 0,score(v,word)))
        return min(vs,key=lambda v:(pstress(v)[0] if pstress(v) else 9,-score(v,word)))
    f=ps[0]
    cand=[v for v,p in zip(vs,ps) if p==f and not (not word.endswith('s') and v[-1] in('Z','S') and vs[0][-1] not in('Z','S'))]
    return max(cand,key=lambda v:(score(v,word),-vs.index(v)))
def drop2(k,t):
    # 2-syllable words: drop secondary after primary unless compound
    if k.count('ˏ')==1 and k.index('ˏ')>k.find('ˋ')>=0:
        nv=len(re.findall('aɪ|aʊ|ɔɪ|[iɪeɛæɑɔoʊuʌəɝɚḷṇ]',k))
        if nv==2:
            comp=any(t[:i] in D and t[i:] in D and len(t[:i])>=4 and len(t[i:])>=4 for i in range(4,len(t)-3))
            if not comp: k=k.replace('ˏ','')
    return k
def fix(k,t):
    # keep only last secondary before primary
    p=k.find('ˋ')
    if p>0 and k[:p].count('ˏ')>1:
        q=k[:p].rfind('ˏ');k=k[:q].replace('ˏ','')+k[q:]
    # final open-syllable secondary 'o' -> no mark
    k=re.sub(r'ˏ([^ˏˋ]*o)$',r'\1',k) if 'ˋ' in k and k.rfind('ˏ')>k.find('ˋ') and re.search(r'ˏ[^aeiouɪɛæɑɔʊʌəɝɚ]*o$',k) else k
    for sp,a,b in [('et$','ət$','ɪt'),('it$','ət$','ɪt'),('ed$','əd$','ɪd'),('ess$','əs$','ɪs'),('ice$','əs$','ɪs'),('is$','əs$','ɪs'),('age$','ədʒ$','ɪdʒ'),('est$','əst$','ɪst'),('ist$','əst$','ɪst'),('ic$','ək$','ɪk'),('ate$','ət$','ɪt'),('ute$','ət$','ɪt')]:
        m=max(k.rfind('ˋ'),k.rfind('ˏ'))
        if m<0: continue
        tail=k[m:]
        if re.search(sp,t) and re.search(a,k) and len(re.findall('aɪ|aʊ|ɔɪ|[iɪeɛæɑɔoʊuʌəɝɚḷṇ]',tail))>=2:
            k=re.sub(a,b,k)
    return k
def kk2(w,pos):
    if w in FUNC: return FUNC[w]
    toks=re.findall(r"[a-zA-Z']+",w)
    r=[]
    for t in toks:
        tl=t.lower();WORD[0]=tl
        if len(toks)>1 and tl in FUNC: r.append(FUNC[tl].replace('ˋ','') if len(toks)>1 else FUNC[tl]);continue
        if tl not in D: return None
        k=fix(drop2(conv(pick2(tl,pos)),tl),tl)
        if len(toks)>1: pass
        r.append(k)
    return ' '.join(r)
