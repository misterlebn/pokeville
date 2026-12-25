# Bâtiments pris directement dans les cartes de Sinnoh données par Nolan (25/12/2026) : on retire le sol et l'ombre, rien n'est redessiné. Doublés (cartes à 16 px).
import numpy as np,cv2,sys
from PIL import Image
U='/mnt/user-data/uploads/%s-image.png'
F=dict(H='84eebcae',J='3ef8b624',E='30848533',V='3920ba15',O='2d9c7d06',L='dad59854',C='48e87097',R='0f34666f',S='06ea7d58',N='4ed2ef43',P='d726369b')
# id : nom, carte, cadre
B=[('arene','Arène Pokémon','V',(131,416,250,505)),('centreS','Centre Pokémon de Sinnoh','V',(679,433,757,505)),('boutiqueS','Boutique de Sinnoh','J',(808,321,873,382)),
('dome','Dôme des concours','H',(377,45,551,183)),('eglise','Cathédrale','H',(105,297,216,411)),('verte','Maison au toit vert vif','H',(293,184,363,255)),('ville','Maison de ville fleurie','H',(538,154,615,262)),('fanclub','Fan Club Pokémon','H',(583,317,650,419)),
('gts','Station mondiale','J',(520,14,664,200)),('tele','Tour de la télé','J',(268,239,418,527)),('condo','Résidence de luxe','J',(182,39,331,196)),('cylindre','Tour ronde','J',(441,534,518,713)),('ecoleS','École des dresseurs','J',(553,404,697,504)),('brun','Immeuble brun','E',(768,55,832,172)),('bleu','Immeuble bleu','J',(170,549,246,653)),
('galaxieE','Base Galaxie','E',(219,0,341,138)),('ardoise','Maison au toit d’ardoise','E',(329,189,408,275)),('velo','Boutique de vélos','E',(318,296,401,385)),
('galaxie','Quartier Galaxie','V',(596,36,838,204)),('grandmag','Grand magasin aux parasols','V',(421,271,504,408)),('jeux','Casino au néon','V',(502,579,583,653)),('entrepotV','Entrepôt vert','V',(420,175,503,250)),('hangar','Hangar vert','V',(228,91,296,244)),('plate','Maison au toit plat','V',(355,581,426,653)),('parabole','Antenne parabolique','V',(565,184,632,273)),
('musee','Musée de la mine','O',(722,63,930,259)),('penche','Maison au toit penché','O',(257,214,321,297)),('bloc','Immeuble de Charbourg','O',(208,61,288,169)),
('chateauL','Château de la Ligue','L',(166,15,345,222)),('dore','Maison au chaume doré','C',(85,301,153,381)),('doregrand','Grande maison au chaume doré','C',(197,16,314,99)),('violet','Maison au toit violet','R',(124,598,196,673)),
('rondins','Chalet en rondins','S',(336,14,415,99)),('pension','Pension Pokémon','S',(133,8,222,85)),
('coupole','Maison à coupole bleue','N',(272,284,338,363)),('restaurant','Restaurant de la plage','N',(336,75,418,160)),('hotelN','Hôtel de la plage','N',(336,457,416,543)),
('biblio','Bibliothèque','P',(56,51,136,154)),('canal','Maison au toit bleu vif','P',(86,347,156,428))]
# silhouettes protégées : (échelle, origine x, origine y, points)
K=dict(
arene=(4,127,412,"90,22 410,22 485,64 485,235 472,245 472,280 462,330 462,358 340,358 340,370 310,370 310,350 198,350 198,370 180,370 170,358 47,358 47,328 27,320 27,240 20,232 20,64"),
centreS=(4,675,429,"125,47 170,22 195,22 222,50 300,52 318,80 318,185 308,205 308,280 228,288 228,300 214,300 214,285 133,285 133,300 110,300 110,288 42,283 24,260 24,190 24,80 42,52"),
eglise=(4,101,293,"88,18 382,18 382,95 395,190 412,250 412,320 450,360 450,452 412,455 60,455 56,454 24,452 24,365 55,320 55,210 70,180 86,95"),
ardoise=(4,325,185,"157,20 190,20 320,112 320,260 298,284 296,345 48,345 48,285 24,262 24,122 50,102"),
jeux=(4,498,575,"22,26 336,26 336,176 326,180 326,306 250,306 250,298 110,298 110,306 30,306 30,180 22,175"),
hangar=(4,224,87,"26,62 60,42 120,24 180,24 245,42 276,62 276,285 270,300 276,310 276,530 270,618 42,618 42,530 26,530 26,310 34,300 26,285"),
violet=(4,120,594,"24,38 80,36 80,24 126,24 126,36 194,36 194,24 238,24 238,36 296,38 296,195 290,200 290,302 34,302 34,200 24,195"),
ecoleS=(4,549,400,"18,146 66,142 66,114 124,114 124,140 192,140 192,114 246,114 246,142 268,142 268,84 366,54 366,24 490,24 490,54 582,86 582,265 565,274 565,406 288,406 288,350 210,350 210,416 138,416 138,350 28,350 28,275 18,262"),
musee=(4,718,59,"24,20 840,20 840,298 824,300 824,790 604,790 604,300 600,300 600,418 578,450 400,450 390,460 384,476 345,476 250,476 206,450 12,450 12,400 24,395"),
penche=(4,253,210,"20,22 266,96 266,226 254,232 250,330 30,330 30,240 18,235 18,150 20,150"),
bloc=(4,204,57,"128,18 328,18 328,452 24,452 24,75"),
dore=(4,81,297,"138,20 165,20 276,95 276,222 260,235 260,322 44,322 44,235 24,222 24,92"),
doregrand=(4,193,12,"172,26 318,26 470,97 474,222 450,235 450,318 44,318 44,235 24,222 24,95"),
canal=(4,82,343,"135,30 168,30 235,50 280,85 280,215 262,222 262,310 42,310 42,222 24,215 24,82 70,48"),
biblio=(4,52,47,"16,22 334,22 334,210 326,215 326,412 26,412 26,215 16,210"),
parabole=(4,561,180,"110,25 190,25 240,60 256,100 253,150 225,190 228,210 230,270 215,308 196,325 196,363 104,363 104,325 85,308 64,275 64,230 77,210 77,195 40,150 36,100 60,57"),
galaxie=(3,592,32,"70,38 158,38 158,90 230,52 330,20 425,20 520,52 598,92 598,38 686,38 686,110 723,245 716,280 690,260 690,460 662,480 655,503 560,503 558,510 487,510 485,500 412,500 412,510 344,510 342,500 270,500 270,510 200,510 198,503 105,503 100,480 72,460 72,260 38,285 28,280 52,190 82,120"),
galaxieE=(3,215,-4,"140,18 258,18 333,54 373,120 376,150 343,228 314,262 314,385 238,390 238,422 152,422 152,390 78,385 78,250 52,225 20,150 22,110 64,54"),
condo=(3,178,35,"56,32 128,32 128,22 336,22 336,32 412,32 412,204 448,206 448,470 20,470 18,206 56,204"),
cylindre=(3,437,530,"60,52 100,22 130,16 160,22 203,52 216,75 216,110 233,200 238,400 238,440 223,518 170,546 90,546 42,518 20,430 20,200 47,110 47,75"),
gts=(3,516,10,"14,20 440,20 440,480 430,543 370,543 370,560 327,560 327,543 135,543 135,560 87,560 87,543 24,543 16,480"),
tele=(3,264,235,"258,20 274,20 274,150 305,172 305,287 393,292 403,372 420,377 420,470 446,482 446,680 440,820 456,832 456,860 325,860 325,873 205,873 205,860 92,860 74,830 87,800 87,738 80,735 48,735 48,712 18,710 18,560 30,555 30,522 84,520 84,480 110,470 110,372 127,367 127,312 140,292 222,290 222,172 258,150"),
fanclub=(1,0,0,"591,380 644,380 644,414 591,414"),velo=(1,0,0,"320,299 398,299 398,383 320,383"),entrepotV=(1,0,0,"424,178 500,178 500,247 424,247"),
grandmag=(1,0,0,"424,284 428,276 440,272 452,278 470,278 482,272 496,278 501,284 501,404 424,404"),plate=(1,0,0,"358,584 422,584 422,649 358,649"),bleu=(1,0,0,"172,552 243,552 243,650 172,650"))
K.update(brun=(1,0,0,"769,55 830,55 830,166 769,166"),pension=(1,0,0,"139,14 215,14 215,52 213,78 140,78 139,52"),
boutiqueS=(4,804,317,"28,66 66,28 222,28 264,70 264,130 234,160 262,165 262,232 236,243 30,243 26,165 52,160 26,130"),
chateauL=(1,0,0,"193,42 198,62 204,100 204,114 302,114 302,100 308,62 313,42 318,60 324,82 325,114 325,200 181,200 181,114 181,82 187,60"))
DIL=dict(chateauL=90,arene=1,centreS=2,boutiqueS=2,pension=2,dore=1,doregrand=1,galaxie=16,galaxieE=2,fanclub=70,eglise=1,condo=2,tele=1,brun=0,bloc=1,musee=0,cylindre=1,gts=1,ecoleS=1,violet=1,velo=1,entrepotV=1,plate=1,bleu=1,jeux=1,hangar=1,biblio=1,grandmag=2)
VERT={'gts','dore','doregrand','coupole','galaxie','velo','rondins','pension','chateauL','biblio','tele','galaxieE'}
_i={}
def img(k):
    if k not in _i:_i[k]=np.array(Image.open(U%F[k]).convert('RGB'))
    return _i[k]
