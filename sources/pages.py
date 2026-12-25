import json,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
from seg import seg
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
G={'A':(1,['Outdoor.png']),'B':(1,['Outdoor2.png']),'C':(2,['camping.png','temple desert.png']),'D':(2,['moyen age.png','random_old_things_.png','magiscarf_edits_.png','ts_hiver.png','special.png','tileset_xy_styled.png','new_autumn_tiles.png','town_on_bridges_tileset_for mountain.png','forest_dungeon.png','victory_ruins.png','alternate_volcano_tiles.png']),
'E':(2,['light_jungle_trees.png','light_jungle_trees_.png','bw_taragonia_mix_special_trees_.png','arbre biome.png','cherryblossom_edits_.png','_cool_gaia_tiles.png','onset_of_winter_tiles.png','archeologue.png','cimetiere.png','marais.png','_ice_floe_tileset_.png']),
'F':(1,['taragonia_bw_mix.png','tileset_pokemon_2.png']),'H':(1,['colosseum_tileset_celebi_arena_.png','mountains_full_set_.png','decor 2.png','start biome.png','zone fée.png','Boat.PNG','route-field.png','grottes.png','mistique foret rose.png','mistique temple.png','tons_of_tileset_2_10_fear_town_tileset.png','cave.png','zone sombre.png','decor.png'])}
OUT={}
for g,(sc,L) in G.items():
    items=[]
    for n in L:
        i,R=seg(n,0,90 if sc==2 else 200)
        for r in R:
            w,h=r[2]-r[0],r[3]-r[1]
            if w<9 or h<9 or w*h>90000 or w>260 or h>420:continue
            items.append((n,r,i.crop(r)))
    pg=0;W,H=1500,1500;P=None;x=y=mh=0
    def new():
        global P,pg,x,y,mh
        P=Image.new('RGBA',(W,H),(125,165,125,255));x=y=mh=0
    new()
    for k,(n,r,c) in enumerate(items):
        OUT[f'{g}{k}']=[n,r]
        s=1
        cw,ch=c.width*s,c.height*s
        bw=max(cw,34)+6;bh=ch+16
        if x+bw>W:x=0;y+=mh;mh=0
        if y+bh>H:P.convert('RGB').save(f'/tmp/p_{g}{pg}.png');pg+=1;new()
        P.alpha_composite(c,(x+2,y+15));ImageDraw.Draw(P).text((x+2,y),str(k),fill=(120,0,0),font=F);x+=bw;mh=max(mh,bh)
    P.convert('RGB').save(f'/tmp/p_{g}{pg}.png');print(g,len(items),'pages',pg+1)
json.dump(OUT,open('seg.json','w'))
