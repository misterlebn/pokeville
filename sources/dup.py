# doublons presque identiques dans l'atlas (même forme, mêmes couleurs, ou image retournée)
import re,json,base64,io,numpy as np,cv2
from PIL import Image
s=open('index.html',encoding='utf8').read();M=json.loads(re.search(r'const META=(\{.*\});?\n',s)[1])['objets'];A=Image.open(io.BytesIO(base64.b64decode(re.search(r'const IMG=\{objets:"([^"]+)',s)[1]))).convert('RGBA')
F=[]
for o in M:
    i=A.crop((o['x'],o['y'],o['x']+o['w'],o['y']+o['h']));i=i.crop(i.getbbox());a=cv2.resize(np.array(i),(48,48),interpolation=cv2.INTER_AREA).astype(float);al=a[...,3]/255;F.append((o,i.size,al,a[...,:3]*al[...,None]))
for k in range(len(F)):
    for j in range(k):
        (o,s1,m1,c1),(p,s2,m2,c2)=F[k],F[j]
        if o['c']!=p['c'] and 'amg' not in(o['c'],p['c']) :continue
        if abs(s1[0]-s2[0])>.12*max(s1[0],s2[0])+2 or abs(s1[1]-s2[1])>.12*max(s1[1],s2[1])+2:continue
        for f in(0,1):
            M2,C2=(m2[:,::-1],c2[:,::-1]) if f else (m2,c2)
            iou=np.minimum(m1,M2).sum()/np.maximum(m1,M2).sum();d=np.abs(c1-C2).sum()/3/max(1,np.maximum(m1,M2).sum())
            if iou>.86 and d<20:print(f"{o['id']:18}{o['fr'][:30]:31}= {p['id']:18}{p['fr'][:30]:31} iou {iou:.2f} diff {d:.0f}{' retourné' if f else ''}");break
