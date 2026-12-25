# recompose les villes de pokeemerald / pokefirered (tuiles + palettes + métatuiles)
import json,struct,re,numpy as np
from PIL import Image
R='/home/claude/pret/'
def snake(n):
    n=re.sub(r'([a-z])([A-Z])',r'\1_\2',n);return re.sub(r'([a-z])(\d)',r'\1_\2',n).lower()
def pal(p):
    L=open(p).read().split('\n')[3:19];return [tuple(map(int,l.split())) for l in L]
_c={}
def tset(g,kind,n):
    k=(g,kind,n)
    if k in _c:return _c[k]
    d=f'{R}{g}/data/tilesets/{kind}/{snake(n)}/'
    im=Image.open(d+'tiles.png');a=np.array(im)
    if im.mode!='P':raise Exception(im.mode)
    a=a&15;h,w=a.shape;T=a.reshape(h//8,8,w//8,8).swapaxes(1,2).reshape(-1,8,8)
    m=np.frombuffer(open(d+'metatiles.bin','rb').read(),'<u2').reshape(-1,8)
    P=[pal(f'{d}palettes/{i:02d}.pal') for i in range(16)]
    _c[k]=(T,m,P);return _c[k]
class Ville:
    def __init__(s,g,name):
        l=[x for x in json.load(open(R+g+'/data/layouts/layouts.json'))['layouts'] if x and x.get('name')==name+'_Layout'][0]
        s.g=g;s.w,s.h=l['width'],l['height'];s.map=np.frombuffer(open(R+g+'/'+l['blockdata_filepath'],'rb').read(),'<u2').reshape(s.h,s.w)&0x3ff
        s.N,s.PN=(640,7) if g=='pokefirered' else (512,6)
        s.a=tset(g,'primary',l['primary_tileset'].split('_')[-1]);s.b=tset(g,'secondary',l['secondary_tileset'].split('_',1)[1])
        s.pal=np.array(s.a[2][:s.PN]+s.b[2][s.PN:16],np.uint8)
    def meta(s,i):
        return s.a[1][i] if i<s.N else s.b[1][i-s.N]
    def tile(s,e):
        t=e&1023;T=s.a[0] if t<s.N else s.b[0];q=t if t<s.N else t-s.N
        if q>=len(T):return None
        r=T[q]
        if e&1024:r=r[:,::-1]
        if e&2048:r=r[::-1]
        return r,(e>>12)
    def bloc(s,i,skip=()):
        o=np.zeros((16,16,4),np.uint8)
        for k,e in enumerate(s.meta(i)):
            e=int(e)
            if (e&0xf3ff) in skip:continue
            t=s.tile(e)
            if t is None:continue
            r,p=t;m=r>0;y,x=(k%4)//2*8,k%2*8
            if p>15:continue
            c=s.pal[p][r];v=o[y:y+8,x:x+8];v[m,:3]=c[m];v[m,3]=255
        return o
    def rendu(s,x0=0,y0=0,w=None,h=None,skip=()):
        w=w or s.w;h=h or s.h;o=np.zeros((h*16,w*16,4),np.uint8);c={}
        for y in range(h):
            for x in range(w):
                i=int(s.map[y0+y,x0+x])
                if i not in c:c[i]=s.bloc(i,skip)
                o[y*16:y*16+16,x*16:x*16+16]=c[i]
        return Image.fromarray(o)
