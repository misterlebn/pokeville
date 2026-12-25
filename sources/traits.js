/* ---------- caractère des maisons et des boutiques : ce qu'il y a autour change tout ---------- */
/* clé : [image, texte, rayon en cases, nombre voulu, source] */
const VOI={
 eau:['💧','l’eau',6,1,'eau'],sable:['🏖️','la plage ou le sable',6,1,'sable'],rocher:['⛰️','une colline',8,1,'rocher'],pre:['🌼','un pré fleuri (6 cases)',7,6,'pre'],
 arbres:['🌳','4 arbres',7,4,'g'],fleurs:['🌸','3 massifs de fleurs',7,3,'g'],lampes:['💡','2 lampadaires',7,2,'g'],bancs:['🪑','un banc',7,1,'g'],statues:['🗿','une statue',9,1,'g'],fontaines:['⛲','une fontaine',9,1,'g'],
 com:['🛍️','une autre boutique',9,1,['com']],soin:['🏥','un Centre Pokémon',10,1,['soin']],edu:['🎓','une école ou une serre',12,1,['edu']],loi:['🎡','un lieu de loisirs',12,1,['loi']],hot:['🏨','un hôtel',12,1,['hot']],
 ferme:['🌾','une ferme',12,1,['ferme']],gare:['🚉','une gare',15,1,['gare']],port:['⚓','un port ou un phare',14,1,['port','phare']],combat:['🥊','une arène ou un dojo',12,1,['arene','dojo']],rare:['✨','un temple ou un sanctuaire',15,1,['rare']],foule:['🏘️','5 autres maisons',9,5,['mais']]};
