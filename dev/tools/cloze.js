// 例句填空的標記：node dev/tools/cloze.js（改過 SENT／SX 的例句後要重跑）
// 每一句依「空格以外的字有多少線索」給分（越少見的字線索越多）。輸出 index.html 的 CZ1、CZ2，照 WORDS 順序一字一碼：
//   CZ1＝可以拿來填空的句子（1＝第 1 句、2＝第 2 句、4＝第 3 句，相加）；CZ2＝線索很夠的句子（可以配同詞性的選項）
const fs=require('fs'),vm=require('vm');const OKS=4.5,STR=8;let h=fs.readFileSync('index.html','utf8').split('\n');
const li=k=>h.findIndex(l=>l.startsWith('const '+k+'='));const c=vm.createContext({});
const i=li('WORDS');let j=i;while(!/\];?\s*$/.test(h[j]))j++;
vm.runInContext(h.slice(i,j+1).join('\n').replace('const WORDS','var WORDS'),c);for(const k of ['SENT','SX'])vm.runInContext(h[li(k)].replace('const '+k,'var '+k),c);
const A=c.WORDS.map(w=>({en:w[0],disp:w[4]||w[0],exs:[c.SENT[w[0]+'#'+w[2]]||c.SENT[w[0]]||'',...(c.SX[w[0]+'#'+w[2]]||c.SX[w[0]]||[])]}));
const STOP=new Set("a an the i you he she it we they me him her us them my your his its our their this that these those is are was were be been being am do does did done have has had having will would can could may might must shall should not no and or but so if as at by for from in into of on onto to with out up down off over about than then there here what who whom which when where why how all any some each every very too also just only even more most much many lot lots now today yesterday tomorrow ago last next again always never often sometimes usually still already yet mr mrs ms dr tom mary john amy ben anna jack lisa".split(' '));
const stem=w=>{for(const x of ['ing','ied','ies','ed','es','s','ly','er'])if(w.endsWith(x)&&w.length-x.length>2)return w.slice(0,-x.length);return w};
const toks=e=>e.toLowerCase().match(/[a-z']+/g)||[],esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const rest=(a,e)=>{const m=/⟦.+?⟧/.exec(e);if(m)return e.replace(m[0],' ');const cs=[a.en,...String(a.disp).split('/').map(x=>x.replace(/\(.*?\)/g,'').trim()).filter(x=>x&&x!==a.en)];for(const q of cs){const r=new RegExp('\\b('+esc(q)+'[a-z]*)(?![a-z])','i');if(r.test(e))return e.replace(r,' ')}return null};
const df={};let N=0;for(const a of A)for(const e of a.exs)if(e){N++;for(const t of new Set(toks(e).map(stem)))df[t]=(df[t]||0)+1}
const score=(a,e)=>{const r=e&&rest(a,e);if(!r)return -1;let s=0;for(const t of new Set(toks(r).filter(t=>!t.includes("'")&&!STOP.has(t))))s+=Math.min(6,Math.max(0,Math.log(N/df[stem(t)])-3.2));return s};
let z1='',z2='',one=0,all=[];for(const a of A){const s=a.exs.map(e=>score(a,e)),mx=Math.max(...s);let p=0,q=0;s.forEach((x,k)=>{if(x>=0&&(x>=OKS||x===mx&&mx<OKS))p|=1<<k;if(x>=STR)q|=1<<k});z1+=p;z2+=q;if(mx<OKS)one++;all.push(...s)}
for(const [k,v] of [['CZ1',z1],['CZ2',z2]]){const l=`const ${k}='${v}';`;const n=li(k);if(n>=0)h[n]=l;else h.splice(li('SX')+1,0,l)}
fs.writeFileSync('index.html',h.join('\n'));console.log('字數',z1.length,'句數',N,'能填空',[...z1].reduce((s,x)=>s+[0,1,1,2,1,2,2,3][x],0),'線索很夠',[...z2].reduce((s,x)=>s+[0,1,1,2,1,2,2,3][x],0),'沒有達標（用最好的一句）',one,'找不到空格',all.filter(x=>x<0).length);
