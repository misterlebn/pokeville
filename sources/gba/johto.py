# planche HGSS de SirMaIo, version transparente de jls-dchrn. Rien n'est redessiné, sauf l'entrée : la planche laisse les portes vides, on y met une ouverture sombre.
import numpy as np,cv2
from PIL import Image
P=Image.open('/home/claude/jls-dchrn/hgss_pokemon_tileset/Buildings/Buildings_hgss_transparent.png').convert('RGBA').resize((128,23040),0);A=np.array(P)
OM=np.array([180,180,188]);JA=np.array([255,245,104])
# id, nom, morceaux (ligne0, ligne1, col0, col1) en cases de 16 px, posés de gauche à droite
J=[('panorama','Restaurant panoramique',[(604,616,0,7)]),('magdou','Magasin orange de Doublonville',[(616,625,0,7)]),('fleuriste','Fleuriste de Doublonville',[(625,632,0,6)]),('casinoD','Casino de Doublonville',[(632,639,0,8)]),
('gareM','Gare du Train Magnet',[(642,652,0,8),(652,661,0,3)]),('radio','Tour Radio de Doublonville',[(651,667,3,8),(662,680,0,5)]),('pokeathlon','Dôme du Pokéathlon',[(731,743,0,8),(741,757,0,8),(757,766,0,1)]),
('abri','Abri de bois',[(758,763,2,8)]),('theatre','Théâtre de danse de Rosalia',[(778,785,0,8)]),('longue','Longue maison de Rosalia',[(785,792,0,7)]),('tourf','Tour Ferraille',[(801,811,0,7)]),('grangeM','Grange de la ferme Meumeu',[(816,823,0,5)]),('silo','Silo de la ferme Meumeu',[(823,831,0,5)]),
('verteJ','Maison verte de Johto',[(847,854,1,6)]),('marcheO','Marché d’Oliville',[(854,862,4,8),(863,871,0,5)]),('voilierO','Voilier d’Oliville',[(872,879,0,6)]),('phareO','Phare d’Oliville',[(881,895,0,7)]),('paquebot','Paquebot',[(896,905,0,8),(905,912,0,8)]),
('glace1','Maison enneigée bleue',[(912,918,0,5)]),('glace2','Maison enneigée claire',[(918,924,0,5)]),('bleueO','Maison d’Oliville',[(924,930,0,4)]),('auvb','Auvent rayé bleu',[(942,947,0,5)]),('auvr','Auvent rayé rose',[(947,951,0,5)]),('hallB','Grande halle de bois',[(951,960,0,8)]),
('rougeA','Maison au toit rouge d’Acajou',[(961,968,0,5)]),('hutteJ','Hutte ronde',[(973,980,0,6)]),('safariJ','Entrée du Parc Safari',[(982,991,4,8),(991,1000,0,5)]),('grandhall','Hall rouge de combat',[(1013,1026,2,8),(1027,1040,0,6)]),
('pignon','Maison à pignon rouge',[(1041,1050,0,7)]),('griseJ','Atelier à cheminée rouge',[(1050,1057,0,8)]),('serreP','Maison à deux cheminées',[(1057,1063,0,6)]),('cyan','Maison turquoise d’Azuria',[(1101,1107,1,6)]),('epicerie','Épicerie au store jaune',[(1112,1119,0,5)]),('tuile','Maison aux tuiles vertes',[(1121,1128,0,6)]),('verriere','Maison à verrière verte',[(1138,1145,0,5)]),
('rougeV','Fan Club de Johto',[(1144,1153,3,8),(1152,1161,0,5)]),('observ','Observatoire',[(1161,1169,0,6)]),('mauvep','Petite maison mauve',[(1168,1175,0,5)]),('grandmagJ','Grande tour des boutiques',[(1174,1190,0,7)]),('residV','Résidence verte arrondie',[(1192,1201,0,6)]),('galerieV','Galerie verte',[(1201,1207,0,6)]),('terrasse','Immeuble en terrasses',[(1207,1216,0,6)]),('fleurieT','Maison turquoise fleurie',[(1216,1222,1,6)]),('cafe','Café brun',[(1222,1228,0,6)]),
('neonB','Salle de jeux bleue',[(1228,1237,5,8),(1236,1245,0,5)]),('neonV','Salle de jeux violette',[(1247,1253,0,8)]),('neonv','Boutique violette au néon',[(1253,1259,0,6)]),('hangarB','Hangar bordeaux',[(1260,1267,0,7)]),('rougeP','Petite maison rouge',[(1267,1274,0,5)]),('rosep','Petite maison rose à pignon',[(1274,1281,0,5)]),('creme','Maison crème à étage',[(1281,1288,1,7)]),('centrale','Centrale électrique',[(1290,1300,0,7)]),('jaunep','Hôtel aux quatre cheminées',[(1300,1309,3,8),(1309,1318,0,5)]),
('lodge','Lodge de rondins',[(1350,1357,0,8)]),('serreG','Grande serre',[(1361,1371,1,8),(1371,1381,0,5)]),
('teal','Académie turquoise',[(29,38,0,7)]),('mauville','Maison turquoise de Mauville',[(402,408,0,6)]),('chaletT','Grand chalet turquoise',[(408,417,0,8)]),('balcon','Maison au balcon',[(416,424,0,8)]),('lucarne','Maison à lucarne rose',[(425,431,0,5)]),('roseM','Maison rose de Mauville',[(432,438,0,5)]),('ardoiseM','Maison grise de Mauville',[(439,445,0,5)]),('violetM','Maison mauve d’Ébènelle',[(445,452,0,6)]),('chetiflor','Tour Chétiflor',[(466,478,0,7)]),
('ruine','Ruine de pierre',[(498,505,0,8)]),('ruineg','Grande ruine de pierre',[(506,515,0,8)]),('jardinp','Bâtiment au toit jardin',[(515,522,0,8)]),('sanct','Petit sanctuaire rouge',[(555,560,0,4)]),('archeJ','Arche de Doublonville',[(571,579,0,7)]),('bureau','Immeuble de bureaux beige',[(584,592,0,6)]),('atelierJ','Atelier au store gris',[(591,598,0,5)])]
def morceau(r0,r1,c0,c1):
    a=A[r0*16:r1*16,c0*16:c1*16].copy();ja=(np.abs(a[...,:3].astype(int)-JA).sum(-1)<6);a[ja]=0;return a
