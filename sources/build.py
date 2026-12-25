import sys
import json,re,base64,io,numpy as np
from PIL import Image
from collections import deque
from spec import B
O=Image.open('t/Outdoor.png').convert('RGBA');P=Image.open('t/Outdoor2.png').convert('RGBA');K={'O':(O,10976),'P':(P,11008)}
def rect(sh,k,c,x0,y0,x1,y1):
    s,n=K[sh];ox=c*290+30;oy=k*n+c*1376;return s.crop((max(0,x0-ox),y0+oy,min(256,x1-ox),y1+oy))
def clean(im):
    """enlève les bouts d'objets voisins : morceaux collés au bord de la découpe, fins ou très petits"""
    a=np.array(im);m=a[...,3]>0;h,w=m.shape;L=np.zeros((h,w),int);n=0;R=[]
    for y in range(h):
        for x in range(w):
            if m[y,x] and not L[y,x]:
                n+=1;L[y,x]=n;q=deque([(y,x)]);ar=0;b=[x,y,x,y]
                while q:
                    j,i=q.popleft();ar+=1;b=[min(b[0],i),min(b[1],j),max(b[2],i),max(b[3],j)]
                    for dj in(-1,0,1):
                        for di in(-1,0,1):
                            J,I=j+dj,i+di
                            if 0<=J<h and 0<=I<w and m[J,I] and not L[J,I]:L[J,I]=n;q.append((J,I))
                R.append((ar,b))
    mx=max(r[0] for r in R)
    for i,(ar,b) in enumerate(R,1):
        edge=b[0]==0 or b[1]==0 or b[2]==w-1 or b[3]==h-1
        if ar<mx*.5 and edge and (min(b[2]-b[0],b[3]-b[1])<=6 or ar<mx*.02):a[L==i]=0
    im=Image.fromarray(a);return im.crop(im.getbbox())
def join(main,rest):
    """recolle la partie droite rangée plus bas dans la planche : on cherche la hauteur où les couleurs se suivent"""
    main=main.crop((0,main.getbbox()[1],256,main.getbbox()[3]));rest=rest.crop(rest.getbbox());m=np.array(main).astype(int);r=np.array(rest).astype(int);best=None
    for dy in range(-20,main.height-rest.height+21):
        s=n=0
        for y in range(rest.height):
            if 0<=y+dy<main.height:s+=abs(m[y+dy,255]-r[y,0]).sum();n+=1
            else:s+=r[y,0,3]
        # colonnes de la planche principale non couvertes
        cov=np.ones(main.height,bool);cov[max(0,dy):min(main.height,dy+rest.height)]=0;s+=m[cov,255,3].sum()*2
        if best is None or s<best[0]:best=(s,dy)
    dy=best[1];c=Image.new('RGBA',(256+rest.width,max(main.height,dy+rest.height)));c.paste(main,(0,0));c.paste(rest,(256,dy),rest);print('recollé',best,c.size);return c
drop={'temple1','mart2','puitsP'};im={};meta=[]
for b in B:
    if b[0] in drop:continue
    im[b[0]]=clean(rect(*b[3:]));meta.append([b[0],b[1],b[2]])
def add(id,fr,m,r):im[id]=clean(join(m,r));meta.append([id,fr,'bat'])
add('auberge','Grande auberge violette',rect('O',1,6,1770,1062,2026,1240),rect('O',1,6,1770,1268,1800,1376+56));meta=[x for i,x in enumerate(meta) if not(x[0]=='auberge' and i<len(meta)-1)]
add('port','Capitainerie du port',rect('O',2,3,900,298,1156,514),rect('O',2,3,900,518,960,703))
add('magasin','Grand magasin',rect('O',1,4,1190,898,1446,1276),rect('O',1,4,1190,1290,1300,1376+282))
add('phare3','Grand phare',rect('P',2,3,900,478,1156,894),rect('P',2,3,1122,306,1156,510))
add('grandchalet','Grand chalet vert',rect('O',1,7,2060,756,2318,986),rect('O',1,7,2060,1000,2094,1178))
im_f=[('fontaine1',(3,5,1480,1156,1609,1312)),('fontaine2',(3,5,1609,1214,1702,1312))]
im['phare3'].paste((0,0,0,0),(0,0,75,60))
_lg=Image.open('t/tileset_ligue.png').convert('RGBA')
for _i,(x,y) in enumerate([(143,16),(176,16),(143,66),(176,66),(143,114),(176,114)]):
    c=clean(_lg.crop((x,y,min(x+33,224),y+(48 if _i<2 else 46))));im['ligue%d'%(_i+1)]=c.resize((c.width*2,c.height*2),0);meta.append(['ligue%d'%(_i+1),'Statue de la Ligue %d'%(_i+1),'dec'])
SVC={'centre','centre2','centre3','boutique','arene','labo2','phare','stade','hotel','motel','sanctuaire','salle1','terminal','halle1','halle2','dojo','salle2','poste1','magasinb','poste2','serre','ecole','casino','boutiqueo','gare','tente','poste3','gymP','halleP','cinema','port','phare2','phare3','echoppe','echoppe2','kiosque','maisonviol3','ferme','grange','auberge','grandeauberge','mirador','dojor','temple2','maisonoeuf','dome'}
TALL={'immeuble1','immeuble2','immeuble3','immeuble4','immeuble5','immeuble6','immeublej','maisonville','maisonville2','grandhotel','tourjaune','touro','tourradio','pagode','magasin','petitimm'}
FH={'terrain':3,'parterre':4,'piscine1':4,'piscine2':2,'massif':2,'conteneur1':2,'conteneur2':2,'yacht1':3,'yacht2':3,'yacht3':3,'epave':3,'voilier':2,'phare2':6,'phare3':6,'tourradio':6,'pagode':4,'sculpture':2,'grue':4,'bulldozer':3,'camion':3,'dracau':3,'fontaineP':3,'stand1':2,'stand2':2,'etalP':2,'fossile':2,'plan':1}
FLAT={'terrain'}
old=Image.open('objets0.png').convert('RGBA');M=json.load(open('meta0.json'));obs=[]
NEW={k:clean(rect('O',*v)) for k,v in im_f}
# anciens objets introuvables dans les planches de Nolan (match.py) : enlevés, ou remplacés par l'image des planches
OUT={'centre3','maison1','maison2','maison3','rocher4','lampe1','lampe4','puits','arche1'}
for k,v in {'banc':('O',1,1,494,1318,574,1376),'tonneau':('O',3,6,1834,1172,1866,1217),'caisse':('P',2,0,252,766,288,800),'jardiniere':('O',3,4,1188,280,1222,318),'rocher2':('O',0,2,735,896,800,958),'arche2':('O',3,7,2188,609,2318,704),'buisson':('P',0,6,1866,930,1930,990),'panneau':('O',3,3,932,432,995,484)}.items():NEW[k]=clean(rect(*v))
REN={'buisson':'Buisson vert','banc':'Banc en bois','panneau':'Panneau bleu','jardiniere':'Pot de fleurs','tonneau':'Fût bleu'}
M['objets']=[dict(o,fr=REN.get(o['id'],o['fr'])) for o in M['objets'] if o['id'] not in OUT]
for o in M['objets']:
    q=dict(o);im[o['id']]=old.crop((o['x'],o['y'],o['x']+o['w'],o['y']+o['h']));
    if o['id'] in NEW:i=im[o['id']]=NEW[o['id']];q.update(w=i.width,h=i.height,fw=max(1,round((i.width-4)/32)),fh=2 if 'fontaine' in o['id'] else 1)
    obs.append(q)
for id,fr,c in meta:
    i=im[id];a=np.array(i)[...,3]>200;xs=np.where(a.any(0))[0];ow=xs[-1]-xs[0]+1
    fw=max(1,round((ow-4)/32));fh=FH.get(id) or (max(1,min(4,round(i.height/32)-2)) if c=='bat' else 1)
    obs.append(dict(id=id,fr=fr,en=fr,c=c,w=i.width,h=i.height,fw=fw,fh=fh,b=0 if id in FLAT else 1))
for o in obs:
    if o['c']=='bat':o['s']='t' if o['id'] in TALL else 's' if o['id'] in SVC else 'm'
