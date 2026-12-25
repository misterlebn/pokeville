from coupe import *;from PIL import ImageDraw
D={b[0]:b for b in B};L='arche accueil portail concours fruits etalo miniphare beige beigep ecoleR balise parmanie cabane source museeA museeO'.split()
P=Image.new('RGB',(1500,1500),(40,40,40));d=ImageDraw.Draw(P);x=y=t=0
for id in L:
    _,_,g,n,b=D[id];I=Image.fromarray(rendu(g,n));m=1;x0,y0,x1,y1=[int(v//1) for v in b];x1+=1;y1+=1
    c=I.crop((x0*16-8,y0*16-8,x1*16+8,y1*16+8)).resize(((x1-x0)*32+32,(y1-y0)*32+32),0)
    if x+c.width>1500:x=0;y+=t+14;t=0
    P.paste(c,(x,y+12));d.text((x,y),f'{id} {x0},{y0}',fill='white')
    for k in range(x1-x0+1):d.line((x+16+k*32,y+12,x+16+k*32,y+18),fill=(255,0,0))
    for k in range(y1-y0+1):d.line((x,y+28+k*32,x+6,y+28+k*32),fill=(255,0,0))
    x+=c.width+6;t=max(t,c.height)
P.crop((0,0,1500,y+t+14)).save('/tmp/zoom.png')
