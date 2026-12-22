import numpy as np
from PIL import Image
from scipy import ndimage
def alpha_of(im):
    a=np.array(im.convert('RGB')).astype(int)
    mn=a.min(2);mx=a.max(2)
    white=(mn>232)&((mx-mn)<22)
    lab,n=ndimage.label(white)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    # also large enclosed white areas (>2% of image) treat as bg
    sizes=ndimage.sum(white,lab,range(1,n+1))
    for i,sz in enumerate(sizes,1):
        if sz>a.shape[0]*a.shape[1]*0.004 and i not in border:
            pass
    fg=~bg
    # soft edge
    d=ndimage.distance_transform_edt(fg)
    al=np.clip(d/1.5,0,1)
    # fade near-white edge pixels
    edge=(d<3)&fg
    whiteness=np.clip((mn-200)/55,0,1)
    al=np.where(edge,al*(1-0.6*whiteness),al)
    return (al*255).astype(np.uint8)
def pieces(path,n,minarea=4000,crop=None):
    im=Image.open(path).convert('RGB')
    if crop: im=im.crop(crop)
    A=alpha_of(im)
    m=A>40
    md=ndimage.binary_dilation(m,iterations=3)
    lab,k=ndimage.label(md)
    objs=ndimage.find_objects(lab)
    comps=[(i+1,o) for i,o in enumerate(objs)]
    area=lambda o:(o[0].stop-o[0].start)*(o[1].stop-o[1].start)
    big=sorted([c for c in comps if area(c[1])>=minarea],key=lambda c:-area(c[1]))[:n]
    big=sorted(big,key=lambda c:c[1][1].start)
    small=[c for c in comps if c not in big]
    groups=[[c] for c in big]
    for c in small:
        cx=(c[1][1].start+c[1][1].stop)/2;cy=(c[1][0].start+c[1][0].stop)/2
        best=min(range(len(big)),key=lambda j:abs(cx-(big[j][1][1].start+big[j][1][1].stop)/2)+0.3*abs(cy-(big[j][1][0].start+big[j][1][0].stop)/2))
        groups[best].append(c)
    rgb=np.array(im)
    out=[]
    for g in groups:
        ids=[c[0] for c in g]
        mask=np.isin(lab,ids)
        y0=min(c[1][0].start for c in g);y1=max(c[1][0].stop for c in g);x0=min(c[1][1].start for c in g);x1=max(c[1][1].stop for c in g)
        al=np.where(mask,A,0)[y0:y1,x0:x1]
        rgba=np.dstack([rgb[y0:y1,x0:x1],al])
        img=Image.fromarray(rgba.astype(np.uint8),'RGBA')
        bb=img.getchannel('A').getbbox();img=img.crop(bb)
        out.append(img)
    return out
def cell(img,W,H,align='bottom',pad=6,scale=None):
    c=Image.new('RGBA',(W,H))
    s=scale or min((W-2*pad)/img.width,(H-2*pad)/img.height)
    s=min(s,(W-2*pad)/img.width,(H-2*pad)/img.height)
    im=img.resize((max(1,round(img.width*s)),max(1,round(img.height*s))),Image.LANCZOS)
    x=(W-im.width)//2;y=H-pad-im.height if align=='bottom' else (H-im.height)//2
    c.alpha_composite(im,(x,y));return c