# aménagements (spec2.py) : autres planches, images doublées
from spec2 import AM
for id,fr,f,z,n,fw,fh in AM:
    i=Image.open('t/'+f).convert('RGBA').crop(z)
    if id=='parc':i.paste((0,0,0,0),(16,27,32,44))   # case vide de la planche (croix rouge)
    if n==1:i=clean(i)
    i=i.resize((i.width*2,i.height*2),0);im[id]=i;o=dict(id=id,fr=fr,en=fr,c='amg',w=i.width//n,h=i.height,fw=fw,fh=fh,b=0 if id=='pont' else 1)
    if n>1:o['an']=n
    obs.append(o)
# tous les autres objets des planches (spec3.py)
from obj3 import get
from spec3 import S3
import unicodedata
def slug(n):return re.sub('[^a-z]','',unicodedata.normalize('NFD',n.split(' ')[0].lower()).encode('ascii','ignore').decode())
PRE=[('nat','^(Arbre|Arbrisseau|Chêne|Cyprès|Vieil arbre|Grand arbre|Petit arbre|Bouleau)','arbre'),('nat','[Pp]almier','palmier'),('nat','[Ss]apin','sapin'),('nat','Saule','saule'),('nat','Cerisier','cerisier'),('nat','^(Fleurs|Tournesol)','fleurs'),('nat','[Rr]oche','rocher'),('nat','[Cc]actus','cactus'),('dec','^(Tombe|Petite tombe)','tombe'),('dec','(Totem|totem|[Ss]tatue|Aigle)','statue'),('dec','(Lampe|Lampadaire|[Ll]anterne|lampadaire)','lampe'),('dec','(Fontaine|fontaine)','fontaine'),('dec','(Étal)','stand'),('dec','(Bateau|Yacht|yacht|voilier|Vieux navire)','bateau'),('dec','([Tt]ente)','tente_c'),('dec','[Ff]ossile','fossile'),('bat','Centre Pokémon','centre'),('bat','Boutique','boutique'),('dec','^(Colonne)','colonne')]
PLAT={'B231','B234','B276','F148'};GH={'H0':11,'H47':11,'Z0':7,'C178':6,'C180':5,'E590':8,'B453':6,'A149+A148':6,'B371+B372':5,'A152+A153':5,'A261+A262':4,'B416+B417':5,'H473':4,'B339':5,'C141':6,'F111':5,'F112':5,'B368':3,'B280':4,'B276':4,'F148':4,'C162':3,'C202L':3,'E381':3,'B231':2,'B234':2}
def meme(i,l):
    a=np.array(i).astype(int)
    for o in l:
        if abs(o['w']-i.width)<=2 and abs(o['h']-i.height)<=2:
            c=np.array(im[o['id']]).astype(int);h,w=min(a.shape[0],c.shape[0]),min(a.shape[1],c.shape[1])
            if min(np.abs(a[dy:h-2+dy,dx:w-2+dx]*(a[dy:h-2+dy,dx:w-2+dx,3:]>200)-c[1:h-1,1:w-1]*(c[1:h-1,1:w-1,3:]>200)).mean() for dy in(0,1,2) for dx in(0,1,2))<6:return o['fr']
    return None
nb=0;vieux=list(obs)
for k,fr,c,fam in S3:
    i,n=get(k);i=clean(i) if '+' in k else i;d=meme(i,vieux)
    if d:print('déjà là :',k,fr,'=',d);continue
    k0=k.split('^')[0];p=next((x[2] for x in PRE if x[0]==c and re.search(x[1],fr)),slug(fr));id=p+'_'+re.sub('[^A-Z0-9]','',k0)
    a=np.array(i)[...,3]>200;xs=np.where(a.any(0))[0];fw=max(1,round((xs[-1]-xs[0]-3)/32));H32=i.height/32
    fh=GH.get(k0) or (max(1,min(4,round(H32)-2)) if c=='bat' else max(1,round(H32*.6)) if fam in'cve' else 1 if c=='nat' and fam not in'r' else max(1,min(3,round(H32*.4))))
    im[id]=i;o=dict(id=id,fr=fr,en=fr,c=c,s=fam,w=i.width,h=i.height,fw=fw,fh=fh,b=0 if k0 in PLAT else 1);obs.append(o);nb+=1
print('nouveaux objets',nb)
# cartes de Sinnoh de Nolan : l'arène remplace l'ancienne, les autres bâtiments s'ajoutent
import sinnoh
for id,fr,k,z in sinnoh.B:
    i=sinnoh.cut(k,z,noir=k=='V',id=id);i=i.resize((i.width*2,i.height*2),0);a=np.array(i)[...,3]>0;fw=max(1,round((np.where(a[-24:].any(0))[0].ptp() if 0 else i.width-6)/32))
    if id=='arene':
        o=next(o for o in obs if o['id']=='arene');v=dict(o);v.update(id='pavillonocre',fr='Pavillon ocre',en='Pavillon ocre',s='m');im['pavillonocre']=im['arene'];obs.append(v)
        im['arene']=i;o.update(w=i.width,h=i.height,fw=fw,fh=3);continue
    f=sinnoh.R[id];dec=f[0]=='dec';im['s_'+id]=i;obs.append(dict(id='s_'+id,fr=fr,en=fr,c='dec' if dec else 'bat',s='j' if dec else f[0],w=i.width,h=i.height,fw=fw,fh=2 if dec else 5 if id=='musee' else max(2,min(4,round(i.height/32)-2)),b=1))
# villes de Hoenn et de Kanto recomposées (dépôts pret)
sys.path.insert(0,'gba')
import coupe as GBA;from roles import R as GR_,ID as GI_
for id,fr,g_,n_,b_ in GBA.B:
    i=GBA.coupe(id,g_,n_,b_);i=i.resize((i.width*2,i.height*2),0);k=GI_.get(id,'g_'+id)
    if id=='voiliers':r_=('dec','e',2)
    else:r_=GR_[id]
    assert k not in im,k
    im[k]=i;obs.append(dict(id=k,fr=fr,en=fr,c=r_[0],s=r_[1],w=i.width,h=i.height,fw=max(1,round((i.width-6)/32)),fh=r_[2],b=0 if id in('arche','portail') else 1))
# Johto (HeartGold / SoulSilver)
import johto as JO;from rolesj import RJ,IJ
for id,fr,L_ in JO.J:
    if id not in RJ:continue
    r_=RJ[id];i=JO.coupe(id,L_);i=i.resize((i.width*2,i.height*2),0);k=IJ.get(id,'j_'+id);assert k not in im,k
    im[k]=i;obs.append(dict(id=k,fr=fr,en=fr,c=r_[0],s=r_[1],w=i.width,h=i.height,fw=max(1,round((i.width-6)/32)),fh=r_[2],b=0 if id in('archeJ',) else 1))
# falaises avec grotte
from falaise import FAL,falaise
for a_,fr,pos,g_,r_ in FAL:
    i=falaise(pos,g_,r_);i=i.resize((i.width*2,i.height*2),0);id='falaise_'+a_;im[id]=i;obs.append(dict(id=id,fr=fr,en=fr,c='nat',s='r',w=i.width,h=i.height,fw=9,fh=7,b=1))
from spec3 import OLD
obs=[o for o in obs if o['id'] not in OLD]
for o in obs:
    if o['id']=='stade':o['fh']=8
# ponts en plus
for id,fr,k,fw,fh in(('pontv','Pont vertical','A200',4,9),('ponta','Grand pont en arc','A358',8,4)):
    i,_=get(k);im[id]=i;obs.append(dict(id=id,fr=fr,en=fr,c='amg',w=i.width,h=i.height,fw=fw,fh=fh,b=0))
# familles des anciens décors et de la nature
for o in obs:
    if 's' in o:continue
    d=o['id']
    if o['c']=='nat':o['s']='d' if re.match('cactus|fossile|arbremort',d) else 'n' if re.match('givre|sapin4',d) else 'r' if re.match('rocher|cristal|cristaux|stalag',d) else 'f' if re.match('fleurs|buisson|citrouille|souche|grandsouche|buches|tronc',d) else 'a'
    elif o['c']=='dec':o['s']='t' if re.match('statue|colonne|stelix|dracau|sculpture|totem|ligue',d) else 'e' if re.match('fontaine|voilier|yacht|epave|piscine|puits',d) else 'v' if re.match('camion|bulldozer|grue|conteneur',d) else 'j'
# rangement dans l'atlas
W=2048;X=Y=H=0;at=sorted(obs,key=lambda o:-o['h'])
for o in at:
    ww=o['w']*o.get('an',1)
    if X+ww>W:X=0;Y+=H+2;H=0
    o['x'],o['y']=X,Y;X+=ww+2;H=max(H,o['h'])
A=Image.new('RGBA',(W,Y+H))
for o in obs:A.paste(im[o['id']],(o['x'],o['y']))
# ---- sols : 3x3 avec bords + 2x2 pour les angles rentrants
def b(s,x,y,inn=None):
    c=Image.new('RGBA',(160,128));c.paste(s.crop((x,y,x+96,y+96)),(0,0))
    if inn:c.paste(inn[0].crop((inn[1],inn[2],inn[1]+64,inn[2]+64)),(96,0))
    else:
        t=s.crop((x+32,y+32,x+64,y+64))
        for i in(0,32):
            for j in(0,32):c.paste(t,(96+i,j))
    return c
def ob(y):return b(O,96,y,(O,192,y))
def full(s,x,y):return Image.new('RGBA',(160,128)) if s is None else (lambda c:(c.paste(s.crop((x,y,x+128,y+128)),(0,0)),c)[1])(Image.new('RGBA',(160,128)))
# k : plein (texture 4x4), g (bord sur herbe), w (eau), o (bord propre)
FL=full(P,0,22016+736);_h={c[1] for c in P.crop((0,22016+704,128,22016+736)).getcolors(999)}
_u=full(O,0,640);_u.alpha_composite(Image.fromarray(np.where(np.array([[tuple(p) in _h for p in l] for l in np.array(FL).tolist()])[...,None],0,np.array(FL)).astype('uint8')));FL=_u
PLG=b(O,160,2400)
for _t,(x,y) in {(0,0):(224,2496),(32,0):(160,2496),(0,32):(224,2368),(32,32):(160,2368)}.items():PLG.paste(O.crop((x,y,x+32,y+32)),(96+_t[0],_t[1]))
COL=b(P,0,4416)
for _t,x in {(0,32):64,(32,32):0}.items():
    q=P.crop((x,4384,x+32,4416));COL.paste(q,(96+_t[0],_t[1]))
SO=[('herbe','Herbe','plein',full(O,0,640)),('herbe2','Herbe claire','g',ob(35072)),('herbe3','Herbe foncée','g',b(P,0,3296)),('prairie','Terrain sec','g',b(P,0,672)),
('eau','Eau profonde','w',b(O,160,2208,(O,192,35456))),('lagon','Étang','w',ob(35552)),('sable','Sable','g',ob(34592)),('terre','Terre','g',ob(34880)),('paves','Pavés gris','o',ob(38208)),('dalles','Dalles','o',ob(38304)),('carrelage','Allée claire','g',ob(34688)),('neige','Neige','g',b(P,0,256)),('glace','Glace','g',b(P,96,576)),
('champ','Champ labouré','g',ob(34976)),('sentier','Sentier de pierres','g',ob(34784)),('lagon2','Lagon turquoise','w',ob(35840)),('mousse','Dalles moussues','o',ob(35264)),('rue','Rue','o',ob(37824)),('route','Route bordée de brique','o',ob(37728)),('losange','Dalles en losange','o',ob(37536)),('losange2','Losanges dorés','o',ob(37632)),('dallesb','Dalles bleues','o',ob(37920)),('trottoir','Goudron','o',ob(38016)),('briques','Briques','o',ob(38112)),('pierre','Vieilles pierres','o',ob(38400)),('terrac','Terre cuite','o',ob(38592)),('place','Place à bord violet','o',ob(38688)),('vagues','Pavé à vagues','o',ob(38880)),('marbre','Marbre','o',ob(37344)),('lave','Lave','o',b(P,96,1632,(P,192,2048))),('fleuri','Pré fleuri','plein',FL),('plage','Plage','p',PLG),('ponton','Ponton','o',b(O,0,19040)),('colline','Montagne','o',COL)]
G=Image.new('RGBA',(160*8,128*5));G.paste(P.crop((96,1440,192,1536)),(160*7,128*4))
for i,s in enumerate(SO):G.paste(s[3],(i%8*160,i//8*128))
sols=[dict(id=s[0],fr=s[1],en=s[1],k=s[2]) for s in SO]
def b64(i):
    f=io.BytesIO();i.save(f,'PNG',optimize=True);return base64.b64encode(f.getvalue()).decode()
A.save('/tmp/atlas.png');G.save('/tmp/sols.png');bo,bs=b64(A),b64(G);print(A.size,len(bo),len(bs),len(obs),sum(o['c']=='bat' for o in obs))
s=open('base.html',encoding='utf8').read()
def rep(a,b_,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b_)
j=json.dumps({'objets':[{k:o[k] for k in('id','fr','en','c','s','x','y','w','h','fw','fh','b','an') if k in o} for o in obs],'sols':sols},ensure_ascii=False,separators=(',',':'),default=int)
s=re.sub(r'const META=\{.*\};?\n',lambda m:'const META='+j+';\n',s,count=1)
s=re.sub(r'(const IMG=\{objets:")[A-Za-z0-9+/=]+(",sols:")[A-Za-z0-9+/=]+',lambda m:m[1]+bo+m[2]+bs,s,count=1)
rep("VERSION='V00.02'","VERSION='V00.16'")
# --- sols avec vraies bordures
a=s.index("const PATHS=new Set(");e=s.index("function groundAll(){")
s=s[:a]+r'''/* Chaque sol a ses vraies bordures (planche 3x3 + angles rentrants 2x2) ; on dessine chaque case par quarts de 16 px. */
const SK=SOLS.map(s=>s.k),WAT=new Set(SOLS.map((s,i)=>s.k==='w'?i:-1).filter(i=>i>=0)),GRS=new Set(['herbe','fleuri','herbe2','herbe3','prairie'].map(k=>SI[k]));
const SX=s=>s%8*160,SY=s=>(s>>3)*128;
function sameSol(s,v){if(v===s)return true;const k=SK[s];if(k==='w')return WAT.has(v)||v===SI.plage||v===SI.ponton;if(k==='p')return !WAT.has(v);if(s===SI.neige)return WAT.has(v)||SK[v]==='o';if(k==='o')return false;return !GRS.has(v)}
function groundCell(x,y){const s=GR[y*MW+x],X=x*TS,Y=y*TS,H=SI.herbe;
 if(SK[s]==='plein'){gg.drawImage(ISOL,SX(s)+X%128,SY(s)+Y%128,TS,TS,X,Y,TS,TS);return}
 const nb=(dx,dy)=>{const a=x+dx,b=y+dy;return a<0||b<0||a>=MW||b>=MH?s:GR[b*MW+a]};
 // dessous : l'herbe, ou le sol voisin quand le bord n'est pas sur l'herbe
 let un=H;if(SK[s]!=='g'&&SK[s]!=='p'||s===SI.neige)for(const[a,b]of[[0,-1],[-1,0],[1,0],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){const v=nb(a,b);if(v!==s&&SK[v]!=='plein'&&!(WAT.has(s)&&WAT.has(v))){un=v;break}}
 if(un===H)gg.drawImage(ISOL,SX(H)+X%128,SY(H)+Y%128,TS,TS,X,Y,TS,TS);else gg.drawImage(ISOL,SX(un)+32,SY(un)+32,TS,TS,X,Y,TS,TS);
 for(const cy of[0,1])for(const cx of[0,1]){const dx=cx?1:-1,dy=cy?1:-1,h=sameSol(s,nb(dx,0)),v=sameSol(s,nb(0,dy)),d=sameSol(s,nb(dx,dy));let tx=32,ty=32;
  if(h&&v&&!d){tx=96+cx*32;ty=cy*32}else{if(!h)tx=cx*64;if(!v)ty=cy*64}
  gg.drawImage(ISOL,SX(s)+tx+cx*16,SY(s)+ty+cy*16,16,16,X+cx*16,Y+cy*16,16,16)
  // bord d'herbe par-dessus le sable de la plage
  if(SK[s]==='p'){const gx=GRS.has(nb(dx,0)),gy=GRS.has(nb(0,dy));if(gx||gy)gg.drawImage(ISOL,1120+(gx?cx*64:32)+cx*16,512+(gy?cy*64:32)+cy*16,16,16,X+cx*16,Y+cy*16,16,16)}}}
function groundEdges(){}
'''+s[e:]
rep("const w=GR[i]===SI.eau||GR[i]===SI.lagon;","if(GR[i]===SI.lave)return n!=null&&DEX[n]&&(DEX[n][1]==='feu'||DEX[n][2]==='vol');const w=WAT.has(GR[i]);")
rep("(GR[y*MW+x]===SI.eau||GR[y*MW+x]===SI.lagon)","WAT.has(GR[y*MW+x])")
rep("x.drawImage(ISOL,SI[id]*128,0,64,64,4,0,64,62)","const q=SI[id],p=SK[q]==='plein';x.drawImage(ISOL,SX(q),SY(q),p?64:96,p?64:96,4,0,64,62)")
rep("tx.drawImage(ISOL,i*128,0,128,128,0,0,1,1)","tx.drawImage(ISOL,SX(i)+32,SY(i)+32,32,32,0,0,1,1)")
# --- catalogue : familles de bâtiments et recherche
rep("let cat='bat'","let sub='',cat='bat'")
rep(" return OBL.filter(o=>o.c===cat).map(o=>({k:'obj',id:o.id,n:o.fr}))}"," const q=norm(search.trim());return OBL.filter(o=>o.c===cat&&(!sub||o.s===sub)&&(!q||norm(o.fr).includes(q))).map(o=>({k:'obj',id:o.id,n:o.fr}))}\nconst norm=t=>t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/œ/g,'oe');\nconst SUBS={bat:[['','Tous'],['s','🏥 Services'],['m','🏠 Maisons'],['t','🏢 Grands bâtiments']],nat:[['','Tout'],['a','🌳 Arbres'],['f','🌷 Fleurs et plantes'],['r','🪨 Rochers et grottes'],['n','❄️ Neige'],['d','🌵 Désert']],dec:[['','Tout'],['j','🎠 Place et jeux'],['c','⛺ Camping'],['v','🚚 Véhicules'],['e','⛵ Eau et bateaux'],['t','🗿 Statues'],['a','🦴 Fouilles'],['g','🪦 Cimetière']]};")
rep(" if(cat==='poke')h+=`<input"," if(SUBS[cat])h+='<span class=\"sep\"></span>'+SUBS[cat].map(([k,n])=>`<button class=\"b ${sub===k?'on':''}\" data-sub=\"${k}\">${n}</button>`).join('');\n if(cat!=='sol'&&cat!=='hab')h+=`<input")
rep("'<p class=\"mu\" style=\"padding:8px\">Aucun Pokémon trouvé.</p>'","'<p class=\"mu\" style=\"padding:8px\">Rien trouvé.</p>'")
rep("closest('[data-cat],","closest('[data-sub],[data-cat],");rep(" if(t.dataset.cat){"," if(t.dataset.sub!==undefined){sub=t.dataset.sub;$('items').scrollLeft=0}\n else if(t.dataset.cat){sub='';")
# --- aménagements
rep("['dec','🪑 Décor'],","['amg','🛡️ Aménagements'],['dec','🪑 Décor'],")
rep("function rebuildOcc(){OCC.fill(0);for(const o of OBJS){const m=OB[o.id];if(!m.b)continue;","const ALIAS={palmier:'palmierP',arbre1:'arbreP',arbre4:'arbre3',petitcyan:'petitora'};let BRM=new Set();const PONT=new Set(['pont','pontv','ponta']);\nfunction rebuildOcc(){OCC.fill(0);BRM=new Set();for(const o of OBJS){const m=OB[o.id];if(PONT.has(o.id)){const f=foot(o);for(let y=f.y0;y<=f.y1;y++)for(let x=f.x0;x<=f.x1;x++)BRM.add(y*MW+x)}if(!m.b)continue;")
rep("const i=y*MW+x;if(OCC[i])return false;if(GR[i]===SI.lave)","const i=y*MW+x;if(OCC[i])return false;if(BRM.has(i))return true;if(GR[i]===SI.lave)")
rep("for(const o of OBJS)L.push({t:'o',o,z:(o.y+1)*TS-.1+o.x*.001});","for(const o of OBJS)L.push({t:'o',o,z:PONT.has(o.id)?-1:(o.y+1)*TS-.1+o.x*.001});")
rep("g.drawImage(IO,m.x,m.y,m.w,m.h,Math.round(X),Math.round(Y),m.w,m.h);g.globalAlpha=1}","g.drawImage(IO,m.x+(m.an?((clock*7+o.x)|0)%m.an*m.w:0),m.y,m.w,m.h,Math.round(X),Math.round(Y),m.w,m.h);g.globalAlpha=1}")
# --- lumières et habitats
rep("const l=LIGHT[o.id];if(!l)continue;const m=OB[o.id],","const m=OB[o.id],l=LIGHT[o.id]||(m.c==='bat'?[0,-30,Math.min(150,m.w*.6)]:null);if(!l)continue;const ")
rep("const LIGHT={","const LIGHT={feu:[0,-24,130],poele:[0,-24,80],lampebois:[8,-30,75],bocal:[0,-14,50],lanternes:[0,-40,110],sapinf:[0,-60,100],reverb1:[0,-60,100],reverb2:[0,-60,100],lampeP:[0,-60,70],lampeG:[0,-78,80],torche:[0,-80,80],spot:[0,-90,90],distrib:[0,-40,50],lampionP:[0,-70,90],")
rep(" cact=n('cactus'),has=id=>n(id);"," cact=n('cactus'),has=id=>n(id),wat=[...WAT].reduce((t,i)=>t+(cnt[i]||0),0);") if s.count(" cact=n('cactus'),has=id=>n(id);")==1 else rep("cact=n('cactus'),has=id=>n(id);","cact=n('cactus'),has=id=>n(id),wat=[...WAT].reduce((t,i)=>t+(cnt[i]||0),0);")
rep("eau:(g('eau')+g('lagon'))*.12+founts*1.5+has('phare')*2","eau:wat*.12+founts*1.5+n('phare')*2+n('yacht')*1.5+n('piscine')*1.5+has('voilier')+has('port')*3+has('epave')*2")
rep("combat:has('arene')*4+has('stade')*4","combat:has('arene')*4+has('stade')*4+n('dojo')*4+has('terrain')*3+has('salle2')*2")
rep("roche:rocks*1.4","roche:rocks*1.4+n('cristal')*.8+has('fossile')*2+has('temple2')*3")
rep("foudre:lamps*.9","foudre:has('tourradio')*5+has('gare')*2+n('reverb')*1+has('spot')*.6+lamps*.9")
rep("psy:has('labo')*2.5","psy:n('pagode')*4+has('sanctuaire')*3+has('tente')*2+has('labo')*2.5")
rep("glace:g('neige')*.07","glace:n('cristaux')*1+has('fontaineP')*1.5+g('neige')*.07")
rep("+n('citrouille')*1.2,","+n('citrouille')*1.2+n('arbremort')*1.6+has('sanctuaire')*1,")
rep("dragon:(has('arene')?1.5:0)","dragon:has('dracau')*3+(has('arene')?1.5:0)")
rep("spectre:(C.night?3:0)","spectre:n('tombe')*1+n('mausolee')*4+(C.night?3:0)")
rep("feu:g('sable')*.03","feu:g('lave')*.25+n('torche')*1+g('sable')*.03")
rep("fee:flow*.8","fee:g('fleuri')*.03+n('arbrer')*1+n('arbrev')*1+n('parterre')*1+n('massif')*1+flow*.8")
a=s.index("function village(c,gr){");e=s.index("function enc(a){")
s=s[:a]+r'''function village(c,gr){const T=(x0,y0,x1,y1,k)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>=0&&y>=0&&x<MW&&y<MH)gr[y*MW+x]=SI[k]};const O=(id,x,y)=>c.o.push([id,x,y]);
 T(12,24,51,25,'carrelage');T(31,9,32,40,'carrelage');T(27,21,36,28,'dalles');
 for(let y=29;y<38;y++)for(let x=39;x<51;x++)if(((x-45)/5.6)**2+((y-33.5)/3.6)**2<1)gr[y*MW+x]=SI.lagon;
 T(12,11,19,15,'champ');T(48,14,53,18,'fleuri');T(22,33,28,36,'fleuri');
 O('centre',20,22);O('boutique',38,22);O('labo2',13,22);O('maisonr2',44,22);O('maisonv2',22,14);O('villa2',36,15);O('ferme',12,9);O('maisont',24,31);O('maisonrose',18,31);O('maisonard',12,31);O('chaume2',35,34);O('phare2',52,30);
 O('fontaine1',30,25);O('banc',27,28);O('banc',35,28);O('lampeP',27,21);O('lampeP',36,21);O('lampeP',30,29);O('lampeP',33,29);O('plan',28,22);O('stand1',40,28);O('parterre',47,29);
 [[7,8],[6,14],[8,19],[27,7],[36,8],[45,9],[56,10],[58,17],[6,27],[7,36],[13,38],[20,41],[27,42],[38,43],[47,41],[56,37],[58,33],[3,43],[60,43],[59,5]].forEach(([x,y],k)=>O(['pin1','arbreP','pin2','arbre1','sapinP'][k%5],x,y));
 for(let x=12;x<20;x++)O('barriere1',x,17);O('fleurs1',26,37);O('fleurs3',22,37);O('fleurs2',24,37);O('buissonP',29,36);O('totem',30,9);O('totem',33,9);
 c.g=enc(gr);
 c.p=[[25,29,28],[133,25,28],[16,44,28],[7,44,33],[1,24,35],[4,37,28]].map(([n,x,y])=>[n,x,y]);c.h=[['trainer_m',31,30],['trainer_f',34,27]]}
/* modèle « Grande ville » : rues, immeubles, gare, tour radio et port */
function ville(c,gr){const T=(x0,y0,x1,y1,k)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>=0&&y>=0&&x<MW&&y<MH)gr[y*MW+x]=SI[k]};const O=(id,x,y)=>c.o.push([id,x,y]);
 T(0,0,63,40,'trottoir');T(0,41,63,47,'eau');T(0,14,63,16,'rue');T(0,28,63,30,'rue');T(20,0,22,40,'rue');T(43,0,45,40,'rue');T(24,18,41,26,'losange2');T(1,32,18,39,'fleuri');T(47,32,62,39,'dallesb');
 O('centre',0,12);O('boutique',8,12);O('immeuble6',13,12);O('gare',24,12);O('terminal',31,12);O('tourjaune',38,12);O('grandhotel',46,12);O('magasin',52,12);
 O('tourradio',1,26);O('touro',9,26);O('immeuble5',15,26);O('fontaine1',31,23);O('immeublej',47,26);O('casino',52,26);O('maisonville',59,26);
 O('pagode',24,39);O('dojor',36,38);O('port',48,38);O('kiosque',59,38);O('maisonvi',2,36);O('petitcyan',14,36);
 O('yacht1',12,46);O('yacht3',24,46);O('voilier',40,46);O('yacht2',52,46);
 for(const x of[25,40])for(const y of[19,26])O('lampe2',x,y);O('parterre',26,24);O('parterre',36,24);O('pin2',8,36);O('arbreP',10,39);O('arbrer',7,39);O('arbrev',13,39);O('arbrej',16,39);O('massif',1,39);
 c.g=enc(gr);c.p=[[25,30,26],[52,34,26],[4,9,33],[7,30,43]];c.h=[['trainer_m',32,17],['trainer_f',44,20]]}
'''+s[e:]
rep(" if(kind==='village'){village(c,gr)}"," if(kind==='village')village(c,gr);if(kind==='ville')ville(c,gr);")
rep('<button class="b" data-d="new:vide">','<button class="b" data-d="new:ville">🏙️ Grande ville</button><button class="b" data-d="new:vide">')
rep("Graphismes : tilesets fan-made façon Pokémon (Pokémon Essentials) et sprites des Pokémon.","Graphismes : planches Outdoor de Pokémon Essentials, planches de fans (dont TerribleJared, Magiscarf et Taragonia) et sprites des Pokémon. Images © Nintendo, Creatures, Game Freak.")
rep('.it span{','.it span{flex:0 0 auto;')
rep('.it canvas{','.it canvas{min-height:0;')
rep('height:104px','height:116px')
# ================= Mode Aventure
rep("const TS=32,MW=64,MH=48,KEY='pokeville1';","const TS=32,KEY='pokeville1';let MW=64,MH=48;")
rep("function dec(s){const a=new Array(MW*MH)","function dec(s,n=MW*MH){const a=new Array(n)")
rep("let OCC=new Int16Array(MW*MH);","let OCC=new Int16Array(MW*MH);\nfunction dims(w,h){w=w||64;h=h||48;if(w!==MW||h!==MH||gcv.width!==w*TS){MW=w;MH=h;OCC=new Int16Array(MW*MH);gcv.width=MW*TS;gcv.height=MH*TS;mini.height=Math.round(160*MH/MW)}}")
rep("C=S.slots[S.cur];GR=dec(C.g);OBJS=C.o.filter(o=>OB[o[0]]).map(o=>({id:o[0],x:o[1],y:o[2]}));","C=S.slots[S.cur];dims(C.W,C.H);CIT=[];BOATS=[];GR=dec(C.g);for(const o of C.o)if(ALIAS[o[0]])o[0]=ALIAS[o[0]];OBJS=C.o.filter(o=>OB[o[0]]).map(o=>o[3]?{id:o[0],x:o[1],y:o[2],l:o[3]}:{id:o[0],x:o[1],y:o[2]});AST={};if(A()&&cat==='hab'){cat='bat';selDefault()}")
rep("C.o=OBJS.map(o=>[o.id,o.x,o.y]);","C.o=OBJS.map(o=>o.l?[o.id,o.x,o.y,o.l]:[o.id,o.x,o.y]);")
rep("habCalc();camFit();ui()}","if(A()){adv10();adv100();adv11();rebuildOcc();advCalc()}habCalc();camFit();ui();hud()}")
rep("return JSON.stringify({g:C.g,o:C.o,p:C.p,h:C.h})}","return JSON.stringify({g:C.g,o:C.o,p:C.p,h:C.h,sp:A()?C.ad.sp:0})}")
rep("function restore(js){const o=JSON.parse(js);","function restore(js){const o=JSON.parse(js);if(A()){C.ad.m+=C.ad.sp-o.sp;C.ad.sp=o.sp}const vis0=VIS;")
rep("const cam0={...cam};openCity(S.cur);Object.assign(cam,cam0);save()}","const cam0={...cam},u=undoS,d=redoS;openCity(S.cur);Object.assign(cam,cam0);undoS=u;redoS=d;VIS=vis0;ui();save()}")
rep("function undo(){if(!undoS.length)return;","function undo(){if(!undoS.length)return;if(A()&&C.ad.m+C.ad.sp-JSON.parse(undoS[undoS.length-1]).sp<0){toast('💰 Pas assez d’argent pour annuler.');return}")
rep("function redo(){if(!redoS.length)return;","function redo(){if(!redoS.length)return;if(A()&&C.ad.m+C.ad.sp-JSON.parse(redoS[redoS.length-1]).sp<0){toast('💰 Pas assez d’argent.');return}")
rep("function canPlace(id,x,y){const m=OB[id];","function canPlace(id,x,y,mv){const m=OB[id];if(A())return !advWhy(id,x,y,mv);")
rep("ok:canPlace(dragObj.o.id,a.x,a.y)}","ok:canPlace(dragObj.o.id,a.x,a.y,1)}")
rep("if(canPlace(d.o.id,a.x,a.y)){","if(canPlace(d.o.id,a.x,a.y,1)){");rep("OBJS.push(d.o);rebuildOcc();sfx('put')}","OBJS.push(d.o);rebuildOcc();aDirty=1;if(A())advCalc();sfx('put')}")
rep("if(!canPlace(sel.id,a.x,a.y)){sfx('no');return}pushUndo();","if(!canPlace(sel.id,a.x,a.y)){sfx('no');if(A())toast(advWhy(sel.id,a.x,a.y));return}pushUndo();if(A())pay(price(sel.id));")
rep("sfx('put');habCalc();save();return}\n if(sel.k==='poke'){","sfx('put');habCalc();if(A()){advCalc();const o=OBJS[OBJS.length-1];if(OB[o.id].c==='bat'&&!o.ok&&!(placeAt.t>Date.now()-9000)){placeAt.t=Date.now();toast('🛣️ Il ne marche pas encore : peins un chemin relié au Centre jusqu’à lui.')}hud()}save();return}\n if(sel.k==='poke'){if(A()&&PK.some(p=>p.n===sel.id)){toast(`${pname(sel.id)} est déjà dans ta ville.`);sfx('no');return}")
rep("if(GR[i]!==s){GR[i]=s;ch++}","if(GR[i]!==s){if(A()){if(advPaint(i,s))ch++}else{GR[i]=s;ch++}}")
rep("if(GR[i]!==t)continue;GR[i]=s;n++;","if(GR[i]!==t)continue;if(A()){if(n>=400||!advPaint(i,s))continue}else GR[i]=s;n++;")
rep("if(d){if(d.t==='o'){OBJS=OBJS.filter(o=>o!==d.o);rebuildOcc()}","if(d&&A()&&d.t==='o'){if(d.o.x>=bound()){if(first)toast('🌲 Ce terrain n’est pas encore à toi.');return}if(!first&&OB[d.o.id].c==='bat')return;if(d.o.id==='centre'&&OBJS.filter(o=>o.id==='centre').length<2){if(first)toast('🏥 Garde au moins un Centre Pokémon.');return}const p=price(d.o.id)*(1+.5*(d.o.l||0))/2;pay(-Math.round(p));if(p>=20)toast(`♻️ +${fmtM(p)}`)}\n if(d){if(d.t==='o'){OBJS=OBJS.filter(o=>o!==d.o);rebuildOcc()}")
rep("GR[c.y*MW+c.x]!==SI.herbe){GR[c.y*MW+c.x]=SI.herbe;","GR[c.y*MW+c.x]!==(A()?baseAt(c.y*MW+c.x):SI.herbe)){const j=c.y*MW+c.x;if(A()){if(c.x>=bound()||GR[j]===SI.ponton&&OCC[j])return;aDirty=1;GR[j]=baseAt(j)}else GR[j]=SI.herbe;")
# outil Infos, catalogue avec prix
rep("const T=[['view','✋ Vue'],","const T=[['view','✋ Vue'],...(A()?[['info','🔎 Infos']]:[]),")
rep("$('tabs').innerHTML=CATS.map(","$('tabs').innerHTML=CATS.filter(c=>!A()||c[0]!=='hab').map(")
rep("filter(n=>S.dex[n]).sort","filter(n=>A()?C.ad.d[n]:S.dex[n]).sort")
rep(".map(o=>({k:'obj',id:o.id,n:o.fr}))}\nconst norm",".map(o=>({k:'obj',id:o.id,n:o.fr,a:A()&&AI_(o.id),h:A()&&hzGives(o.id)})).sort((a,b)=>a.a?(cat==='amg'?(b.h>0)-(a.h>0):0)||(a.a.st-b.a.st)||(a.a.c-b.a.c):0)}\nconst norm")
rep(".map(s=>({k:'sol',id:s.id,n:s.fr}));",".filter(s=>!A()||s.id!=='eau').map(s=>({k:'sol',id:s.id,n:s.fr,p:A()?solPrice(s.id):null}));")
rep("""data-th="${it.k}:${it.id}"></canvas><span>""","""data-th="${it.k}:${it.id}"></canvas>${it.a?`<i class="pr ${it.a.st>C.ad.st?'lk':''}">${it.a.st>C.ad.st?`🔒${it.a.st}⭐`:price(it.id)+' ₽'}</i>`:it.p!=null?`<i class="pr">${it.p} ₽</i>`:''}${it.h?`<i class="hz">${HZ().ic} ${it.h} %</i>`:''}<span>""")
rep("fill:'Clique pour remplir toute une zone du même sol.'}[tool]","fill:'Clique pour remplir toute une zone du même sol.',info:'Clique sur un bâtiment pour voir sa fiche et l’améliorer.'}[tool]")
rep(" if(tool==='view')return;\n"," if(tool==='view')return;\n if(tool==='info'){const d=hitTest(c.wx,c.wy);ptr.delete(e.pointerId);if(d&&d.t==='o'&&A())openInfo(d.o);else panning={sx,sy,cx:cam.x,cy:cam.y,moved:0};return}\n")
rep("for(const d of L){if(d.t==='v')continue;","for(const d of L){if(d.t==='v'||d.t==='c'||d.t==='b')continue;")
# visiteurs
rep("const lvl=(window.Carnet&&Carnet.data())?Carnet.data().l:1;","const lvl=((window.Carnet&&Carnet.data())?Carnet.data().l:1)+(A()?C.ad.st*3+rareN()*4:0);")
rep("(lvl>=15&&Math.random()<.02)","(lvl>=15&&Math.random()<(A()?.012*(1+rareN()):.02))")
rep("const fresh_=cand.filter(n=>!S.dex[n]);const pool=(fresh_.length&&(super_||Math.random()<.75))","const fresh_=cand.filter(n=>A()?!C.ad.d[n]:!S.dex[n]);const pool=(fresh_.length&&(super_||Math.random()<(A()&&(AST.kind.labo||[]).length?.97:.75)))")
rep("if(walkable(x,y,pick))break}","if(walkable(x,y,pick))break}\n const AT=A()&&advEntry(pick);if(AT){x=AT[0];y=AT[1]}")
rep("v.life=110;","v.life=110+(A()&&AST.kind.soin?40:0);")
rep("v.tx=Math.floor(MW/2)+ri(16)-8;v.ty=Math.floor(MH/2)+ri(12)-6;","v.tx=AT?AT[2]:Math.floor(MW/2)+ri(16)-8;v.ty=AT?AT[3]:Math.floor(MH/2)+ri(12)-6;")
rep("function welcome(v){","function welcome(v){if(A())return advWelcome(v);")
rep("visT=rnd(45,80);if(VIS.length<2&&","visT=A()?visWait():rnd(45,80);if(VIS.length<(A()?1+Math.min(4,Math.floor((AST.hot||0)/2)+1):2)&&")
rep("wat=[...WAT].reduce((t,i)=>t+(cnt[i]||0),0);","wat=Math.min(A()?90:1e9,[...WAT].reduce((t,i)=>t+(cnt[i]||0),0));")
rep("const g=k=>cnt[SI[k]]||0;const n=p=>OBJS.filter(o=>","const g=k=>Math.min(A()?300:1e9,cnt[SI[k]]||0);const n=p=>OBJS.filter(o=>o.x<bound()&&")
rep("OBJS.filter(o=>o.x<bound()&&typeof p==='string'?o.id.startsWith(p):p(o.id)).length","OBJS.filter(o=>o.x<bound()&&(typeof p==='string'?o.id.startsWith(p):p(o.id))).length")
rep("+g('eau')*.01}\n}","+g('eau')*.01}\n habMap()}");rep("plante:trees*.9","plante:(A()?Math.min(16,trees*.4):trees*.9)");rep("insecte:trees*.6","insecte:(A()?Math.min(11,trees*.3):trees*.6)");rep("vol:trees*.4","vol:(A()?Math.min(8,trees*.2):trees*.4)")
# dessin
rep("for(const a of VIS)L.push({t:'v',a,z:a.y*TS+8});","for(const a of VIS)L.push({t:'v',a,z:a.y*TS+8});for(const a of CIT)L.push({t:'c',a,z:a.y*TS+8});for(const b of BOATS)L.push({t:'b',b,z:b.y*TS});")
rep(" const L=drawList();let gi="," if(A())advDrawUnder();\n const L=drawList();let gi=")
rep(" for(const d of L){if(ghost&&gi!=null&&d.z>gi){drawObj(ghost,.6);gi=null}\n  if(d.t==='o')drawObj(d.o);"," const vx0=cam.x-20,vx1=cam.x+VW/cam.z+20,vy0=cam.y-20,vy1=cam.y+VH/cam.z+20;\n for(const d of L){if(ghost&&gi!=null&&d.z>gi){drawObj(ghost,.6);gi=null}\n  if(d.t==='o'){const m=OB[d.o.id];if(d.o.x*TS-m.w<vx1&&(d.o.x+m.fw)*TS+m.w>vx0&&(d.o.y+1)*TS-m.h<vy1&&(d.o.y+1)*TS>vy0)drawObj(d.o)}else if(d.t==='b'){const m=OB[d.b.id];g.save();if(!d.b.out){g.translate(d.b.x*TS+m.w,0);g.scale(-1,1);g.drawImage(IO,m.x,m.y,m.w,m.h,0,Math.round((d.b.y+1)*TS-m.h+Math.sin(clock*2)*2),m.w,m.h)}else g.drawImage(IO,m.x,m.y,m.w,m.h,Math.round(d.b.x*TS),Math.round((d.b.y+1)*TS-m.h+Math.sin(clock*2)*2),m.w,m.h);g.restore()}else if(d.t==='c')drawActor(d.a,d.a.k);")
rep(" // effets\n"," if(A())advDraw(x0,y0,x1,y1,ghost);\n // effets\n")
rep(" // neige\n g.setTransform(DPR,0,0,DPR,0,0);"," // neige\n g.setTransform(DPR,0,0,DPR,0,0);arrows();")
rep(" // logique\n"," // logique\n if(A()){advTick(dt);boatsTick(dt);for(const a of CIT)wander(a,dt,null)}\n")
rep("else{const a=d.a,im=sheet(d.t==='h'?a.k:a.n);if(im)x.drawImage","else if(d.t!=='b'){const a=d.a,im=sheet(d.t==='h'||d.t==='c'?a.k:a.n);if(im)x.drawImage")
rep("mg.drawImage(gcv,0,0,160,120);","const mf=160/MW;mg.drawImage(gcv,0,0,160,mini.height);")
rep("mg.fillRect(o.x*2.5,(o.y-m.fh+1)*2.5,m.fw*2.5,m.fh*2.5)}","mg.fillRect(o.x*mf,(o.y-m.fh+1)*mf,m.fw*mf,m.fh*mf)}if(bound()<MW){mg.fillStyle='rgba(16,28,44,.55)';mg.fillRect(bound()*mf,0,160,mini.height)}")
rep("mg.strokeRect(cam.x/TS*2.5,cam.y/TS*2.5,VW/cam.z/TS*2.5,VH/cam.z/TS*2.5)","mg.strokeRect(cam.x/TS*mf,cam.y/TS*mf,VW/cam.z/TS*mf,VH/cam.z/TS*mf)")
rep("x=(e.clientX-r.left)/2.5*TS,y=(e.clientY-r.top)/2.5*TS;","x=(e.clientX-r.left)/r.width*MW*TS,y=(e.clientY-r.top)/r.height*MH*TS;")
rep("function camFit(){","function camFit(){if(A()){cam.z=VW<700?.9:1.25;const s0=C.ad.s0||[13,30];cam.x=(s0[0]+4)*TS-VW/2/cam.z;cam.y=s0[1]*TS-VH/2/cam.z;clampCam();return}")
# villes
rep("gr=dec(c.g);const col","W=c.W||64,H=c.H||48,gr=dec(c.g,W*H);const col")
rep("const sx=cvs.width/MW,sy=cvs.height/MH;for(let y=0;y<MH;y++)for(let i=0;i<MW;i++){x.fillStyle=col[gr[y*MW+i]]","const sx=cvs.width/W,sy=cvs.height/H;for(let y=0;y<H;y++)for(let i=0;i<W;i++){x.fillStyle=col[gr[y*W+i]]")
rep("new:k=>{syncCity();","new:k=>{if(k==='adv'){newAdventure();return}syncCity();const mw=MW,mh=MH;MW=64;MH=48;")
rep("S.slots.length:''),k));openCity(","S.slots.length:''),k));MW=mw;MH=mh;openCity(")
rep('<h3>Nouvelle ville</h3><div class="row">','<h3>Nouvelle aventure</h3><div class="row"><button class="b on" data-d="new:adv">🧭 Aventure : choisir une carte</button></div><p class="mu">10 étoiles à gagner : 8 champions, la Ligue et le Maître. 6 cartes au choix : presqu’île, forêt, archipel, neige, désert ou volcan.</p><h3>Nouvelle ville libre</h3><div class="row">')
rep("<div><b>${c.name}</b><br><span class=\"mu\">","<div><b>${c.ad?'🧭 ':''}${c.name}</b><br><span class=\"mu\">${c.ad?`Aventure · ${c.ad.st} ⭐ · ${c.ad.bd} 🏅 · `:''}")
rep("slots:[blankCity('Bourg Départ','village')]","slots:[sureCity('Cap Pikachu',{...PRE[0],m:0,t:2,seed:rndSeed()}),blankCity('Bourg Départ','village')],advIntro:1")
rep("S.opt=Object.assign(f.opt,o.opt||{});return}","S.opt=Object.assign(f.opt,o.opt||{});if(!o.advIntro)S.advIntro=0;return}")
rep("const DACT={close:()=>dlg.close(),","const DACT={close:()=>dlg.close(),map:k=>startMap(+k),amg:()=>{dlg.close();cat='amg';sub='';search='';tool='place';selDefault();const f=itemsFor()[0];if(f)sel={k:f.k,id:f.id};$('items').scrollLeft=0;ui()},gyms:()=>openGyms(),gym:k=>gym(+k),dojo:()=>openDojo(),ligue:k=>{if(!(AST.kind.ligue||[]).length){toast('🏆 Il faut le Stade Pokémon.');return}ligue(+k||0)},maitre:()=>maitre(),guide:()=>guideC(),\n pk:n=>{n=+n;const P=FT.pick;if(P.includes(n))P.splice(P.indexOf(n),1);else if(P.length<3)P.push(n);const t=dlg.scrollTop;pickTeam();dlg.scrollTop=t},fight:()=>{FT.my=FT.pick.map(n=>({n,f:1}));round()},send:j=>{duel(+j);afterDuel()},again:()=>{const o=FT;startFight(o.op.map(q=>q.n),o.mul0,o.name,o.sub,o.done)},\n tr:n=>{if(!n)return;n=+n;const l=lvOf(n),p=trP(l);if(l>=maxTr())return;if(C.ad.m<p){toast('💰 Pas assez d’argent.');return}C.ad.m-=p;C.ad.tr[n]=l+1;sfx('ok');save();hud();const t=dlg.scrollTop;openDojo();dlg.scrollTop=t},\n up:()=>{const o=SELO,p=upPrice(o);if(C.ad.m<p||(o.l||0)>=2||C.ad.st<UPS[o.l||0])return;pushUndo();pay(p);o.l=(o.l||0)+1;sfx('new');burst((o.x+OB[o.id].fw/2)*TS,o.y*TS-30);advCalc();save();hud();openInfo(o)},")
rep("if(!S.seen){S.seen=1;save();setTimeout(()=>modal(","if(!S.seen){S.seen=1;save();setTimeout(()=>openMaps(true),600)}else if(!S.advIntro){S.advIntro=1;save();setTimeout(()=>modal(`<h2>🧭 Nouveau : le mode Aventure</h2><p>Choisis une <b>carte de départ</b> au bord de la mer (6 au choix) et agrandis ta ville : argent, habitants, 10 étoiles, 8 champions et la Ligue Pokémon.</p><p>Tes villes actuelles ne changent pas : elles restent en mode libre.</p><div class=\"row\"><button class=\"b g\" data-d=\"new:adv\">🧭 Commencer l’aventure</button><button class=\"b\" data-d=\"close\">Plus tard</button></div>`),600)}if(false){setTimeout(()=>modal(")
rep("/* ---------- carnet du dresseur ---------- */\n",open('adv.js',encoding='utf8').read()+"""function habMap(){if(A()){const h=MP().B.hab;if(h)for(const k in h)HABW[k]=(HABW[k]||0)+h[k]}}
const rareN=()=>(AST.kind&&AST.kind.rare||[]).reduce((t,o)=>t+AI_(o.id).v,0);
const visWait=()=>{const k=AST.kind||{};let t=rnd(34,58);if(k.radio)t*=.6;t*=1-Math.min(.25,.06*(k.poste||[]).length);if((AST.esp||0)<6)t*=.7;return t};
/* un visiteur arrive par la route des terres ou par la mer, à quelques pas des bâtiments */
function advEntry(n){const B=OBJS.filter(o=>OB[o.id].c==='bat');for(let k=0;k<400;k++){const o=B[ri(B.length)],w=WATER_ONLY.has(n);const x=o.x+ri(w?37:21)-(w?18:7),y=o.y+ri(w?37:17)-(w?18:8);if(x<1||x>=bound()-1||y<1||y>=MH-1||!walkable(x,y,n))continue;if(!w&&Math.hypot(x-o.x,y-o.y)<5)continue;for(let q=0;q<30;q++){const a=x+ri(11)-5,b=y+ri(11)-5;if((a!==x||b!==y)&&a<bound()&&walkable(a,b,n))return[x,y,a,b]}return[x,y,x,y]}return null}
function advWelcome(v){VIS=VIS.filter(o=>o!==v);const a=C.ad,n=v.n,nw=!a.d[n],B=DEX[n][3]||400,rd=!S.dex[n];if(rd)S.dex[n]=Date.now();
 if(PK.some(p=>p.n===n)){const m=Math.round(B/4/10)*10;a.m+=m;toast(`🎁 ${pname(n)} t’offre ${fmtM(m)} et repart content.`);sfx('ok')}
 else{v.vis=0;v.hx=Math.floor(v.x);v.hy=Math.floor(v.y);PK.push(v);const m=Math.round((B/3+(LEG.has(n)?1500:0))/10)*10;if(nw){a.d[n]=1;a.m+=m}a.nw=(a.nw||0)+1;toast(`🎉 ${pname(n)} s’installe !${nw?` +${fmtM(m)}`:''}`);sfx('new')}
 for(const t of[DEX[n][1],DEX[n][2]])if(t)a.wt[t]=(a.wt[t]||0)+1;S.st.welcomed++;burst(v.x*TS,v.y*TS-20);aDirty=1;save();ui();hud()}
function advDrawUnder(){}
/* ---------- carnet du dresseur ---------- */
""")
rep("photos:S.st.photos,cities:S.slots.length,res:PK.length})","photos:S.st.photos,cities:S.slots.length,res:PK.length,etoiles:S.slots.reduce((t,c)=>t+(c.ad?c.ad.st:0),0),badges:S.slots.reduce((t,c)=>t+(c.ad?c.ad.bd:0),0)})")
rep("cities:300,res:10}","cities:300,res:10,etoiles:600,badges:400}")
rep("canAuto:()=>S.st.placed>5","canAuto:()=>S.st.placed>8")
rep('<main id="stage"><canvas id="cv"></canvas>','<main id="stage"><canvas id="cv"></canvas><div id="hud"></div><div id="adv"></div>')
rep("#hint{position:absolute;left:50%;top:8px;","#hud{position:absolute;left:66px;top:8px;display:none;gap:5px;flex-wrap:wrap;max-width:calc(100% - 250px);z-index:2}#hud .b{padding:4px 8px;min-height:30px;font-size:13px}#hud small{opacity:.7;font-weight:600}\n#adv{position:absolute;left:10px;top:66px;width:250px;display:none;z-index:2;background:#fbf1d8f2;border:3px solid var(--ink);border-radius:10px;font-size:12.5px;line-height:1.25;overflow:hidden}#adv .ah{font-weight:800;padding:5px 9px;cursor:pointer;background:var(--gold)}#adv .rq{padding:5px 9px;border-top:2px solid #22180f22}#adv .rq span{font-weight:700;display:block}#adv small{opacity:.8}#adv a{text-decoration:underline;cursor:pointer}#adv .st{padding:6px 9px;border-top:2px solid #22180f55;background:#fff8e6}#adv .ok{color:#2a7a34}\n.it .hz{position:absolute;top:2px;left:2px;right:auto;font-style:normal;font-size:11px;font-weight:800;background:#e6f6ea;color:#1c5a2a;border-radius:6px;padding:0 4px}.hzl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.hzl div{border:2px solid #22180f33;border-radius:8px;padding:6px;font-size:12.5px;background:#fff8e6}\n.it .pr{top:auto;bottom:27px;right:2px;background:#22180fd0;color:#ffe27a;border-radius:6px;padding:0 4px;font-size:10px;font-weight:800;line-height:14px}.it .pr.lk{background:#7a2a20e0;color:#fff}\n.maps{display:grid;grid-template-columns:repeat(auto-fill,minmax(186px,1fr));gap:8px}.mapc{border:3px solid var(--ink);border-radius:12px;background:#fff8e6;padding:7px;cursor:pointer;font-size:12.5px;position:relative;display:flex;flex-direction:column}.mapc:hover{background:#ffe7a1}.mapc canvas[data-mp]{width:100%;border-radius:7px;border:2px solid var(--ink);image-rendering:pixelated;margin-bottom:4px}.mapc b{font-size:15px}.mapc p{margin:3px 0}.mapc em{position:absolute;top:13px;right:13px;font-style:normal;font-weight:800;font-size:11px;border-radius:7px;padding:1px 7px;color:#fff;background:#2f8f4a}.mapc .df1{background:#c47a00}.mapc .df2{background:#c03a28}.mpk{display:flex;align-items:center;margin-top:auto}.mpk canvas{image-rendering:pixelated}.mpk span{margin-left:auto;font-weight:800}\n.team{display:flex;gap:8px;justify-content:center;text-align:center;font-size:13px}.team>div{flex:1;border:3px solid var(--ink);border-radius:10px;background:#fff8e6;padding:6px}.team .ko{opacity:.4;filter:grayscale(1)}.team canvas,.pick canvas{image-rendering:pixelated}.dex.pick{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}.dex.pick div{cursor:pointer}.dex.pick .sel{background:var(--gold)}.dex.pick .no2{opacity:.5}\n#hint{position:absolute;left:50%;top:48px;")
rep("}#mini{display:none}","}#mini{display:none}#hud{max-width:calc(100% - 70px)}#hud .b{font-size:11.5px;padding:3px 6px;min-height:26px}#adv{top:96px;width:210px;font-size:11.5px}#hint{top:auto;bottom:8px}")
rep(" <h3>Sauvegarde</h3>"," <h3>🧭 Aventure</h3><p>Relie tes maisons au Centre Pokémon par une route, rends-les confortables et accueille des Pokémon. Chaque étoile ouvre du terrain vers l’est. Un bâtiment ne marche que si un chemin relié au Centre Pokémon le touche. Chaque maison et chaque boutique a son caractère : elle aime certaines choses autour d’elle, et pas d’autres (outil 🔎 Infos). <b>10 étoiles</b> : une par champion (8), la 9e contre la Ligue, la 10e contre le Maître.</p>\n <h3>Sauvegarde</h3>")
for k in('banc','tonneau','caisse','jardiniere','rocher2','arche2','buisson','panneau','auberge','port','magasin','phare3','grandchalet','fontaine1','voilier','massif','stand1'):im[k].save(f'/tmp/k_{k}.png')

rep("adv10();adv100();adv11();","landInit(0);adv10();adv100();adv11();landInit(1);")
rep("C.o=OBJS.map(o=>o.l?[o.id,o.x,o.y,o.l]:[o.id,o.x,o.y])","C.o=OBJS.map(o=>o.r?[o.id,o.x,o.y,o.l||0,Math.ceil(o.r),o.rt,o.u||0]:o.l?[o.id,o.x,o.y,o.l]:[o.id,o.x,o.y])")
rep(".map(o=>o[3]?{id:o[0],x:o[1],y:o[2],l:o[3]}:{id:o[0],x:o[1],y:o[2]})",".map(o=>{const q={id:o[0],x:o[1],y:o[2]};if(o[3])q.l=o[3];if(o[4]){q.r=o[4];q.rt=o[5]||o[4];if(o[6])q.u=o[6]}return q})")
rep("const vis0=VIS;C.g=o.g;","const vis0=VIS,now0=new Map(OBJS.map(q=>[q.id+','+q.x+','+q.y,q.r||0]));for(const q of o.o)if(q[4]){const v=now0.get(q[0]+','+q[1]+','+q[2]);if(v!==undefined&&v<q[4]&&!q[6]){if(v)q[4]=Math.ceil(v);else q.length=q[3]?4:3}}C.g=o.g;")
rep("OBJS.push({id:sel.id,x:a.x,y:a.y});rebuildOcc();S.st.placed++","OBJS.push({id:sel.id,x:a.x,y:a.y});if(A())startB(OBJS[OBJS.length-1]);rebuildOcc();S.st.placed++")
rep("OB[o.id].c==='bat'&&!o.ok&&!(placeAt.t","OB[o.id].c==='bat'&&!o.lk&&!(placeAt.t")
rep("if(d.o.x>=bound()){if(first)toast('🌲 Ce terrain n’est pas encore à toi.');return}","if(!own(d.o.x,d.o.y)){if(first)toast('🪧 Ce terrain n’est pas à toi : achète d’abord la parcelle.');return}")
rep("OBJS.filter(o=>o.x<bound()&&","OBJS.filter(o=>own(o.x,o.y)&&")
rep("if(bound()<MW){mg.fillStyle='rgba(16,28,44,.55)';mg.fillRect(bound()*mf,0,160,mini.height)}","if(A())landMini(mg,mf)")
rep("if(x<1||x>=bound()-1||y<1||y>=MH-1||!walkable(x,y,n))","if(!own(x-1,y)||!own(x+1,y)||!walkable(x,y,n))")
rep("&&a<bound()&&walkable(a,b,n)","&&own(a,b)&&walkable(a,b,n)")
rep("for(const a of PK)wander(a,dt,a.n);","for(const a of PK)if(a.job)jobMove(a,dt);else wander(a,dt,a.n);")
rep("function drawObj(o,alpha){","function drawObj(o,alpha){if(o.r&&!o.u&&alpha==null&&A())return drawSite(o);")
rep("else if(d.t==='p')drawActor(d.a,d.a.n);","else if(d.t==='p'){drawActor(d.a,d.a.n);if(d.a.job)drawHam(d.a)}")
rep(" if(tool==='view')return;"," if(A()&&e.button===0&&c.x>=0&&c.y>=0&&c.x<MW&&c.y<MH&&!own(c.x,c.y)){landC={sx,sy,x:c.x,y:c.y};panning={sx,sy,cx:cam.x,cy:cam.y,moved:0};return}\n if(tool==='view')return;")
rep("function endPtr(e){const[sx,sy]=stageXY(e);","let landC=null;function endPtr(e){const[sx,sy]=stageXY(e);if(landC){const q=landC;landC=null;if(e.type==='pointerup'&&ptr.size<2&&Math.hypot(sx-q.sx,sy-q.sy)<7){ptr.delete(e.pointerId);panning=null;landDlg(q.x,q.y);return}}")
rep("DACT={close:()=>dlg.close(),","DACT={close:()=>dlg.close(),buy:k=>{if(!PSEL)return;const[c,r]=PSEL;if(parBuy(c,r,k==='1')){sfx('new');toast('🎉 Le terrain s’agrandit !');dlg.close();save();ui();hud()}},")
rep("Chaque étoile ouvre du terrain vers l’est.","Tu achètes le terrain par parcelles : clique sur un terrain sombre 🪧. La distance permise est de 2 parcelles, plus 1 par étoile. Chaque bâtiment a un temps de chantier ; les Pokémon Combat, Sol, Roche et Acier de ta ville l’accélèrent. Les bâtiments ⭐ uniques prennent des heures.")
rep("['bat','🏠 Bâtiments'],","['ter','⛏️ Chantier'],['bat','🏠 Bâtiments'],")
rep("CATS.filter(c=>!A()||c[0]!=='hab')","CATS.filter(c=>A()?c[0]!=='hab':c[0]!=='ter')")
rep("if(cat==='sol')h+='<span class=\"sep\"></span>'+[1,3,5]","if(cat==='sol'||cat==='ter')h+='<span class=\"sep\"></span>'+(cat==='ter'?[3,5,7,9]:[1,3,5])")
rep("['place',cat==='sol'?'🖌️ Peindre':'✏️ Placer']","['place',cat==='sol'?'🖌️ Peindre':cat==='ter'?'⛏️ Creuser et bâtir':'✏️ Placer']")
rep("function selDefault(){if(cat==='sol')","function selDefault(){if(cat==='ter'){sel={k:'ter',id:'pioche'};if(brush<3)brush=3}else if(cat==='sol')")
rep("function itemsFor(){if(cat==='sol')","function itemsFor(){if(cat==='ter')return Object.entries(TER).map(([id,t])=>({k:'ter',id,n:t[1],p:C.ad.st<t[2]?null:t[3],z:C.ad.st<t[2]?t[2]:0}));if(cat==='sol')")
rep(":it.p!=null?",":it.z?`<i class=\"pr lk\">🔒${it.z}⭐</i>`:it.p!=null?")
rep("function drawThumb(c){const[k,id]=c.dataset.th.split(':'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,72,62);","function drawThumb(c){const[k,id]=c.dataset.th.split(':'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,72,62);if(k==='ter'){const q={pioche:SI.colline,terre:SI[MP().g],seau:SI.eau,roche:SI.colline}[id],p=SK[q]==='plein';x.drawImage(ISOL,SX(q),SY(q),p?64:96,p?64:96,6,6,60,54);x.font='36px sans-serif';x.textAlign='center';x.fillText(TER[id][0],36,46);return}")
rep("if(sel.k==='sol'){pushUndo();painting=true;","if(sel.k==='ter'&&C.ad.st<TER[sel.id][2]){toast(terInfo());sfx('no');return}if(sel.k==='ter')terBase();if(sel.k==='sol'||sel.k==='ter'){pushUndo();painting=true;")
rep("if(painting){painting=false;","if(painting){painting=false;if(sel.k==='ter')terEnd();")
rep("function paint(c){","function paint(c){if(sel.k==='ter'){if(!lastCell||lastCell.x!==c.x||lastCell.y!==c.y)terra(c);return}")
rep("else if((tool==='place'||tool==='fill')&&sel.k==='sol'){","else if(tool==='place'&&sel.k==='ter'){const ok=C.ad.st>=TER[sel.id][2];g.fillStyle=ok?'rgba(255,240,150,.4)':'rgba(255,80,80,.3)';for(const i of terCells(hover))g.fillRect(i%MW*TS,(i/MW|0)*TS,TS,TS)}\n  else if((tool==='place'||tool==='fill')&&sel.k==='sol'){")
rep("&&sel.k!=='obj'&&sel.k!=='sol'&&hover","&&sel.k!=='obj'&&sel.k!=='sol'&&sel.k!=='ter'&&hover")
rep("h||(sel.k==='sol'?","h||(sel.k==='ter'?terInfo():sel.k==='sol'?")
rep("p:C.p,h:C.h,sp:A()?C.ad.sp:0}","p:C.p,h:C.h,sp:A()?C.ad.sp:0,b:A()?C.ad.b:undefined}")
rep("if(A()){C.ad.m+=C.ad.sp-o.sp;C.ad.sp=o.sp}","if(A()){C.ad.m+=C.ad.sp-o.sp;C.ad.sp=o.sp;if(o.b)C.ad.b=o.b;BASEC=null}")
rep("if(A()&&cat==='hab'){","if(A()?cat==='hab':cat==='ter'){")
rep(".slot.on{",".mapc.iso{background:#dff3ff;align-items:center;text-align:center}.mapc.iso>span{font-size:40px;line-height:1.1}#edc{width:100%;display:block;border:3px solid var(--ink);border-radius:10px;image-rendering:pixelated;touch-action:none;cursor:crosshair}#edi{margin:6px 0;font-weight:700}.eds{display:grid;gap:7px;margin:8px 0}.eds label{display:grid;grid-template-columns:1fr minmax(110px,1.6fr) 1fr;gap:8px;align-items:center;font-size:13px}.eds label span:first-child{text-align:right}.eds input{width:100%}#edname{flex:1;min-width:130px;font:inherit;padding:8px;border:3px solid var(--ink);border-radius:9px}.slot.on{")
rep("up:()=>{const o=SELO,p=upPrice(o);if(C.ad.m<p||(o.l||0)>=2||C.ad.st<UPS[o.l||0])return;pushUndo();pay(p);o.l=(o.l||0)+1;","col:k=>{const o=SELO;if(!o||k===o.id)return;pushUndo();if(!swapLook(o,k)){undoS.pop();toast('🎨 Pas assez de place ici pour cette couleur.');return}sfx('put');save();hud();openInfo(o)},up:k=>{const o=SELO,g=k==='0'?0:1;if(C.ad.m<upPrice(o,g)||(o.l||0)>=2||C.ad.st<upSt(o,g))return;pushUndo();const n=g&&upNext(o);if(!upStart(o,g)){undoS.pop();toast(`🏗️ Il lui faut ${OB[n].fw} cases de large sur ${OB[n].fh} pour grandir. Fais de la place, ou garde la même allure.`);sfx('no');return}")
rep(".includes(q))).map(o=>({k:'obj',id:o.id,n:o.fr,a:A()&&AI_(o.id),h:A()&&hzGives(o.id)}))",".includes(q))&&!(A()&&HID.has(o.id))).map(o=>{const v=A()?colOf(o.id):[],id=v.length>1?COLS[o.id]||o.id:o.id;return{k:'obj',id,n:OB[id].fr,a:A()&&AI_(o.id),h:A()&&hzGives(o.id),v:v.length>1?v.length:0}})")
rep("${it.h?`<i class=\"hz\">${HZ().ic} ${it.h} %</i>`:''}","${it.h?`<i class=\"hz\">${HZ().ic} ${it.h} %</i>`:it.v?`<i class=\"hz\">🎨 ${it.v}</i>`:''}")
rep("else if(t.dataset.k){sel=","else if(t.dataset.k==='obj'&&A()&&tool==='place'&&t.dataset.id===sel.id&&colOf(sel.id).length>1){const v=colOf(sel.id),n=v[(v.indexOf(sel.id)+1)%v.length];COLS[v[0]]=n;sel={k:'obj',id:n}}\n else if(t.dataset.k){sel=")
_a=s.index('let ALPHA=null;function alphaAt(');_b=s.index('\n',_a);s=s[:_a]+'let ALPHA={};function alphaAt(m,px,py){let q=ALPHA[m.id];if(!q){const c=document.createElement("canvas");c.width=m.w;c.height=m.h;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(IO,m.x,m.y,m.w,m.h,0,0,m.w,m.h);const d=x.getImageData(0,0,m.w,m.h).data;q=ALPHA[m.id]=new Uint8Array(m.w*m.h);for(let i=0;i<q.length;i++)q[i]=d[i*4+3]}return q[py*m.w+px]>20}'+s[_b:]
rep("<h3>Sauvegarde</h3>",'<h3>Crédits</h3><p class="mu">Jeu de fan gratuit et non officiel. Pokémon, les personnages et les images des jeux appartiennent à <b>Nintendo, Creatures Inc. et GAME FREAK</b>.<br><b>Villes de Hoenn et de Kanto</b> : images de Pokémon Émeraude, Rouge Feu et Vert Feuille, lues grâce aux projets <a href="https://github.com/pret/pokeemerald" target="_blank" rel="noopener">pokeemerald</a> et <a href="https://github.com/pret/pokefirered" target="_blank" rel="noopener">pokefirered</a> de l’équipe <b>pret</b> et de ses contributeurs.<br><b>Bâtiments de Johto</b> : images de HeartGold et SoulSilver, planche « HGSS for RMXP » de <a href="https://www.deviantart.com/sirmaio/art/HGSS-for-RMXP-837574941" target="_blank" rel="noopener">SirMaIo</a>, version transparente de <a href="https://github.com/jls-dchrn/HGSS_pokemon_tileset" target="_blank" rel="noopener">jls-dchrn</a>.<br><b>Autres images</b> : Pokémon Essentials, PokeAPI et planches de fans, dont TerribleJared, Magiscarf et Taragonia.</p><h3>Sauvegarde</h3>')
# ---------- V00.11 : pointeur, visiteurs ----------
rep("function anchorFor(id,c){const m=OB[id];return{x:c.x-Math.floor((m.fw-1)/2),y:c.y}}","""/* l'objet se centre sous le pointeur ; un objet attrapé garde l'endroit où on l'a pris */
function anchorFor(id,c){const m=OB[id];if(dragObj&&dragObj.t==='o'&&dragObj.ox!=null&&c.wx!=null)return{x:Math.round((c.wx-dragObj.ox)/TS),y:Math.round((c.wy-dragObj.oy)/TS)};if(c.wx==null)return{x:c.x-Math.floor((m.fw-1)/2),y:c.y};return{x:Math.round(c.wx/TS-m.fw/2),y:Math.round(c.wy/TS+m.fh/2)-1}}
/* un Pokémon se pose sous le pointeur : le pointeur vise le corps, pas les pieds */
function actCell(c){const ox=dragObj&&dragObj.ox!=null?dragObj.ox:0,oy=dragObj&&dragObj.ox!=null?dragObj.oy:-14,x=(c.wx-ox)/TS,y=(c.wy-oy)/TS;return{x:Math.floor(x),y:Math.floor(y),fx:x,fy:y}}
/* zone visible d'un personnage, mesurée sur son image */
const ABOX={};function actBox(key,dir){const k=key+':'+dir;if(ABOX[k])return ABOX[k];const im=sheet(key);if(!im)return[14,10,50,58];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,dir*64,64,64,0,0,64,64);const d=x.getImageData(0,0,64,64).data;let a=64,b=64,e=-1,f=-1;for(let i=0;i<4096;i++)if(d[i*4+3]>20){const X=i%64,Y=i>>6;a=Math.min(a,X);b=Math.min(b,Y);e=Math.max(e,X);f=Math.max(f,Y)}return ABOX[k]=e<0?[14,10,50,58]:[a,b,e+1,f+1]}
function actRect(a,key){const b=actBox(key,a.dir||0),X=a.x*TS-32,Y=a.y*TS-48;return[X+b[0],Y+b[1],X+b[2],Y+b[3]]}
const inAct=(a,key,wx,wy,m=5)=>{const r=actRect(a,key);return wx>=r[0]-m&&wx<=r[2]+m&&wy>=r[1]-m&&wy<=r[3]+m};
function visAt(wx,wy){let b=null;for(const v of VIS){if(!inAct(v,v.n,wx,wy,8)&&!(Math.abs(wx-v.x*TS)<14&&wy>v.y*TS-72&&wy<v.y*TS-40))continue;const d=Math.hypot(wx-v.x*TS,wy-(v.y*TS-16));if(!b||d<b[0])b=[d,v]}return b&&b[1]}""")
rep("else{const a=d.a;if(Math.abs(wx-a.x*TS)<18&&wy>a.y*TS-44&&wy<a.y*TS+6)return d}}return null}","else if(inAct(d.a,d.t==='h'?d.a.k:d.a.n,wx,wy))return d}return null}")
rep("const vh=VIS.find(v=>Math.abs(c.wx-v.x*TS)<22&&c.wy>v.y*TS-48&&c.wy<v.y*TS+8);","const vh=visAt(c.wx,c.wy);")
rep("if(d){pushUndo();dragObj=d;","if(d){pushUndo();dragObj=d;if(d.t==='o'){d.ox=c.wx-d.o.x*TS;d.oy=c.wy-d.o.y*TS}else{d.ox=c.wx-d.a.x*TS;d.oy=c.wy-d.a.y*TS}")
rep("else{const a=d.a;a.x=c.x+.5;a.y=c.y+.5;a.hx=c.x;a.hy=c.y;a.tx=null;sfx('put')}","else{const a=d.a,q=actCell(c),n=d.t==='h'?null:a.n;if(walkable(q.x,q.y,n)||walkable(q.x,q.y)){a.x=q.x+.5;a.y=q.y+.5;a.hx=q.x;a.hy=q.y;sfx('put')}else sfx('no');a.tx=null}")
rep("const a=dragObj.a,o={x:hover.x+.5,y:hover.y+.5,dir:0,anim:0,tx:null}","const a=dragObj.a,q=actCell(hover),o={x:q.fx,y:q.fy,dir:a.dir||0,anim:0,tx:null}")
rep("&&hover&&!panning){const o={x:hover.x+.5,y:hover.y+.5,dir:0,anim:0,tx:null};","&&hover&&!panning){const q=actCell(hover),o={x:q.x+.5,y:q.y+.5,dir:0,anim:0,tx:null};")
rep(" if(sel.k==='poke'){if(A()"," if(sel.k==='poke'||sel.k==='hab'){const q=actCell(c);c={...c,x:q.x,y:q.y}}\n if(sel.k==='poke'){if(A()")
rep("if(d&&d.t==='o'&&A())openInfo(d.o);else panning=","if(d&&d.t==='o'&&A())openInfo(d.o);else if(d&&d.t==='p'){const n=d.a.n;toast(`${pname(n)} · ${[DEX[n][1],DEX[n][2]].filter(Boolean).map(t=>TYN[t]).join(' / ')} · force ${A()?Math.round(pw(n,lvOf(n))):DEX[n][3]||400}`)}else panning=")
rep("addEventListener('resize',()=>{resize();miniDirty=1});","addEventListener('resize',()=>{resize();miniDirty=1});if(window.ResizeObserver)new ResizeObserver(()=>{const r=$('stage').getBoundingClientRect();if(Math.abs(r.width-VW)>.5||Math.abs(r.height-VH)>.5){resize();miniDirty=1}}).observe($('stage'));")
# contour de ce que le pointeur vise
rep(" if(A())advDraw(x0,y0,x1,y1,ghost);\n",""" if(A())advDraw(x0,y0,x1,y1,ghost);
 if(hover&&!panning&&!pinch&&!dragObj){const v=visAt(hover.wx,hover.wy),d=v?null:['info','move','erase'].includes(tool)?hitTest(hover.wx,hover.wy):null;let r=null;if(v)r=actRect(v,v.n);else if(d&&d.t==='o'){const m=OB[d.o.id],X=d.o.x*TS+(m.fw*TS-m.w)/2,Y=(d.o.y+1)*TS-m.h;r=[X,Y,X+m.w,Y+m.h]}else if(d)r=actRect(d.a,d.t==='h'?d.a.k:d.a.n);
  if(r){const[a,b,e,f]=r,l=Math.min(12,(e-a)/3,(f-b)/3);for(const[c,w]of[['#22180f',5],[tool==='erase'&&!v?'#ff6b5a':'#ffe14a',2.5]]){g.strokeStyle=c;g.lineWidth=w/cam.z;g.beginPath();for(const[x,y,p,q]of[[a,b,1,1],[e,b,-1,1],[a,f,1,-1],[e,f,-1,-1]]){g.moveTo(x+p*l,y);g.lineTo(x,y);g.lineTo(x,y+q*l)}g.stroke()}}}
""")
# sol : ne pas remettre l'eau ou la colline sous un objet
rep("if(c.x>=bound()||GR[j]===SI.ponton&&OCC[j])return;","if(!OWN[j]||OCC[j]&&(WAT.has(baseAt(j))||baseAt(j)===SI.colline||baseAt(j)===SI.lave))return;")
# visiteurs : espèce au hasard, force qui monte avec les étoiles, le décor aide un peu
rep("// entrée par un bord de la carte","if(A()){const q=advPick(super_);if(q){pick=q;type=DEX[q][1]}}\n // entrée par un bord de la carte")
rep("function habMap(){","""/* force visée : 230 au départ, 480 à la 10e étoile ; un temple attire un peu plus fort */
const visF=()=>230+25*C.ad.st+Math.min(60,rareN()*8);
function advPick(sup){const st=C.ad.st,mu=visF()+(sup?70:0),mx=Math.max(1,...Object.values(HABW)),want=new Set(C.ad.req.filter(r=>r.k==='ty').map(r=>r.a)),legOk=sup?st>=3&&Math.random()<.2:st>=5&&Math.random()<.012*(1+rareN()),neu=Math.random()<((AST.kind.labo||[]).length?.97:.75);
 let L=Object.keys(DEX).map(Number).filter(n=>SHEETS.P[n]&&LEG.has(n)===legOk);if(neu){const F=L.filter(n=>!C.ad.d[n]);if(F.length)L=F}
 const W=L.map(n=>{const D=DEX[n],b=D[3]||400,d=b-mu;let w=legOk?1:d>0?Math.exp(-((d/45)**2)):Math.exp(-((d/80)**2))+.02;const T=[D[1],D[2]].filter(Boolean);w*=1+2*Math.max(...T.map(t=>Math.max(0,HABW[t]||0)))/mx;if(T.some(t=>want.has(t)))w*=3;return w});
 let s=W.reduce((a,b)=>a+b,0)*Math.random();for(let i=0;i<L.length;i++){s-=W[i];if(s<=0)return L[i]}return L[L.length-1]}
function habMap(){""")
rep("toast(`❗ Un ${pname(pick)} sauvage visite ta ville !","toast(`❗ Un ${pname(pick)} sauvage${A()?` (force ${DEX[pick][3]||400})`:''} visite ta ville !")
rep(".slot.on{",".trt{clear:both;background:#e6f6d8;border:2px solid #7fae5a;border-radius:10px;padding:7px 10px;margin:8px 0;font-size:13.5px;line-height:1.5}.slot.on{")
_i=s.index("if(SUBS[cat])h+=");_j=s.index("if(cat!=='sol'&&cat!=='hab')h+=`<input");_k=s.index("\n",_j);assert _i<_j<_k and _j-_i<400
s=s[:_i]+s[_j:_k]+"\n "+s[_i:_j].rstrip()+s[_k:]
rep("if(cat!=='sol'&&cat!=='hab')h+=`<input","if(cat!=='sol'&&cat!=='hab'&&cat!=='ter')h+=`<input")
open('index.html','w',encoding='utf8').write(s);print('jeu',len(s))