def cut(k,b,pad=5,noir=False,id=None):
    I=img(k);H,W=I.shape[:2];x0,y0,x1,y1=max(0,b[0]-pad),max(0,b[1]-pad),min(W,b[2]+pad),min(H,b[3]+pad);a=I[y0:y1,x0:x1].astype(int);h,w=a.shape[:2]
    key=a[...,0]<<16|a[...,1]<<8|a[...,2]
    if noir:gr=a.sum(-1)>105
    else:
        ring=np.ones((h,w),bool);ring[3:-3,3:-3]=False
        u,c=np.unique(key[ring],return_counts=True);G=u[c>=2];gr=np.isin(key,G)
        g=np.stack([G>>16,G>>8&255,G&255],-1).astype(float)+1
        for v in np.unique(key):
            if v in G:continue
            p=np.array([v>>16,v>>8&255,v&255])+1.;r=p/g;m=r.mean(1);s=r.max(1)-r.min(1)
            if ((m>.5)&(m<.86)&(s<.07)).any():gr|=key==v
    core=None
    if id in K:
        q,ox,oy,t=K[id];p=np.array([[round((float(u)/q+(ox if q>1 else 0)-x0)*16),round((float(v)/q+(oy if q>1 else 0)-y0)*16)] for u,v in(e.split(',') for e in t.split())],np.int32)
        z=np.zeros((h,w),np.uint8);cv2.fillPoly(z,[p],1,shift=4);core=z>0;gr=gr&~core;far=cv2.dilate(z,np.ones((2*DIL.get(id,3)+1,)*2,np.uint8))==0;gr|=far
    if id in VERT:gr|=((a[...,1]-a[...,0]>25)&(a[...,1]-a[...,2]>15)&(np.ones((h,w),bool) if core is None else ~core))
    # inondation depuis le bord
    m=np.zeros((h+2,w+2),np.uint8);m[1:-1,1:-1]=(~gr).astype(np.uint8);f=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(f,m.copy()if 0 else np.pad(m,1),(0,0),1);bg=f[1:-1,1:-1]==1
    ob=(~bg).astype(np.uint8);n,L,S,_=cv2.connectedComponentsWithStats(ob,connectivity=4);q=1+S[1:,4].argmax();ob=L==q
    yy=np.arange(h)[:,None]+y0
    if id=='galaxie':ob&=~((a[...,2]>150)&(a[...,0]<95)&(a[...,2]-a[...,0]>110)&(yy<112))
    if id=='galaxieE':ob&=~((a[...,0]>110)&(a[...,0]-a[...,1]>18)&(a[...,2]>85)&(yy<85))
    o=np.dstack([a.astype(np.uint8),(ob*255).astype(np.uint8)]);i=Image.fromarray(o);return i.crop(i.getbbox())