/* maison ou boutique : aime (gain), n'aime pas (perte). c = confort, h = place pour des habitants, t = impôts ou ventes */
const TRT={};`
maisonvert arbres c foule c
chaume2 ferme t loi c
petitora com h hot c
pavillonocre fleurs c combat c
maisonv2 lampes c ferme c
maisonr1 combat t edu c
maisonb1 eau c gare c
maisonb2 eau h hot c
longere1 ferme h foule t
maisonrose fleurs t ferme c
maisont eau t combat c
maisonvi statues t foule c
maisonard rocher c port c
maisonmenthe pre c gare t
chaume3 rare c loi c
petite_D4 lampes t foule c
maisonind edu c ferme c
maisonj1 bancs c loi c
maisonj2 arbres t port c
maisonarbre_A134 arbres h lampes c
s_verte arbres c gare c
s_ardoise rocher t hot c
s_plate foule c eau c
s_penche sable c foule c
s_dore ferme c combat c
s_violet edu t hot c
s_rondins rocher h loi c
s_coupole fontaines c ferme t
s_canal eau c loi c
maisono1 foule t ferme c
chaume1 ferme c gare c
maisonb3 lampes c loi c
chalet2 sable t hot c
petitimm com h combat t
maison_D2 fleurs c gare c
immeuble_D22R fleurs h port c
immeuble5 foule h ferme c
tourjaune com t ferme t
immeublej loi c ferme c
s_ville fleurs c loi c
s_brun edu h port c
s_bleu eau t foule c
s_bloc rocher h hot c
maisonv1 edu c gare c
maisonj bancs t port c
maisonr2 combat c hot c
immeuble1 soin c ferme c
immeuble4 bancs h com c
maisonville2 lampes h combat c
villa1 sable h foule c
villa2 eau c foule t
touro com h edu c
maisoncor sable c combat c
grandchalet arbres c hot c
manoir_D18 statues c foule h
s_doregrand pre t loi c
immeuble6 gare h ferme c
immeuble2 hot t ferme c
immeuble3 arbres t combat c
maisonville fontaines t port c
s_cylindre loi t foule c
s_condo rare h gare c
boutique soin t com t
echoppe2 ferme t gare t
kiosque sable t ferme t
s_boutiqueS soin t hot t
magasinb edu t com t
echoppe fleurs t com t
boutiqueo combat t com t
s_velo lampes t rocher t
s_entrepotV port t fleurs t
s_restaurant sable t combat t
maisonviol3 loi t ferme t
halleP ferme t com t
s_hangar rocher t hot t
s_grandmag hot t com t
halle1 foule t ferme t
halle2 port t com t
magasin gare t com t
g_longrouge com c foule t
g_rose com c combat c
g_roseg loi t gare c
g_cabane arbres h loi c
g_algatia rocher c foule c
g_pierre rocher t loi c
g_brune sable c ferme c
g_vermi eau t ferme c
g_autequia ferme h combat c
g_myokara sable h hot c
g_hutte eau h foule c
g_grise lampes c port c
g_beigep edu c hot c
g_vergazon pre c combat c
g_parmanie ferme c port c
g_lavande rare c foule c
g_carmin port t foule c
g_sevii sable t loi c
g_annexe fleurs c hot c
g_noire bancs c combat c
g_azuria fontaines c foule c
g_seviir eau c ferme t
g_grisimm foule h loi c
g_beige edu h combat c
g_fin lampes h ferme c
g_immC com h gare t
g_immc com t port c
g_immS gare t ferme c
g_immJ loi h port c
g_petitrouge arbres t com t
g_usine rocher t foule t
g_chantier port t loi t
g_celadon foule t com t
g_sylphe edu t ferme t
g_cycles pre t rocher t
j_longue foule c gare c
j_verteJ pre c foule c
j_glace2 rocher t foule c
j_bleueO port c combat c
j_rougeA arbres c loi c
j_hutteJ sable c gare c
j_pignon arbres h hot c
j_serreP pre h foule c
j_cyan eau t loi c
j_tuile fleurs c foule c
j_verriere pre t gare c
j_fleurieT fleurs h loi c
j_rougeP com c hot c
j_rosep fleurs t combat c
j_creme lampes c gare c
j_chaletT rocher h port c
j_roseM fleurs h foule c
j_ardoiseM soin c loi c
j_residV arbres h gare c
j_galerieV pre h combat c
j_terrasse foule h port c
j_atelierJ combat h hot c
j_panorama loi t rocher t
j_fleuriste fleurs t rocher t
j_epicerie foule t rocher t
j_cafe bancs t combat t
j_grandmagJ gare t ferme t
j_hallB foule t combat t
j_hangarB port t hot t
j_neonv loi t com t`.trim().split('\n').forEach(l=>{const[id,a,x,b,y]=l.split(' ');TRT[id]=[a,x,b,y]});
const SABS=new Set([SI.plage,SI.sable]);
let VL=null;
function voiScan(kind){VL={};for(const o of OBJS){const b=OB[o.id].c==='bat';if(b){const k=AI_(o.id).k;if(o.ok)(VL['k'+k]=VL['k'+k]||[]).push([...cen(o),o])}else for(const g of['arbres','fleurs','lampes','bancs','statues','fontaines'])if(GRP[g][1].test(o.id))(VL['g'+g]=VL['g'+g]||[]).push([...cen(o),o])}}
/* vrai si « clé » se trouve près du point x,y (self : le bâtiment lui-même, qui ne compte pas) */
function voi(key,x,y,self){const[,,r,n,src]=VOI[key];let c=0;
 if(typeof src==='string'&&src!=='g'){const T=src==='eau'?WAT:src==='sable'?SABS:src==='rocher'?new Set([SI.colline]):new Set([SI.fleuri]);for(let b=Math.max(0,Math.floor(y)-r);b<=y+r&&b<MH;b++)for(let a=Math.max(0,Math.floor(x)-r);a<=x+r&&a<MW;a++)if(T.has(GR[b*MW+a])&&++c>=n)return true;return false}
 if(!VL)voiScan();for(const k of src==='g'?['g'+key]:src.map(k=>'k'+k))for(const[u,v,o]of VL[k]||[])if(o!==self&&Math.hypot(u-x,v-y)<=r&&++c>=n)return true;return false}
const TRV={mais:{c:[12,-10],h:[.25,-.15],t:[.6,-.3]},com:{t:[.35,-.25]}};
function traitOf(id,x,y,self){const t=TRT[id];if(!t)return null;return{p:voi(t[0],x,y,self),m:voi(t[2],x,y,self)}}
const pc=v=>(v<0?'−':'+')+Math.round(Math.abs(v)*100)+' %';
function trTxt(id,s){const t=TRT[id],k=AI_(id).k,v=TRV[k][t[s?3:1]][s?1:0],e=t[s?3:1];return e==='c'?`${v<0?'−'+-v:'+'+v} de confort`:e==='h'?`${pc(v)} d’habitants`:k==='com'?`${pc(v)} de ventes`:`${pc(v)} d’impôts`}
const trName=(id,s)=>{const t=TRT[id][s?2:0],n=VOI[t][1];return AI_(id).k==='mais'&&t==='com'?'une boutique':n};
