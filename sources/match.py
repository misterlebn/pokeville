# cherche chaque ancien objet dans les planches d'origine (pas celles assemblées par Claude), en taille 1x et 2x
import glob,json,os,cv2,numpy as np
from PIL import Image
SK={'ts_atlas.png','ts_atlas3.png','hub_col.png','hub_cabane.png','hub_ruins.png','hub_colin.png','Outdoor_modif.png','Outdoor2_modif.png'}
M=json.load(open('meta0.json'))['objets'];A=np.array(Image.open('objets0.png').convert('RGBA'))
T={}
for f in glob.glob('t/*'):
    n=os.path.basename(f)
    if n in SK or n.endswith('.gif'):continue
    a=np.array(Image.open(f).convert('RGBA'));a[a[...,3]<128]=(255,0,255,0);T[n]=a[...,:3].copy()
res={}
for o in M:
    im=A[o['y']:o['y']+o['h'],o['x']:o['x']+o['w']];best=(9e9,None)
    for sc in(1,2):
        t=im[::2,::2] if sc==2 else im;m=(t[...,3]>250).astype('uint8')
        if m.sum()<30:continue
        # fragment central opaque de 24x24 au plus pour éviter les ombres et recadrages
        ys,xs=np.where(m);k=min(40//sc,t.shape[0],t.shape[1]);B=None
        S=cv2.integral(m);H,W=m.shape
        for y in range(0,H-k+1):
            for x in range(0,W-k+1):
                c=S[y+k,x+k]-S[y,x+k]-S[y+k,x]+S[y,x];v=(c,-(abs(y-H//2+k//2)+abs(x-W//2+k//2)))
                if B is None or v>B[0]:B=(v,y,x)
        y,x=B[1:];p=t[y:y+k,x:x+k,:3].copy();mm=m[y:y+k,x:x+k];mk=np.dstack([mm]*3)*255
        for n,s in T.items():
            if s.shape[0]<k or s.shape[1]<k:continue
            r=cv2.matchTemplate(s,p,cv2.TM_SQDIFF,mask=mk);v,_,l,_=cv2.minMaxLoc(r);e=(max(v,0)/mm.sum()/3)**.5
            if e<best[0]:best=(e,n,sc,l)
    res[o['id']]=(round(float(best[0]),1),)+tuple(best[1:]);print(o['id'],o['fr'],res[o['id']],flush=True)
json.dump(res,open('match.json','w'))
