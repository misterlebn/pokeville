# Falaises préfabriquées avec entrée de grotte : tuiles de « mountains_full_set_.png » répétées comme dans une carte (16 px, doublées)
import json
from PIL import Image
M=Image.open('t/mountains_full_set_.png').convert('RGBA');J=json.load(open('/home/claude/pv/seg.json'))
def bloc(x,y,w,h):
    """falaise de w x h tuiles (h = dessus + 2 de paroi) à partir du bloc 3x4"""
    o=Image.new('RGBA',(w*16,h*16));t=lambda a,b:M.crop((x+a*16,y+b*16,x+a*16+16,y+b*16+16))
    for j in range(h):
        b=0 if j==0 else 2 if j==h-2 else 3 if j==h-1 else 1
        for i in range(w):o.paste(t(0 if i==0 else 2 if i==w-1 else 1,b),(i*16,j*16))
    return o
def rocher(k):return M.crop(J[k][1])
def falaise(pos,grotte,rochers,herbe=False):
    o=Image.new('RGBA',(9*16,8*16+8))
    o.alpha_composite(bloc(*pos,9,5),(0,48));o.alpha_composite(bloc(*pos,5,4),(24,0))
    g=M.crop(J[grotte][1]);o.alpha_composite(g,((144-g.width)//2,8*16-g.height+1))
    for (k,x) in rochers:
        r=rocher(k);o.alpha_composite(r,(x if x>=0 else 144+x-r.width,8*16+7-r.height))
    return o.crop(o.getbbox())
FAL=[('brune','Falaise brune avec grotte',(176,64),'H92',[('H100',2)]),('automne','Falaise d’automne avec grotte',(496,64),'H93',[('H100',2)]),('rousse','Falaise rousse avec grotte',(176,368),'H114',[('H116',2)]),
('sable','Falaise de sable avec grotte',(336,368),'H114',[('H116',2)]),('neige','Falaise enneigée avec grotte',(160,608),'H130',[('H126',2)]),
('claire','Falaise claire avec grotte',(560,608),'H134',[('H140',2)]),('sombre','Falaise sombre avec grotte',(496,848),'H161',[('H155',2)]),('bleue','Falaise bleutée avec grotte',(80,1056),'H183',[('H180',2)]),('glace','Falaise de glace avec grotte',(432,1056),'H188',[('H174',2)])]
if __name__=='__main__':
    P=Image.new('RGBA',(1560,640),(143,217,143,255))
    for i,(a,b,p,g,r) in enumerate(FAL):f=falaise(p,g,r);f=f.resize((f.width*2,f.height*2),0);P.alpha_composite(f,(10+i%5*310,20+i//5*310))
    P.convert('RGB').save('/tmp/fal.png')
