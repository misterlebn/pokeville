import sys;sys.path.insert(0,'/home/claude/pv/gba')
from carte import *;import cv2
from choix import *
try:from regles import REG
except ImportError:REG={}
_v={}
def rendu(g,n):
    if (g,n) not in _v:_v[g,n]=np.array(Ville(g,n).rendu().convert('RGB'))
    return _v[g,n]
_s={}
def sols(g,n):
    if (g,n) in _s:return _s[g,n]
    v=Ville(g,n);u,c=np.unique(v.map,return_counts=True);G=set()
    for i,k in zip(u,c):
        if k<(8 if i<v.N else 14):continue
        q=v.bloc(int(i)).reshape(-1,4)[:,:3].astype(int);w,d=np.unique(q[:,0]<<16|q[:,1]<<8|q[:,2],return_counts=True);G|=set(w[d>=3].tolist())
    _s[g,n]=G;return G
def coupe(id,g,n,b):
    r=REG.get(id,{});I=rendu(g,n);H,W=I.shape[:2];b=r.get('b',b);x0,y0,x1,y1=[round(v*16) for v in b];p=r.get('pad',2)
    x0-=p;y0-=p;x1+=p;y1+=p;a=np.full((y1-y0,x1-x0,3),0,int);X0,Y0=max(0,x0),max(0,y0);X1,Y1=min(W,x1),min(H,y1);a[Y0-y0:Y1-y0,X0-x0:X1-x0]=I[Y0:Y1,X0:X1];hors=np.ones(a.shape[:2],bool);hors[Y0-y0:Y1-y0,X0-x0:X1-x0]=False
    h,w=a.shape[:2];key=a[...,0]<<16|a[...,1]<<8|a[...,2];ring=np.ones((h,w),bool);k=p+r.get('ring',1);ring[k:-k,k:-k]=False
    if r.get('coins'):ring[:]=False;t=r['coins'];ring[:t,:t]=ring[:t,-t:]=ring[-t:,:t]=ring[-t:,-t:]=True
    u,c=np.unique(key[ring&~hors],return_counts=True);G=set(u[c>=2].tolist())
    if not r.get('large'):G&=sols(g,n)
    if 'sol' in r:
        G=set()
        for (p0,q0,p1,q1) in r['sol']:
            z=I[q0*16:q1*16,p0*16:p1*16].reshape(-1,3).astype(int);G|=set(np.unique(z[:,0]<<16|z[:,1]<<8|z[:,2]).tolist())
    for v in r.get('garde',[]):G.discard(v)
    for v in r.get('plus',[]):G.add(v)
    G={v for v in G if sum((v>>16,v>>8&255,v&255))>r.get('noir',190)}
    gr=np.isin(key,list(G))|hors
    if 'poly' in r:
        z=np.zeros((h,w),np.uint8);q=np.array([[int(float(s)) for s in e.split(',')] for e in r['poly'].split()],np.int32)+p;cv2.fillPoly(z,[q],1);gr=(gr&(z==0))|(z==0)
    bg=np.zeros((h+2,w+2),np.uint8);m=np.pad((~gr).astype(np.uint8),1);f=np.zeros((h+4,w+4),np.uint8);cv2.floodFill(m,f,(0,0),2);ob=(m[1:-1,1:-1]!=2)
    n_,L,S,_=cv2.connectedComponentsWithStats(ob.astype(np.uint8),connectivity=4)
    if n_>1:
        big=S[1:,4].max();ob=np.isin(L,[1+i for i in range(n_-1) if S[1+i,4]>=big*r.get('min',.12)])
    if 'forme' in r:
        z=np.zeros((h,w),np.uint8);cv2.fillPoly(z,[np.array([[min(w-1,round(x)),min(h-1,round(y))] for x,y in r['forme']],np.int32)],1);ob=z>0
    if r.get('sym'):ob&=ob[:,::-1]
    for(q0,q1,q2,q3)in r.get('trou',[]):ob[q1:q3,q0:q2]=False
    if r.get('rempli'):
        for ax in(0,1):
            f_=np.maximum.accumulate(ob,ax);b_=np.flip(np.maximum.accumulate(np.flip(ob,ax),ax),ax);ob=f_&b_
    i=Image.fromarray(np.dstack([a.astype(np.uint8),(ob*255).astype(np.uint8)]));return i.crop(i.getbbox())
def planche(L,out,z=1,W=1500):
    from PIL import ImageDraw
    P=Image.new('RGB',(W,3000),(225,120,225));d=ImageDraw.Draw(P);x=y=t=0
    for id,fr,g,n,b in L:
        i=coupe(id,g,n,b);i=i.resize((i.width*z,i.height*z),0)
        if x+i.width>W-4:x=0;y+=t+16;t=0
        P.paste(i,(x,y+11),i);d.text((x,y),id,fill='black');x+=max(i.width,len(id)*6)+10;t=max(t,i.height)
    P.crop((0,0,W,y+t+14)).save(out);print(P.width,y+t+14)
if __name__=='__main__':planche([b for b in B if len(sys.argv)<2 or b[0] in sys.argv[1:]],'/tmp/gba.png',1 if len(sys.argv)<2 else 2)