# catégorie, famille, service en aventure ([prix, étoile (ancien palier 0 à 5), genre, valeur, rayon]) ; None = habitation
R=dict(centreS=('s',[1000,1,'soin',20,14]),boutiqueS=('s',[650,0,'com',36,11]),dome=('s',[6500,4,'loi',15,20]),eglise=('s',[3400,3,'loi',9,16]),verte=('m',),ville=('t',),fanclub=('s',[1400,1,'loi',9,12]),
gts=('s',[5200,3,'labo']),tele=('t',[8200,4,'loi',14,24]),condo=('t',),cylindre=('t',),ecoleS=('s',[2600,1,'edu',12,16]),brun=('t',),bleu=('t',),galaxieE=('s',[3600,2,'labo']),ardoise=('m',),velo=('s',[900,1,'com',50,11]),
galaxie=('t',[9000,4,'rare',3]),grandmag=('t',[3600,2,'com',140,15]),jeux=('s',[2600,2,'loi',11,16]),entrepotV=('s',[1200,1,'com',55,11]),hangar=('s',[1700,2,'com',80,12]),plate=('m',),parabole=('dec',),
musee=('s',[5000,3,'loi',14,17]),penche=('m',),bloc=('t',),chateauL=('t',[9000,4,'rare',3]),dore=('m',),doregrand=('m',),violet=('m',),rondins=('m',),pension=('s',[1300,1,'hot',1]),coupole=('m',),restaurant=('s',[1500,1,'com',70,11]),hotelN=('s',[2400,2,'hot',2]),biblio=('s',[2200,2,'edu',10,14]),canal=('m',))
if __name__=='__main__':
    from PIL import ImageDraw
    P=Image.new('RGBA',(2000,2400),(225,120,225,255));d=ImageDraw.Draw(P);x=y=t=0
    for id,n,k,b in B:
        i=cut(k,b,noir=k=='V',id=id);i=i.resize((i.width*2,i.height*2),0)
        if x+i.width>1990:x=0;y+=t+18;t=0
        P.alpha_composite(i,(x,y+12));d.text((x,y),id,fill='black');x+=i.width+14;t=max(t,i.height)
    P.crop((0,0,2000,y+t+15)).convert('RGB').save('/tmp/sin.png')
