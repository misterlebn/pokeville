# repère les objets isolés d'une planche et les numérote
import sys,json,numpy as np,cv2
from PIL import Image,ImageDraw
def seg(n,gap=0,mn=60):
    i=Image.open('t/'+n).convert('RGBA');a=np.array(i);m=(a[...,3]>40).astype(np.uint8)
    if gap:m2=cv2.dilate(m,np.ones((gap*2+1,)*2,np.uint8))
    else:m2=m
    k,L,S,_=cv2.connectedComponentsWithStats(m2,connectivity=8);R=[]
    for q in range(1,k):
        ys,xs=np.where((L==q)&(m>0))
        if len(xs)<mn:continue
        R.append([int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1])
    return i,sorted(R,key=lambda r:(r[1]//32,r[0]))
if __name__=='__main__':
    import glob,os
    for f in sorted(glob.glob('t/*')):
        n=os.path.basename(f)
        try:i=Image.open(f)
        except Exception as e:print(n,e);continue
        a=np.array(i.convert('RGBA'))[...,3];_,R=seg(n) if i.size[0]*i.size[1]<3e7 else (0,[])
        print(f"{n:55}{i.size} {i.mode} opaque {a.mean()/255:.2f} objets {len(R)} max {max([(r[2]-r[0])*(r[3]-r[1]) for r in R] or [0])}")
