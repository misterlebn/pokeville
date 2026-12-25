import json,numpy as np,cv2
from PIL import Image
from spec3 import S3
J=json.load(open('/home/claude/pv/seg.json'));_c={};J['Z0']=['temple desert.png',[14,410,292,609]]
ONE={'Outdoor.png','Outdoor2.png','start biome.png','zone fée.png','Boat.PNG','route-field.png','grottes.png','cave.png','zone sombre.png'}
def piece(k):
    """un objet seul : seulement ses pixels, sans les voisins"""
    n,(x0,y0,x1,y1)=J[k]
    if n not in _c:
        i=Image.open('t/'+n).convert('RGBA');a=np.array(i);_,L=cv2.connectedComponents((a[...,3]>40).astype(np.uint8),connectivity=8);_c[n]=(a,L)
    a,L=_c[n];c=a[y0:y1,x0:x1].copy();l=L[y0:y1,x0:x1];v=l[l>0];q=np.bincount(v).argmax();
    # composant dont le cadre est exactement celui de l'objet
    for u in np.unique(v):
        ys,xs=np.where(l==u)
        if xs.min()==0 and ys.min()==0 and xs.max()==x1-x0-1 and ys.max()==y1-y0-1:q=u;break
    m=cv2.dilate((l==q).astype(np.uint8),np.ones((3,3),np.uint8));o=(l>0)&(l!=q);c[(m==0)|o]=0
    return Image.fromarray(c),(1 if n in ONE else 2),n
def get(k):
    cut=None
    if '^' in k:k,cut=k.split('^')
    if k[-1] in'LR':
        i,s,n=piece(k[:-1]);w=i.width//2;i=i.crop((0,0,w,i.height) if k[-1]=='L' else (w,0,i.width,i.height));i=i.crop(i.getbbox())
    elif '+' in k:
        a,b=k.split('+');A,s,n=piece(a);B,_,_=piece(b)
        ya,yb=J[a][1][1],J[b][1][1];best=None;P=np.array(A).astype(int);Q=np.array(B).astype(int)
        for dy in range(-60,61):
            e=0;t=0
            for y in range(-60,A.height+60):
                p=P[y,-1] if 0<=y<A.height else None;q=Q[y-dy,0] if 0<=y-dy<B.height else None
                pa=p is not None and p[3]>200;qa=q is not None and q[3]>200
                if pa and qa:e+=min(200,abs(p-q)[:3].sum());t+=1
                elif pa or qa:e+=200
            if best is None or e<best[0]:best=(e,dy)
        dy=best[1];o=min(0,dy);i=Image.new('RGBA',(A.width+B.width,max(A.height,B.height+dy)-o));i.paste(A,(0,-o));i.paste(B,(A.width,dy-o));print('recollé',k,best,i.size)
    else:i,s,n=piece(k)
    if cut:
        c=[int(v) for v in cut.split('x')];i=i.crop((0,0,c[1] if len(c)>1 else i.width,c[0]));i=i.crop(i.getbbox())
    if s==2:i=i.resize((i.width*2,i.height*2),0)
    return i,n
if __name__=='__main__':
    from PIL import ImageDraw,ImageFont
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',18);W=3000
    P=Image.new('RGBA',(W,14000),(125,165,125,255));d=ImageDraw.Draw(P);x=y=h=0;last=None
    for k,n,c,s in S3:
        i,_=get(k);bw=max(i.width,90)+8
        if x+bw>W or last not in(None,c+s):x=0;y+=h+24;h=0
        last=c+s;P.alpha_composite(i,(x,y+20));d.text((x,y),k,fill=(110,0,0),font=F);x+=bw;h=max(h,i.height)
    H=y+h+30;print(len(S3),H)
    for q in range(0,H,3000):P.crop((0,q,W,min(H,q+3000))).convert('RGB').resize((1900,int(1900*(min(H,q+3000)-q)/W))).save(f'/tmp/o{q//3000}.png')
