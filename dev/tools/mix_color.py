"""米克斯（必魯）的毛色：dev/art/mix/（原本的淺褐色）→ spr/mix_*.webp、spr/A_mix.webp（紅棕色，背部最深；白毛、眼睛、鼻子、舌頭不動）。
順便把臉和白毛上被去背挖掉的小洞補起來。可以重複執行。"""
import glob,json,os,re
import numpy as np
from PIL import Image
from scipy import ndimage
G=ndimage.gaussian_filter
def one(f):
  n=os.path.basename(f)[4:-5];a=np.array(Image.open(f).convert('RGBA')).astype(float);c,al=a[...,:3],a[...,3]/255
  # 補洞：四周都是身體、而且旁邊是淺色毛的小洞
  solid=al>.85;lab,k=ndimage.label(~solid);edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]));near=ndimage.distance_transform_edt(~solid,return_distances=False,return_indices=True);lum=c.mean(-1);cnt=0
  for i,sl in enumerate(ndimage.find_objects(lab),1):
    if i in edge or sl is None or (n=='sit34' and sl[0].stop>390):continue # sit34：兩隻前腳中間本來就是空的
    y0,x0=max(sl[0].start-4,0),max(sl[1].start-4,0);w=(slice(y0,sl[0].stop+4),slice(x0,sl[1].stop+4));m=lab[w]==i;ring=ndimage.binary_dilation(m,iterations=3)&~m&solid[w];th=ndimage.distance_transform_edt(m).max()
    if m.sum()<HOLE and th<13 and lum[w][ring].mean()>LIGHT:
      fillc=c[near[0],near[1]][w];fillc=np.dstack([G(fillc[...,q],2) for q in range(3)]);c[w]=np.where(m[...,None],fillc,c[w]);al[w]=np.where(m,1,al[w]);cnt+=m.sum()
  # 半透明的白毛和臉（洞和外面相通的，用 FACE 指定範圍「先脹再縮」）；地上的影子（y>500）不動
  bg=ndimage.label(al<.5);ed=np.unique(np.r_[bg[0][0],bg[0][-1],bg[0][:,0],bg[0][:,-1]]);out=np.isin(bg[0],ed[ed>0]);m=(ndimage.distance_transform_edt(~out)>4)&(al<.99);m[500:]=False
  if n=='sit34':m[390:]=False
  if m.any():
    big,_=ndimage.label(m&(al<.5));sz=np.bincount(big.ravel());sz[0]=0;m&=~(sz[big]>HOLE*1.0)
    lb,_=ndimage.label(al<.12);s2=np.bincount(lb.ravel());s2[0]=0;legs=ndimage.binary_dilation(s2[lb]>250,iterations=4);m&=~legs
  yy,xx=np.ogrid[-13:14,-13:14];disk=yy*yy+xx*xx<=169
  for x0,y0,x1,y1 in FACE.get(n,[]):
    w=(slice(y0,y1),slice(x0,x1));s=np.pad(al[w]>.85,30);cl=ndimage.binary_fill_holes(ndimage.binary_erosion(ndimage.binary_dilation(s,disk),disk))[30:-30,30:-30];m[w]|=cl&(al[w]<.99)
  if m.any():
    lt=(c.mean(-1)>165)&(al>.97)&~m;near=ndimage.distance_transform_edt(~lt,return_distances=False,return_indices=True);fl=c[near[0],near[1]];fl=np.dstack([G(fl[...,q],3) for q in range(3)])
    A=al[...,None];c=np.where(m[...,None],c*A**2+fl*(1-A**2),c);al=np.where(m,1,al);cnt+=m.sum()
  # 上色
  r,g,b=c[...,0],c[...,1],c[...,2];tan=np.clip((g-b-14)/42,0,1)*np.clip((r-90)/60,0,1);tan=G(tan,.7)
  body=al>.5;ys=np.arange(a.shape[0])[:,None];top=np.where(body.any(0),body.argmax(0),0).astype(float);top=G(top,12);ht=max(np.ptp(np.where(body.any(1))[0]),1)
  back=np.clip(1-(ys-top)/(ht*.55),0,1) if n!='belly' else np.full(al.shape,.4)
  k=tan*(.62+.38*back)*(.6 if n=='s0' else 1)
  c=c*(1-k[...,None]*np.array([.2,.36,.47]))
  return n,Image.fromarray(np.dstack([np.clip(c,0,255),np.clip(al,0,1)*255]).round().astype(np.uint8)),cnt
HOLE,LIGHT=2600,165
FACE={'walk1':[(440,195,535,245),(190,300,245,390)],'walk2':[(440,190,535,245),(195,320,240,395)],'walk3':[(440,195,535,245)],'walk4':[(440,190,535,245)],'belly':[(490,450,560,510)],'sit34':[(455,360,500,412)],'run3':[(240,440,310,500)],'back':[(320,410,362,470)]}
if __name__=='__main__':
  P={}
  for f in sorted(glob.glob('dev/art/mix/mix_*.webp')):
    n,im,cnt=one(f);P[n]=im;im.save(f'spr/mix_{n}.webp',quality=88,method=6);print(n,cnt,end='; ')
  rows,names=json.loads(re.search(r'"mix":(\[\d+,\[[^\]]*\]\])',open('index.html',encoding='utf8').read()).group(1))
  A=Image.new('RGBA',(2800,367*rows))
  for i,n in enumerate(names):A.paste(P[n].resize((400,367),3),(i%7*400,i//7*367))
  A.save('spr/A_mix.webp',quality=86,method=6)
