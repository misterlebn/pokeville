import re,json,base64,io,numpy as np,cv2
from PIL import Image,ImageDraw
s=open('index.html',encoding='utf8').read();M=json.loads(re.search(r'const META=(\{.*\});?\n',s)[1])['objets'];A=Image.open(io.BytesIO(base64.b64decode(re.search(r'const IMG=\{objets:"([^"]+)',s)[1]))).convert('RGBA')
F=[]
for o in M:
    i=A.crop((o['x'],o['y'],o['x']+o['w'],o['y']+o['h']));i=i.crop(i.getbbox());a=cv2.resize(np.array(i),(64,64),interpolation=cv2.INTER_AREA).astype(np.float32);al=a[...,3]/255;g=a[...,:3].mean(-1)*al
    e=np.hypot(cv2.Sobel(g,5,1,0),cv2.Sobel(g,5,0,1));F.append((o,i,al,e))
for k in range(len(F)):
    for j in range(k):
        (o,i1,m1,e1),(p,i2,m2,e2)=F[k],F[j]
        if o['c']!=p['c']:continue
        if abs(i1.width-i2.width)>.1*max(i1.width,i2.width)+4 or abs(i1.height-i2.height)>.1*max(i1.height,i2.height)+4:continue
        iou=np.minimum(m1,m2).sum()/np.maximum(m1,m2).sum();c=np.corrcoef(e1.ravel(),e2.ravel())[0,1]
        if iou>.9 and c>.72 and o['c']=='bat':print(o['id'],'=',p['id'],round(float(iou),2),round(float(c),2))
L=[f for f in F if f[0]['c']=='bat' and f[1].width<=300 and f[1].height<=300];L.sort(key=lambda f:(f[1].height//24,f[1].width))
W=1900;o_=Image.new('RGB',(W,3000),(130,205,125));d=ImageDraw.Draw(o_);x=y=t=0
for o,i,_,_ in L:
    i=i.resize((i.width//2,i.height//2),0);w=max(i.width,len(o['id'])*6)+6
    if x+w>W:x=0;y+=t+14;t=0
    o_.paste(i,(x,y+11),i);d.text((x,y),o['id'],fill='black');x+=w;t=max(t,i.height)
o_.crop((0,0,W,y+t+14)).save('/tmp/fam.png');print(len(L),y+t)