def coller(L):
    a=morceau(*L[0])
    for m in L[1:]:
        b=morceau(*m);best=None
        va=a[:,-1];vb=b[:,0];ha,hb=len(a),len(b);ok=lambda v:(v[:,3]>0)&(np.abs(v[:,:3].astype(int)-OM).sum(1)>6)
        for d in range(-hb+8,ha-8):
            i0,i1=max(0,d),min(ha,d+hb);x=va[i0:i1];y=vb[i0-d:i1-d];p,q=ok(x),ok(y);n=(p&q).sum()
            if n<6:continue
            e=np.abs(x[p&q,:3].astype(int)-y[p&q,:3]).sum()/n+60*(p^q).sum()/n+400/n
            if best is None or e<best[0]:best=(e,d)
        d=best[1];t=min(0,d);h=max(ha,d+hb)-t;o=np.zeros((h,a.shape[1]+b.shape[1],4),np.uint8);o[-t:-t+ha,:a.shape[1]]=a;o[d-t:d-t+hb,a.shape[1]:]=b;a=o
    return a
def coupe(id,L,sec=False):
    a=coller(L);om=(a[...,3]>0)&(np.abs(a[...,:3].astype(int)-OM).sum(-1)<6);ob=(a[...,3]>0)&~om
    n,l,S,_=cv2.connectedComponentsWithStats(ob.astype(np.uint8),connectivity=8);q=1+S[1:,4].argmax();M=l==q
    ys=np.where(M.any(1))[0];xs=np.where(M.any(0))[0];y1=ys[-1];o=a.copy();o[~M]=0;o[M,3]=255;h,w=M.shape
    # entrée : ombre fermée en haut, à gauche et à droite par le bâtiment
    porte=np.zeros_like(M)
    for y in range(h):
        for x in np.where(~M[y])[0]:
            g=M[y,max(0,x-26):x];r=M[y,x+1:x+27];t=M[max(0,y-34):y,x]
            if g.any() and r.any() and t.any():porte[y,x]=True
    n,l,S,_=cv2.connectedComponentsWithStats(porte.astype(np.uint8),connectivity=4);pr=0
    for k in range(1,n):
        z=l==k;X,Y,W_,H_,s=S[k]
        if 9<=W_<=26 and H_>=9 and s>=.55*W_*H_ and (z&om).sum()>.35*s:
            yy=np.where(z)[0].max();o[z]=(34,30,46,255);b=z.copy();b[:yy-2]=False;o[b]=(74,66,84,255);pr+=1
        elif s<=160 and Y+H_<y1-2 and (z&om).sum()>0:o[z]=(34,30,46,255)
    i=Image.fromarray(o);i=i.crop(i.getbbox());b=np.array(i);h=len(b)
    if id in('chetiflor','tourf'):b[h-29:h-15,42:62]=(34,30,46,255);b[h-15:h-13,42:62]=(74,66,84,255)
    if id=='safariJ':z=b[h-30:h-15,44:84];z[z[...,3]==0]=(34,30,46,255)
    return Image.fromarray(b)
if __name__=='__main__':
    from PIL import ImageDraw
    W=1700;o=Image.new('RGB',(W,2600),(130,205,125));d=ImageDraw.Draw(o);x=y=t=0
    for id,fr,L in J:
        try:i=coupe(id,L)
        except Exception as e:print(id,repr(e));continue
        if x+i.width>W-4:x=0;y+=t+16;t=0
        o.paste(i,(x,y+11),i);d.text((x,y),id,fill='black');x+=max(i.width,len(id)*6)+10;t=max(t,i.height)
    o.crop((0,0,W,y+t+14)).save('/tmp/jo.png');print(y+t)
