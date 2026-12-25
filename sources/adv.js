/* ================= Mode Aventure : la presqu'île =================
   Une ville avec C.ad est une aventure : argent, habitants, étoiles, badges, Ligue. Sans C.ad, la ville est libre comme avant. */
const ADW=96,ADH=60,ZB=[30,38,44,51,57,64,70,79,96,96,96],INC={};
const A=()=>C&&C.ad, bound=()=>A()?OWX:MW;
const BOAT=new Set(['barque','voilier','yacht1','yacht2','yacht3','epave',...OBL.filter(o=>o.id.startsWith('bateau_')).map(o=>o.id)]);
const ROAD=new Set(SOLS.map((s,i)=>s.k==='o'&&s.id!=='colline'&&s.id!=='lave'||['carrelage','sentier','terre'].includes(s.id)?i:-1).filter(i=>i>=0));
const fmtM=n=>Math.floor(n).toLocaleString('fr-FR')+' ₽';
/* services : prix, étoile, genre, valeur, rayon */
const SV={g_dome:[9500, 5, 'loi', 16, 24],g_usine:[5200, 3, 'com', 190, 16],g_serpent:[4200, 3, 'loi', 13, 18],g_accueil:[1700, 2, 'hot', 2],g_petitrouge:[420, 0, 'com', 20, 10],g_pyramide:[9000, 4, 'rare', 3],g_palais:[8200, 4, 'rare', 3],g_dojoC:[2600, 2, 'dojo'],g_salle:[2400, 2, 'labo'],g_museeN:[4200, 3, 'loi', 13, 18],g_concours:[3200, 3, 'loi', 12, 17],g_dresseurs:[1500, 1, 'edu', 9, 13],g_embarc:[2600, 2, 'port'],g_jeuxL:[2000, 2, 'loi', 10, 14],g_espace:[12000, 5, 'loi', 17, 26],g_tente:[1500, 1, 'loi', 9, 13],g_fan:[1300, 1, 'loi', 9, 12],g_museeO:[3600, 3, 'edu', 13, 18],g_chantier:[3000, 2, 'com', 120, 13],g_ecoleR:[5000, 3, 'labo'],g_celadon:[7000, 4, 'com', 260, 18],g_casinoC:[2800, 3, 'loi', 12, 16],g_safari:[1600, 1, 'hot', 1],g_laboC:[2400, 2, 'labo'],g_fanP:[1200, 1, 'loi', 8, 13],g_reseau:[6000, 3, 'radio'],g_sylphe:[11000, 5, 'com', 380, 20],g_poste:[800, 1, 'poste'],g_jeux2:[1200, 1, 'loi', 8, 12],g_quai:[2000, 2, 'port'],g_museeA:[4400, 3, 'loi', 13, 19],g_cycles:[1000, 1, 'com', 58, 11],j_panorama:[4800, 3, 'com', 170, 15],j_fleuriste:[700, 0, 'com', 38, 11],j_gareM:[4400, 3, 'gare', 25],j_radio:[8500, 4, 'radio'],j_pokeathlon:[13000, 5, 'loi', 18, 26],j_theatre:[2800, 2, 'loi', 12, 15],j_tourf:[2600, 2, 'rare', 1],j_phareO:[4600, 3, 'phare', 115],j_hallB:[3400, 3, 'com', 135, 14],j_safariJ:[3000, 3, 'loi', 12, 16],j_grandhall:[7000, 4, 'loi', 15, 20],j_griseJ:[1700, 2, 'labo'],j_epicerie:[500, 0, 'com', 28, 10],j_grandmagJ:[9800, 4, 'com', 350, 19],j_cafe:[850, 1, 'com', 46, 11],j_neonB:[2900, 3, 'loi', 12, 16],j_neonV:[2300, 2, 'loi', 11, 14],j_neonv:[1100, 1, 'com', 56, 11],j_hangarB:[1300, 2, 'com', 64, 12],j_centrale:[3600, 3, 'labo'],j_jaunep:[5200, 3, 'hot', 3],j_lodge:[1900, 2, 'hot', 2],j_serreG:[3200, 3, 'edu', 12, 17],j_teal:[2900, 2, 'edu', 12, 17],j_chetiflor:[7800, 4, 'rare', 3],j_ruine:[1800, 1, 'rare', 1],j_jardinp:[2100, 2, 'edu', 10, 14],centre:[900,0,'soin',20,13],centre2:[1300,2,'soin',22,17],boutique:[600,0,'com',40,11],echoppe2:[450,0,'com',24,9],kiosque:[280,0,'com',14,8],boutiqueo:[600,1,'com',34,10],echoppe:[650,1,'com',36,10],magasinb:[900,1,'com',50,11],maisonviol3:[750,2,'com',42,10],halleP:[1900,2,'com',100,14],halle1:[2100,3,'com',115,14],halle2:[2300,3,'com',125,15],magasin:[9000,4,'com',340,20],
 ecole:[1600,1,'edu',12,17],serre:[1300,1,'edu',8,13],cinema:[2000,2,'loi',11,14],casino:[2400,2,'loi',11,14],tente:[1500,2,'loi',9,12],dome:[1700,2,'loi',9,12],salle1:[3400,3,'loi',14,17],salle2:[3000,3,'loi',13,16],
 arene:[1800,1,'arene'],dojo:[1400,1,'dojo'],dojor:[1600,2,'dojo'],labo2:[1200,1,'labo'],port:[1800,1,'port'],phare:[1000,1,'phare',30],phare2:[2200,2,'phare',60],phare3:[4200,3,'phare',110],
 hotel:[1300,1,'hot',1],motel:[1200,1,'hot',1],auberge:[2700,2,'hot',2],grandeauberge:[2600,2,'hot',2],grandhotel:[5500,3,'hot',3],gare:[4200,3,'gare',25],terminal:[4600,4,'gare',25],tourradio:[8000,4,'radio'],pagode:[6500,3,'rare',3],temple2:[3200,2,'rare',2],sanctuaire:[800,1,'rare',1],
 ferme:[700,0,'ferme'],grange:[600,0,'ferme'],mirador:[350,0,'poste'],poste1:[900,2,'poste'],poste2:[900,2,'poste'],poste3:[700,1,'poste'],gymP:[1000,3,'poste'],maisonoeuf:[1500,1,'pension'],stade:[12000,5,'ligue'],
 s_centreS:[1000, 1, "soin", 20, 14],s_boutiqueS:[650, 0, "com", 36, 11],s_dome:[6500, 4, "loi", 15, 20],s_eglise:[3400, 3, "loi", 9, 16],s_fanclub:[1400, 1, "loi", 9, 12],s_gts:[5200, 3, "labo"],s_tele:[8200, 4, "loi", 14, 24],s_ecoleS:[2600, 1, "edu", 12, 16],s_galaxieE:[3600, 2, "labo"],s_velo:[900, 1, "com", 50, 11],s_galaxie:[9000, 4, "rare", 3],s_grandmag:[3600, 2, "com", 140, 15],s_jeux:[2600, 2, "loi", 11, 16],s_entrepotV:[1200, 1, "com", 55, 11],s_hangar:[1700, 2, "com", 80, 12],s_musee:[5000, 3, "loi", 14, 17],s_chateauL:[9000, 4, "rare", 3],s_pension:[1300, 1, "hot", 1],s_restaurant:[1500, 1, "com", 70, 11],s_hotelN:[2400, 2, "hot", 2],s_biblio:[2200, 2, "edu", 10, 14],
 
 academie_B416B417:[4200,3,'edu',16,20],
 temple_B451:[3400,3,'rare',2],chateau_A149A148:[7500,4,'rare',3],
 palais_A152A153:[6000,4,'hot',3],grand_A261A262:[5800,3,'hot',3]};
const KTXT={soin:'Les maisons proches sont plus agréables, et les visiteurs restent plus longtemps.',com:'Vend aux habitants proches et rapporte de l’argent.',edu:'Les maisons proches sont plus agréables.',loi:'Loisirs : les maisons proches sont plus agréables.',arene:'Permet de défier les champions pour gagner des badges.',dojo:'Permet d’entraîner tes Pokémon.',labo:'Attire surtout des espèces que tu n’as pas.',port:'À poser au bord de l’eau. Des bateaux arrivent et rapportent de l’argent.',phare:'Attire des touristes, et des Pokémon Eau.',hot:'Accueille plus de visiteurs à la fois et plus de touristes.',gare:'Augmente l’argent des touristes.',radio:'Les Pokémon sauvages viennent bien plus souvent.',rare:'Attire des Pokémon rares.',ferme:'Rapporte de l’argent selon les cases de « Champ labouré » autour.',poste:'Les Pokémon sauvages viennent un peu plus souvent.',pension:'Donne un Pokébloc de temps en temps.',ligue:'La Ligue Pokémon : le dernier défi !'};
/* Aménagements : prix, étoile, rayon, beauté, part (%) de chaque difficulté compensée */
const AMG={feu:[120,0,7,1,{froid:30,sombre:25}],poele:[420,1,9,1,{froid:45}],sapinf:[700,2,10,5,{froid:40,sombre:30}],tentab:[900,2,9,2,{cendre:45,froid:35,chaud:25}],
 bocal:[60,0,5,1,{sombre:15}],lampebois:[110,0,6,1,{sombre:22}],lanternes:[280,1,9,3,{sombre:40}],
 palmier2:[150,0,6,3,{chaud:18}],voile:[240,0,7,1,{chaud:28,cendre:20}],bassin:[520,1,9,4,{chaud:42,cendre:30}],roseliere:[460,1,9,4,{chaud:34,cendre:34}],fontos:[950,2,10,5,{chaud:46,cendre:40}],oasis:[2800,3,15,6,{chaud:75,cendre:55}],
 jardin:[220,0,7,3,{cendre:25,chaud:15}],haie:[300,1,8,3,{cendre:32,chaud:20}],parc:[1100,2,12,6,{cendre:55,chaud:40,sombre:35}],
 pont:[500,0,13,3,{isole:40}],pontv:[500,0,13,3,{isole:40}],ponta:[950,2,16,5,{isole:55}],barque:[160,0,8,2,{isole:16}]};
/* objets courants qui aident aussi un peu : [rayon, effets] */
const HELP=[[/^port$/,18,{isole:45}],[/^phare/,14,{isole:28}],[/^(voilier|yacht|epave|bateau_)/,9,{isole:14}],[/^(centre2?|s_centreS)$/,9,{froid:20,chaud:20,cendre:20,sombre:20,isole:20}],[/^torche/,6,{froid:16,sombre:20}],[/^(brasero|grillades|barbecue)_/,6,{froid:24,sombre:18}],[/^(tente_c|caravane|van|minibus)/,6,{froid:14,cendre:16}],[/^fontaine/,7,{chaud:22,cendre:18}],[/^piscine/,7,{chaud:26}],[/^(lampe|reverb|spot)/,6,{sombre:16}],[/^lampionP$/,7,{sombre:24}],[/^(parasol|auvent|tonnelle|transat)/,5,{chaud:14}],[/^palmier/,4,{chaud:8}],[/^(massif|parterre|jardiniere)$/,5,{cendre:12}]];
const hzOf=(id,k)=>{if(AMG[id])return[AMG[id][4][k]||0,AMG[id][2]];for(const h of HELP)if(h[2][k]&&h[0].test(id))return[h[2][k],h[1]];return[0,0]};
/* difficulté de chaque carte : v(x) = points de confort perdus selon l'endroit */
const HAZ={1:{k:'sombre',ic:'🌫️',n:'Forêt sombre',t:'La forêt est sombre et humide. Plus on s’enfonce vers l’est, plus les habitants s’y sentent mal.',a:'Éclaire les maisons : lucioles, lanternes, feux de camp, parcs.',v:x=>5+13*x/95},
 2:{k:'isole',ic:'🏝️',n:'Isolement',t:'Les habitants des îles lointaines se sentent coupés du monde.',a:'Relie-les : ponts de pierre, port, phares et bateaux.',v:x=>5+17*x/95},
 3:{k:'froid',ic:'❄️',n:'Grand froid',t:'Le froid est de plus en plus fort vers l’est.',a:'Réchauffe les maisons : feux de camp, poêles, sapins illuminés, tentes.',v:x=>8+18*x/95},
 4:{k:'chaud',ic:'🔥',n:'Chaleur du désert',t:'La chaleur est de plus en plus forte vers l’est.',a:'Apporte de l’ombre et de l’eau : voiles, palmiers, bassins, parcs, oasis.',v:x=>9+20*x/95},
 5:{k:'cendre',ic:'🌋',n:'Cendres du volcan',t:'Le volcan crache des cendres. C’est au milieu de l’île, près de la lave, que c’est le pire.',a:'Filtre l’air : jardinières, haies, bassins, parcs végétalisés, tentes.',v:x=>8+20*Math.max(0,1-Math.abs(x-62)/45)}};
const HZ=()=>A()&&HAZ[C.ad.map||0]||null,hzGives=id=>{const h=HZ();return h?hzOf(id,h.k)[0]:0};
const HCAP=[70,85,100];
/* protection (0 à 1) d'un point : les aménagements s'ajoutent, un même objet répété compte moitié moins ; le maximum dépend du meilleur niveau */
let HSRC=[];function hzSrc(){const h=HZ();HSRC=[];if(!h)return;for(const o of OBJS){const[v,r]=hzOf(o.id,h.k);if(!v||OB[o.id].c==='bat'&&!o.ok)continue;const[x,y]=cen(o);HSRC.push({o,x,y,v:v*(1+.25*(o.l||0)),r:r+(o.l||0)})}HSRC.sort((a,b)=>b.v-a.v)}
function hzCov(x,y){let t=0,l=0;const n={},L=[];for(const s of HSRC)if(Math.hypot(s.x-x,s.y-y)<=s.r){const c=n[s.o.id]=(n[s.o.id]||0)+1;t+=s.v/2**(c-1);if(AMG[s.o.id])l=Math.max(l,s.o.l||0);if(c===1)L.push(OB[s.o.id].fr)}return[Math.min(t,HCAP[l])/100,L,l]}
/* étoile qui débloque (sur 10), quand elle n'est pas déduite du prix */
const STO={arene:0,boutique:0,dojo:1,port:1,labo2:2,ecole:2,cinema:3,centre2:4,gare:5,grandhotel:6,pagode:6,magasin:7,tourradio:8,stade:8,chateau_A149A148:9,s_chateauL:9,s_galaxie:8,s_tele:7,palais_A152A153:9,feu:0,oasis:5};
/* fiche d'un objet en aventure */
function AI_(id){const m=OB[id];if(m.ad)return m.ad;const ar=m.w*m.h;let r;
 if(AMG[id]){const v=AMG[id];r={c:v[0],st:v[1],k:'amg',v:0,r:v[2],b:v[3]}}
 else if(m.c==='bat'&&SV[id]){const v=SV[id];r={c:v[0],st:v[1],k:v[2],v:v[3]||0,r:v[4]||0}}
 else if(m.c==='bat'&&m.s==='t'){const cap=Math.round(ar/1500);r={c:Math.round(cap*14)*10,st:cap<26?2:cap<34?3:4,k:'mais',v:cap}}
 else if(m.c==='bat'){const cap=ar<17500?4:ar<25000?6:ar<33000?8:10;r={c:cap*100,st:cap<6?0:cap<8?1:cap<10?2:3,k:'mais',v:cap}}
 else if(BOAT.has(id)){const P={voilier:[600,1,14],epave:[900,2,20],yacht1:[1500,2,32],yacht2:[1800,3,38],yacht3:[2200,4,45]}[id]||(p=>[Math.round(p*80)*10,p>1.5?3:p>.9?2:1,Math.round(p*20)])(clamp(ar/13000,.5,2.4));r={c:P[0],st:P[1],k:'bateau',v:P[2],b:3}}
 else{const c=Math.max(10,Math.round(ar/90)*10);r={c,st:c<150?0:c<300?1:c<500?2:3,k:'deco',v:0,b:clamp(Math.round(Math.sqrt(ar)/22),1,6)}}
 if(id.startsWith('falaise'))r={c:900,st:3,k:'deco',v:0,b:6};
 r.st=STO[id]??(m.c==='dec'||m.c==='nat'?Math.round((m.c==='nat'?.6:1)*[210,310,370,470,640,850,990,1370,1790].filter(q=>r.c>q).length):r.st?2*r.st-1+(r.c>(m.c==='bat'?[0,1000,2000,4000,5500,1e9]:[0,220,390,800,1e9,1e9])[Math.min(5,r.st)]?1:0):0);r.st=Math.min(9,r.st);
 if(id.startsWith('ligue'))r={c:500,st:10,k:'deco',v:0,b:6};
 return m.ad=r}
const SOLP={herbe:0,herbe2:2,herbe3:2,prairie:2,sable:3,terre:3,plage:3,champ:6,fleuri:8,lagon:20,lagon2:20,ponton:12,colline:40,lave:40,neige:8,glace:8};
const solPrice=id=>id==='ponton'?12*MB('pont'):SOLP[id]??5;
const price=id=>{const a=AI_(id);let p=a.c;if(PONT.has(id))p*=MB('pont');if(OB[id].c==='bat')p*=(1-Math.min(.1,.01*tyN(['sol','roche','acier'])))*MB('bat');return Math.round(p/10)*10};
/* ---------- terrain de la presqu'île ---------- */
/* Cartes de départ. land : terre ou mer ; g : sol de base ; beach : largeur de plage ; P : [sol, x, y, rayon x, rayon y] ; V : végétation [sol, objets, essais, chance au départ] ; B : bonus */
const coast=(x,y,s)=>x>4.5+((y-30)/30)**2*13+Math.sin(y*.35+s)*1.2+Math.sin(y*.17+s*2)*1.4;
const el=(x,y,L)=>L.some(e=>((x-e[0])/e[2])**2+((y-e[1])/e[3])**2<1);
const ARCH=[[18,30,14.5,12.5],[37,21,7.4,8.4],[36.5,43,7.4,6.6],[51,31,7,11.5],[63,14,7,8.4],[63,46,7.4,8.6],[74,30,6.4,10.5],[88,28,9.6,14],[84,53,8,5.4],[83,6,7,4.6],[47,7,4,3],[8,8,3.6,2.6],[22,53,4,2.8],[48,53,4,3]];
const MAPS=[
 {n:'Presqu’île',city:'Cap Pikachu',ic:'🌊',dif:'Facile',m:3000,p:[25,133,16],g:'herbe',beach:1,road:'carrelage',d:'La mer à l’ouest, les terres à l’est. L’équilibre parfait pour débuter.',bt:'Aucun bonus, aucun piège.',B:{},
  land:(x,y,s)=>{const n=(x,a)=>Math.sin(x*.42+s*a)*1.1+Math.sin(x*.19+s*2.1*a)*1.3,k=clamp((x-28)/22,0,1),cy=30.5+k*2.6*Math.sin(x*.13+s);let hh=x<4?-1:14*Math.sqrt(clamp((x-3.2)/9,0,1));hh+=Math.max(0,x-33)*.36;hh+=(y<cy?n(x,1.3):n(x+40,.7))*clamp((x-6)/8,0,1);return Math.abs(y-cy)<hh||el(x,y,[[9,6,3.8,2.6],[20,54,3.4,2.4]])},
  P:[['lagon',53,24,4.4,2.7],['lagon',76,40,5,3],['colline',91,9,6,5],['colline',90,52,6.5,5],['colline',67,18,4,2.6]],V:[['plage',['palmierP'],130],['herbe',['pin1','arbreP','pin2','sapinP','arbre2','rocher1'],700]]},
 {n:'Grande forêt',city:'Bourg-Forêt',ic:'🌲',dif:'Facile',m:2600,p:[10,43,163],g:'herbe',beach:1,road:'sentier',d:'Beaucoup de terrain, mais couvert d’arbres. Chaque arbre enlevé rapporte un peu d’argent.',bt:'Décors 25 % plus beaux. Attire les Plante et les Insecte.',B:{dec:1.25,hab:{plante:7,insecte:7}},
  land:(x,y,s)=>coast(x,y,s),P:[['lagon',38,14,5,3],['lagon',55,46,6,3.4],['lagon',72,16,4.6,3],['colline',88,54,8,4],['herbe3',50,28,9,6],['herbe3',80,40,8,5],['fleuri',36,40,4,3]],V:[['plage',['palmierP'],90],['herbe',['arbreP','arbreP','pin1','pin2','sapinP','arbre2','arbre7','grandarbre','souche','sapin2'],2600],['herbe3',['pin1','arbre7','arbre2'],500]],max:330,near:.12},
 {n:'Archipel',city:'Archipel Carapuce',ic:'🏝️',dif:'Moyen',m:3800,p:[7,278,129],g:'herbe',beach:1,road:'carrelage',d:'Des îles à relier avec des pontons. Moins de terre, mais la mer rapporte gros.',bt:'Mer +60 %, pontons à moitié prix. Attire les Eau.',pk:.75,B:{mer:1.6,pont:.5,hab:{eau:8,vol:3}},
  land:(x,y,s)=>el(x+Math.sin(y*.5+s)*.5,y+Math.sin(x*.4+s)*.5,ARCH),P:[['lagon',63,14,2.8,2]],V:[['plage',['palmierP'],420],['herbe',['palmierP','arbreP','rocher1'],900]]},
 {n:'Val enneigé',city:'Val Givré',ic:'❄️',dif:'Moyen',m:3200,p:[220,361,215],g:'neige',beach:0,road:'dalles',d:'Une côte glacée, des lacs gelés et des montagnes. Il neige toujours.',bt:'Touristes +35 % (sports d’hiver), fermes −50 %. Attire les Glace.',B:{tou:1.35,fer:.5,hab:{glace:10,acier:3}},snow:1,
  land:(x,y,s)=>coast(x,y,s)&&!el(x,y,[[46,-2,16,9]]),P:[['glace',50,19,5.4,3],['glace',66,45,6,3.4],['glace',30,46,4,2.6],['colline',42,53,10,4],['colline',68,9,7,5],['colline',91,8,6,5],['colline',90,53,7,5],['colline',74,20,3.6,2.6]],V:[['neige',['sapin4','sapin4','givre','givre','rocher3','cristaux'],800]]},
 {n:'Grand désert',city:'Oasis Sabelette',ic:'🏜️',dif:'Difficile',m:2500,p:[27,331,104],g:'plage',beach:0,road:'dalles',d:'Du sable à perte de vue et deux oasis. Peu d’arbres : le confort se mérite.',bt:'Commerces +40 % (route des caravanes), fermes −50 %. Attire les Sol, Roche et Feu.',B:{com:1.4,fer:.5,hab:{sol:9,roche:5,feu:4}},
  land:(x,y,s)=>coast(x,y,s),P:[['herbe',37,19,6.6,5],['lagon',37,19,3.8,2.3],['herbe',61,43,7.4,5.4],['lagon',61,43,4.4,2.7],['colline',50,8,9,4],['colline',46,53,9,4],['colline',73,15,5,3.4],['colline',91,8,6,5],['colline',91,53,6,5]],V:[['herbe',['palmierP'],160],['plage',['cactus','cactus2','cactus','rocher3','arbremort','fossile','rocher1'],520]]},
 {n:'Île du volcan',city:'Port-Volcan',ic:'🌋',dif:'Difficile',m:3000,p:[4,218,74],g:'herbe',beach:1,road:'pierre',d:'Une grande île en pleine mer, avec des lacs de lave au milieu. Le terrain plat est rare.',bt:'Bâtiments 12 % moins chers (pierre volcanique). Attire les Feu et les Dragon.',B:{bat:.88,hab:{feu:9,dragon:3,roche:4}},
  land:(x,y,s)=>el(x,y+Math.sin(x*.2+s)*1.3,[[50,30,47,25.5],[88,29,9,13]])||el(x,y,[[7,7,3.4,2.4]]),P:[['prairie',60,28,17,16],['lave',55,19,6,3.4],['lave',67,42,5.4,3],['lave',71,20,4,2.6],['colline',58,10,7,3],['colline',49,45,5,3.4],['colline',74,46,4,2.6]],V:[['plage',['palmierP'],170],['prairie',['rocher1','rocher3','arbremort','arbremort2','souche'],320],['herbe',['pin2','arbreP','rocher1','sapinP','pin1'],420]]}];
const MP=()=>MAPS[C&&C.ad&&C.ad.map||0],MB=k=>(A()&&MP().B[k])||1;
function advBase(seed,map=0){const M=MAPS[map],W=ADW,H=ADH,L=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M.land(x,y,seed))L[y*W+x]=1;
 // côte adoucie : pas de pointe d'une seule case
 const at=(T,x,y,o)=>x<0||y<0||x>=W||y>=H?o:T[y*W+x];
 for(let k=0;k<4;k++){const Q=L.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=Q[y*W+x],l=at(Q,x-1,y,v),r=at(Q,x+1,y,v),u=at(Q,x,y-1,v),d=at(Q,x,y+1,v);if(l!==v&&r!==v||u!==v&&d!==v)L[y*W+x]=1-v}}
 const gr=new Array(W*H),G=SI[M.g];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=SI.eau;if(L[y*W+x]){s=G;let sea=9;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(!at(L,x+a,y+b,1))sea=Math.min(sea,a*a+b*b);if(M.beach&&sea<=5.5)s=SI.plage;else if(sea>=5)for(const p of M.P)if(((x-p[1])/p[3])**2+((y-p[2])/p[4])**2<1)s=SI[p[0]]}gr[y*W+x]=s}
 for(const v of[...new Set(M.P.map(p=>SI[p[0]])),SI.plage])if(v!==G)for(let k=0;k<3;k++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,N=[i-1,i+1,i-W,i+W];if(gr[i]===v&&(gr[i-1]!==v&&gr[i+1]!==v||gr[i-W]!==v&&gr[i+W]!==v)&&!N.some(q=>gr[q]===SI.eau))gr[i]=gr[N.find(q=>gr[q]!==v)]}
 return gr}
function advCity(name,map=0){const M=MAPS[map],seed=Math.random()*6,gr=advBase(seed,map),d={};for(const n of M.p)d[n]=1;const c={name:name||M.city,W:ADW,H:ADH,g:'',o:[],p:[],h:[],night:0,snow:M.snow||0,ad:{seed,map,m:M.m,sp:0,st:0,bd:0,v10:1,v100:1,v11:1,d,tr:{},wt:{},req:[],step:0,pop:0,t:0,last:Date.now(),won:0,bt:40,pt:120}};
 for(let x=12;x<30;x++)gr[31*ADW+x]=SI[M.road];c.g=enc(gr);
 const occ={},free=(x,y,w,h)=>{for(let b=y-h+1;b<=y;b++)for(let a=x;a<x+w;a++)if(occ[a+','+b])return false;return true},put=(id,x,y)=>{const m=OB[id];if(!free(x,y,m.fw,m.fh))return;for(let b=y-m.fh+1;b<=y;b++)for(let a=x;a<x+m.fw;a++)occ[a+','+b]=1;c.o.push([id,x,y])};
 put('centre',13,30);put('lampeP',21,30);put('banc',22,33);
 for(const[s,T,n]of M.V)for(let k=0;k<n&&c.o.length<(M.max||230);k++){const x=1+ri(ADW-4),y=3+ri(ADH-5);if(x<31&&s!=='plage'&&!(Math.random()<(M.near||.05)&&Math.abs(y-31)>6))continue;if(M.g==='plage'&&x<31&&!(Math.random()<.08&&Math.abs(y-31)>6))continue;if(M.beach&&s==='plage'){if(gr[y*ADW+x+1]===SI.plage&&[0,1,2].every(q=>gr[y*ADW+x+q]!==SI.eau)&&free(x-1,y+1,5,3))put(T[ri(T.length)],x,y);continue}let ok=true;for(let b=y-1;b<=y+1&&ok;b++)for(let a=x-1;a<=x+3;a++)if(gr[b*ADW+a]!==SI[s]){ok=false;break}if(ok&&free(x-1,y+1,5,3))put(T[ri(T.length)],x,y)}
 const wt=M.p.map((n,k)=>[n,[17,20,24][k],[32,32,33][k]]);
 for(const q of wt)if(WATER_ONLY.has(q[0]))lp:for(let x=3;x<30;x++)for(let y=26;y<36;y++)if(gr[y*ADW+x-1]===SI.eau&&gr[y*ADW+x]===SI.eau&&gr[y*ADW+x+1]!==SI.eau){q[1]=x-1;q[2]=y;break lp}
 c.p=wt;return c}
/* ---------- calculs de la ville ---------- */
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
let AST={},aDirty=1,CIT=[],BOATS=[];
const tyCache={};function tyN(L){return AST.ty?L.reduce((t,k)=>t+(AST.ty[k]||0),0):0}
const cen=o=>{const m=OB[o.id];return[o.x+m.fw/2,o.y-m.fh/2+.5]};
/* cases qui touchent un bâtiment par un côté */
function ring(id,x,y){const m=OB[id],L=[],x1=x+m.fw-1,y0=y-m.fh+1,add=(a,b)=>{if(a>=0&&b>=0&&a<MW&&b<MH)L.push(b*MW+a)};for(let a=x;a<=x1;a++){add(a,y+1);add(a,y0-1)}for(let b=y0;b<=y;b++){add(x-1,b);add(x1+1,b)}return L}
function advCalc(){const a=C.ad,R={n:0,pop:0,cap:0,com:0,tax:0,tou:0,mer:0,fer:0,conf:0,kind:{},ty:{},hot:0};aDirty=0;
 const sp=new Set(PK.map(p=>p.n));R.esp=sp.size;for(const n of sp){const d=DEX[n];R.ty[d[1]]=(R.ty[d[1]]||0)+1;if(d[2])R.ty[d[2]]=(R.ty[d[2]]||0)+1}AST.ty=R.ty;
 // routes reliées à un Centre Pokémon
 const rc=new Uint8Array(MW*MH),q=[],BU=new Uint8Array(MW*MH);for(const o of OBJS)if(OB[o.id].c==='bat'){const f=foot(o);for(let y=Math.max(0,f.y0);y<=f.y1;y++)for(let x=f.x0;x<=f.x1;x++)BU[y*MW+x]=1}
 const RD=i=>(ROAD.has(GR[i])||BRM.has(i))&&!BU[i];for(const o of OBJS)if(AI_(o.id).k==='soin'&&(!o.r||o.u))for(const j of ring(o.id,o.x,o.y))if(RD(j)&&!rc[j]){rc[j]=1;q.push(j)}
 while(q.length){const i=q.pop(),x=i%MW,y=(i/MW)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=MW||Y>=MH)continue;const j=Y*MW+X;if(!rc[j]&&RD(j)){rc[j]=1;q.push(j)}}}
 RCM=rc;const B=[],D=[];for(const o of OBJS){const i=AI_(o.id);if(OB[o.id].c==='bat'){o.lk=i.k==='soin'||ring(o.id,o.x,o.y).some(j=>rc[j]);o.ok=o.lk&&(!o.r||!!o.u)
   B.push(o);if(o.ok)(R.kind[i.k]=R.kind[i.k]||[]).push(o)}else{D.push(o);if(i.k==='bateau')R.mer+=i.v}}
 VL=null;hzSrc();const HH=HZ();let hs=0,hn=0;
 const lv=o=>1+.5*(o.l||0),near=(k,x,y)=>{let b=0;for(const s of R.kind[k]||[]){const[u,v]=cen(s),i=AI_(s.id);if(Math.hypot(u-x,v-y)<=i.r)b=Math.max(b,i.v*(k==='com'?1:1+.15*(s.l||0)))}return b};
 const bt=1+Math.min(.3,.02*tyN(['plante','insecte'])),gb=Math.min(8,.6*tyN(['neutre','fee']));let cs=0,nh=0;
 for(const o of B){const i=AI_(o.id);if(i.k!=='mais')continue;nh++;const T=TRT[o.id],tr=o.ok?traitOf(o.id,...cen(o),o):null;o.tr=tr;const te=(e)=>tr?(tr.p&&T[1]===e?TRV.mais[e][0]:0)+(tr.m&&T[3]===e?TRV.mais[e][1]:0):0,cap=Math.max(1,Math.round(i.v*lv(o)*(1+te('h'))));o.cp=cap;o.tx=te('t');R.cap+=cap;o.cf=0;o.rs=0;if(!o.ok)continue;const[x,y]=cen(o),W=[['Base',35]];if(tr&&tr.p&&T[1]==='c')W.push([VOI[T[0]][0]+' Aime : '+trName(o.id),TRV.mais.c[0]]);if(tr&&tr.m&&T[3]==='c')W.push([VOI[T[2]][0]+' N’aime pas : '+trName(o.id,1),TRV.mais.c[1]]);
  const s=near('soin',x,y);if(s)W.push(['Centre Pokémon proche',Math.round(s)]);if(near('com',x,y))W.push(['Boutique proche',12]);const e=near('edu',x,y);if(e)W.push(['École ou jardin',Math.round(e)]);const l=near('loi',x,y);if(l)W.push(['Loisirs',Math.round(l)]);
  let b=0;const ct={};for(const d of D){const[u,v]=cen(d);if(Math.abs(u-x)>8||Math.abs(v-y)>8)continue;const n=ct[d.id]=(ct[d.id]||0)+1;b+=(AI_(d.id).b||1)*(n===1?1:n===2?.5:.2)}b=Math.min(25,Math.round(b*1.15*bt*MB('dec')));if(b)W.push(['Nature et décor autour',b]);
  let sea=0;for(let yy=Math.floor(y)-6;yy<=y+6&&!sea;yy++)for(let xx=Math.floor(x)-7;xx<=x+7;xx++)if(xx>=0&&yy>=0&&xx<MW&&yy<MH&&WAT.has(GR[yy*MW+xx])){sea=8;break}if(sea)W.push(['Vue sur l’eau',8]);if(gb>=1)W.push(['Pokémon Normal et Fée',Math.round(gb)]);
  o.hz=0;if(HH){const[c,L]=hzCov(x,y),z=HH.v(x*95/(MW-1));o.hz=Math.round(z*(1-c));o.hc=Math.round(c*100);o.hl=L;hs+=c;hn++;if(o.hz)W.push([HH.ic+' '+HH.n+(c?` (compensé à ${o.hc} %)`:''),-o.hz])}
  o.why=W;o.cf=clamp(W.reduce((t,w)=>t+w[1],0),0,100);o.rs=Math.round(cap*Math.min(1,o.cf/85));R.pop+=o.rs;cs+=o.cf;R.n++}
 R.cov=hn?Math.round(hs/hn*100):0;R.houses=nh;R.conf=R.n?Math.round(cs/R.n):0;
 const fill=R.pop?Math.min(1,(a.pop||0)/R.pop):0;
 for(const o of R.kind.com||[]){const[x,y]=cen(o),i=AI_(o.id);let c=0;for(const h of B)if(h.rs){const[u,v]=cen(h);if(Math.hypot(u-x,v-y)<=i.r)c+=h.rs}o.cl=Math.round(Math.min(i.v*lv(o),c)*fill);const tr=o.tr=traitOf(o.id,x,y,o);o.tx=tr?(tr.p?TRV.com.t[0]:0)+(tr.m?TRV.com.t[1]:0):0;R.com+=o.cl*2*(1+o.tx)}
 R.com*=1+Math.min(.3,.02*tyN(['foudre']));for(const o of R.kind.hot||[])R.hot+=AI_(o.id).v*(1+.5*(o.l||0));
 R.tax=(a.pop||0)*5;for(const o of B)if(o.rs&&o.tx)R.tax+=o.rs*fill*5*o.tx;R.tou=R.esp*4*(1+.15*Math.min(12,R.hot))*(1+.25*Math.min(2,(R.kind.gare||[]).length));for(const o of R.kind.phare||[])R.mer+=AI_(o.id).v*lv(o);R.mer+=(R.kind.port||[]).length*40;R.mer*=1+Math.min(.4,.03*tyN(['eau']));
 for(const o of R.kind.ferme||[]){const[x,y]=cen(o);let n=0;for(let yy=Math.floor(y)-8;yy<=y+8;yy++)for(let xx=Math.floor(x)-8;xx<=x+8;xx++)if(xx>=0&&yy>=0&&xx<MW&&yy<MH&&GR[yy*MW+xx]===SI.champ)n++;o.ch=Math.min(Math.round(40*lv(o)),n);const mf=MP().B.fer||1;o.fm=mf<1?mf+(1-mf)*hzCov(x,y)[0]:1;R.fer+=o.ch*2*o.fm}
 R.com*=MB('com');R.tou*=MB('tou');R.mer*=MB('mer');R.inc=R.com+R.tax+R.tou+R.mer+R.fer;AST=R;return R}
/* ---------- étoiles ---------- */
/* Une étoile par champion (8), la 9e contre le Conseil 4, la 10e contre le Maître. Ce que la ville doit avoir avant chaque défi : */
const STAR=[{pop:16,esp:6,b:['boutique','arene']},{pop:35,esp:10,b:['port']},{pop:65,esp:15,b:['ecole']},{pop:105,esp:20,conf:60,b:[]},{pop:160,esp:26,conf:65,b:[]},{pop:230,esp:32,conf:65,b:['gare']},{pop:310,esp:39,conf:70,b:[]},{pop:400,esp:46,conf:72,b:[]},{pop:500,esp:52,conf:75,b:['tourradio','stade']},{pop:600,esp:60,conf:75,b:['stade']}];
const RANK=['Hameau','Petit village','Village','Gros village','Bourg','Petite ville','Ville','Grande ville','Métropole','Cité de la Ligue','Cité légendaire'];
/* bâtiments qui comptent aussi pour une condition */
const ALT={boutique:'s_boutiqueS',ecole:'s_ecoleS'};
const foe=()=>C.ad.st<8?GYM[C.ad.st][0]:C.ad.st===8?'le Conseil 4':'le Maître '+LIG[4][0];
function starReq(){const r0=STAR[C.ad.st];if(!r0)return[];const r={...r0,pop:Math.round(r0.pop*(C.ad.pk??MP().pk??1))};const L=[['👥 '+r.pop+' habitants',Math.floor(C.ad.pop),r.pop],['📖 '+r.esp+' espèces dans la ville',AST.esp||0,r.esp]];if(r.conf)L.push(['😊 Confort moyen de '+r.conf+' %',AST.conf||0,r.conf]);for(const b of r.b)L.push(['🏗️ '+OB[b].fr,OBJS.some(o=>(o.id===b||o.id===ALT[b])&&o.ok)?1:0,1]);return L}
const ready=()=>starReq().every(r=>r[1]>=r[2]);
const reqHtml=()=>starReq().map(l=>`<div class="${l[1]>=l[2]?'ok':''}">${l[1]>=l[2]?'✅':'⬜'} ${l[0]}${l[2]>1&&l[1]<l[2]?` <small>(${l[1]})</small>`:''}</div>`).join('');
/* nouvelle étoile, juste après une victoire */
function starUp(msg=''){const a=C.ad,z0=bound();a.st++;a.fp=(a.fp||0)+1;const g=600*a.st+400;a.m+=g;S.sbloc++;S.bloc+=2;sfx('new');aDirty=1;ui();save();hud();
 const nl=k=>OBL.filter(o=>!HID.has(o.id)&&(k==='bat'?o.c==='bat':k==='amg'?o.c==='amg':o.c==='dec'||o.c==='nat')&&AI_(o.id).st===a.st),B=nl('bat'),G=nl('amg'),D=nl('dec'),im=[...B,...G,...D].sort((p,q)=>q.w*q.h-p.w*p.h).slice(0,6);
 modal(`<h2>${'⭐'.repeat(a.st)} ${a.st}${a.st>1?'e':'re'} étoile !</h2>${msg}<p><b>${C.name}</b> devient : <b>${RANK[a.st]}</b>. 🎁 ${fmtM(g)}, 2 Pokéblocs et 1 Super Pokébloc.</p><p>🗺️ <b>Une parcelle gratuite</b> 🎁, et tu peux maintenant acheter jusqu’à <b>${2+a.st}</b> parcelles du départ. Clique sur un terrain sombre avec un panneau 🪧.</p>${im.length?`<h3>🔓 Débloqué</h3><div class="hzl">${im.map(o=>`<div><canvas width="96" height="64" data-hz="${o.id}"></canvas><br><b>${o.fr}</b></div>`).join('')}</div>`:''}<p>🏠 Bâtiments : ${B.slice(0,14).map(o=>o.fr).join(', ')||'aucun'}${B.length>14?`, et ${B.length-14} autres`:''}.${G.length?`<br>🛡️ Aménagements : ${G.map(o=>o.fr).join(', ')}.`:''}${Object.values(TER).filter(t=>t[2]===a.st).map(t=>`<br>⛏️ Chantier : <b>${t[0]} ${t[1]}</b>. ${t[4]}`).join('')}${D.length?`<br>🌳 Décors et nature : ${D.length} nouveau${D.length>1?'x':''}.`:''}</p>${a.st>4&&a.st<8&&!OBJS.some(o=>o.id==='stade')?`<p>💡 <b>Garde de la place</b> pour le Stade de la Ligue : ${OB.stade.fw} cases sur ${OB.stade.fh}, le long d’une route.</p>`:''}${a.st===8?'<p>🏆 <b>Construis le Stade Pokémon pour défier la Ligue !</b></p>':''}<div class="row"><button class="b g" data-d="close">Super !</button></div>`);thumbs()}
function thumbs(){document.querySelectorAll('[data-hz]').forEach(c=>{const m=OB[c.dataset.hz],x=c.getContext('2d'),s=Math.min(94/m.w,62/m.h,1.5);x.imageSmoothingEnabled=false;x.drawImage(IO,m.x,m.y,m.w,m.h,48-m.w*s/2,63-m.h*s,m.w*s,m.h*s)})}
/* anciennes aventures (5 étoiles) : une étoile par badge ; le terrain déjà ouvert reste ouvert, et les bâtiments sont reliés */
function adv10(){const a=C.ad;if(a.v10)return;a.v10=1;if(a.t>0||a.st>0){a.z0=[30,44,57,69,79,96][Math.min(5,a.st)];a.st=a.won?10:a.bd}rebuildOcc();advCalc();for(const o of OBJS)if(OB[o.id].c==='bat'&&o.ok)advLink(o)}
/* V00.10 : l'arène est plus grande ; si elle touche ses voisins ou la route, elle va à la place libre la plus proche */
function adv100(){const a=C.ad;if(a.v100)return;a.v100=1;const m0=a.m;a.m=1e9;for(const o of OBJS.filter(o=>o.id==='arene')){OBJS.splice(OBJS.indexOf(o),1);rebuildOcc();advCalc();const onR=(x,y)=>{const m=OB.arene;for(let b=y-m.fh+1;b<=y;b++)for(let a=x;a<x+m.fw;a++)if(ROAD.has(GR[b*MW+a]))return true;return false};if(advWhy('arene',o.x,o.y)||onR(o.x,o.y)){let b=null;for(let y=3;y<MH;y++)for(let x=0;x<bound();x++){const d=Math.hypot(x-o.x,y-o.y);if((!b||d<b[0])&&!advWhy('arene',x,y)&&!onR(x,y)&&linkPath('arene',x,y))b=[d,x,y]}if(b){o.x=b[1];o.y=b[2]}}OBJS.push(o);rebuildOcc();advLink(o)}a.m=m0}
/* V00.11 : le chemin doit toucher le bâtiment. Dans une ville d'avant, on comble la case qui manque */
function adv11(){const a=C.ad;if(a.v11)return;a.v11=1;rebuildOcc();for(const o of OBJS){if(OB[o.id].c!=='bat')continue;const R=ring(o.id,o.x,o.y);if(R.some(j=>ROAD.has(GR[j])||BRM.has(j)))continue;const f=foot(o);for(const j of R){const x=j%MW,y=(j/MW)|0,u=x<f.x0?-1:x>f.x1?1:0,v=y<f.y0?-1:y>f.y1?1:0,X=x+u,Y=y+v,k=Y*MW+X;if(X<0||Y<0||X>=MW||Y>=MH||!ROAD.has(GR[k])||OCC[j]||WAT.has(GR[j])||GR[j]===SI.colline||GR[j]===SI.lave)continue;GR[j]=GR[k]===SI.ponton?SI[MP().road]:GR[k];groundAround(x,y,x,y);break}}}
/* ---------- chemin vers la route (sert seulement à réparer les anciennes villes) ---------- */
let RCM=null;
function linkPath(id,x,y){if(!RCM||RCM.length!==MW*MH)advCalc();const m=OB[id],x1=x+m.fw-1,y0=y-m.fh+1,ins=(a,b)=>a>=x&&a<=x1&&b>=y0&&b<=y,road=i=>RCM[i]===1,fre=(a,b)=>{if(!own(a,b)||ins(a,b))return false;const i=b*MW+a;return road(i)||!OCC[i]&&!BRM.has(i)&&!WAT.has(GR[i])&&GR[i]!==SI.colline&&GR[i]!==SI.lave};
 const run=(S,max)=>{const P=new Map(),Q=[];for(const[a,b]of S)if(fre(a,b)){P.set(b*MW+a,-1);Q.push([a,b,0])}for(let k=0;k<Q.length;k++){const[a,b,d]=Q[k],i=b*MW+a;if(road(i)){const L=[];let j=P.get(i);while(j>=0){L.push(j);j=P.get(j)}return{L,to:i}}if(d>=max)continue;for(const[u,v]of[[0,1],[0,-1],[1,0],[-1,0]]){const A=a+u,B=b+v,j=B*MW+A;if(!P.has(j)&&fre(A,B)){P.set(j,i);Q.push([A,B,d+1])}}}return null};
 const T=[];for(let a=x;a<=x1;a++){T.push([a,y+1]);T.push([a,y0-1])}for(let b=y0;b<=y;b++){T.push([x-1,b]);T.push([x1+1,b])}
 const near=run(T,9);if(!near)return null;return run([[x+(m.fw>>1),y+1]],near.L.length+4)||near}
function advLink(o){const m=OB[o.id];if(m.c!=='bat'||AI_(o.id).k==='soin')return;advCalc();const r=linkPath(o.id,o.x,o.y);if(!r||!r.L.length)return;const s=ROAD.has(GR[r.to])&&GR[r.to]!==SI.ponton?GR[r.to]:SI[MP().road];let a=MW,b=MH,c=0,d=0;for(const i of r.L){GR[i]=s;const x=i%MW,y=(i/MW)|0;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}groundAround(a,b,c,d);aDirty=1}
/* ---------- demandes des habitants ---------- */
const GRP={fleurs:['fleurs',/^(fleurs|parterre|massif|jardin)/],arbres:['arbres',/^(arbre|pin|sapin|palmier|cerisier|saule|grandarbre|givre)/],lampes:['lampadaires',/^(lampe(?!bois)|reverb|torche)/],bancs:['bancs',/^banc/],fontaines:['fontaines',/^fontaine/],barrieres:['barrières',/^(barriere|cloture|haie_)/],statues:['statues',/^(statue|dracau|stelix|sculpture|totem|ligue)/],etals:['étals',/^(stand|etal|marchand|glacier)/]};
const TUTO=[{k:'mais',n:3,t:'Pose 3 maisons touchées par la route du Centre',g:500},{k:'bat',a:'boutique',n:1,t:'Construis une Boutique Pokémon près des maisons',g:400},{k:'wel',n:2,rel:1,t:'Accueille 2 Pokémon sauvages (bulle ❗)',g:300,p:2},{k:'deco',n:6,rel:1,t:'Embellis la ville : 6 fleurs, arbres ou décors',g:400},{k:'pop',n:16,t:'Fais venir 16 habitants',g:500,p:1},{k:'fer',n:12,t:'Pose une ferme et 12 cases de « Champ labouré » autour',g:600},{k:'bat',a:'arene',n:1,t:'Construis l’Arène : c’est là que tu combats les champions',g:900,p:1}];
const cnt=f=>OBJS.reduce((t,o)=>t+(f(o)?1:0),0);
function reqNow(r){switch(r.k){case'mais':return AST.n||0;case'bat':return cnt(o=>o.id===r.a&&o.ok);case'wel':return C.ad.nw||0;case'ty':return C.ad.wt[r.a]||0;case'deco':return cnt(o=>OB[o.id].c!=='bat');case'grp':return cnt(o=>GRP[r.a][1].test(o.id));case'pop':return Math.floor(C.ad.pop);case'fer':return(AST.kind&&AST.kind.ferme||[]).reduce((m,o)=>Math.max(m,o.ch||0),0);case'sol':return GR.reduce((t,s)=>t+(s===SI[r.a]?1:0),0);case'conf':return AST.conf||0;case'ph':return S.st.photos;case'boat':return cnt(o=>BOAT.has(o.id));case'cov':return AST.cov||0;case'amg':return cnt(o=>OB[o.id].c==='amg');case'up':return cnt(o=>o.l>0)}return 0}
function reqNew(){const a=C.ad,st=a.st,L=[],used=new Set(a.req.map(r=>r.k+(r.a||'')+(r.c||'')));const add=(w,r)=>{if(!used.has(r.k+(r.a||'')))L.push([w,r])};
 const tys=['plante','eau','feu','insecte','foudre','vol','neutre','sol','roche','psy','poison','glace','combat','spectre'];for(const t of tys)if((HABW[t]||0)>.5||Math.random()<.25)add(1.2,{k:'ty',a:t,n:1,rel:1,t:`J’aimerais voir un Pokémon ${TYN[t]} en ville !`,p:1});
 for(const g in GRP){const n={fleurs:5,arbres:4,lampes:3,bancs:2,fontaines:1,barrieres:6,statues:1,etals:2}[g];add(1,{k:'grp',a:g,n,rel:1,t:`Il manque ${n>1?n+' ':'une '}${n>1?GRP[g][0]:GRP[g][0].replace(/s$/,'')} dans la ville.`})}
 add(1,{k:'sol',a:'fleuri',n:10,rel:1,t:'Un pré fleuri de 10 cases, ce serait joli.'});add(.8,{k:'sol',a:'ponton',n:6,rel:1,t:'Construis un ponton de 6 cases sur la mer.'});add(.6,{k:'ph',n:1,rel:1,t:'Prends une photo de la ville !',p:1});
 if(HZ()&&(AST.cov||0)<80){const n=Math.min(85,(AST.cov||0)+15);add(2,{k:'cov',n,t:`${HZ().ic} ${HZ().n} : on voudrait une protection moyenne de ${n} %.`})}
 if(st>=1){add(1,{k:'conf',n:Math.min(92,(AST.conf||50)+5),t:`On voudrait un confort moyen de ${Math.min(92,(AST.conf||50)+5)} %.`});add(.8,{k:'boat',n:1,rel:1,t:'Un nouveau bateau dans la baie, ça ferait rêver.'});add(1,{k:'up',n:1,rel:1,t:'Améliore un bâtiment (outil 🔎 Infos).'})}
 const bs=OBL.filter(o=>o.c==='bat'&&!HID.has(o.id)&&!UNI[o.id]&&SV[o.id]&&AI_(o.id).st<=st&&o.id!=='stade'&&!OBJS.some(q=>q.id===o.id));if(bs.length){const b=bs[ri(bs.length)];add(2.5,{k:'bat',a:b.id,n:1,t:`Les habitants demandent : ${b.fr}.`,g:Math.round(AI_(b.id).c*.35/10)*10})}
 let s=L.reduce((t,l)=>t+l[0],0)*Math.random();for(const[w,r]of L){s-=w;if(s<=0)return r}return null}
function reqAdd(r){r={...r};if(r.rel)r.b=reqNow(r);else r.b=0;r.g=r.g||Math.round((160+C.ad.st*85)*rnd(.9,1.2)/10)*10;C.ad.req.push(r)}
function reqTick(){const a=C.ad;for(const r of a.req.slice()){if(reqNow(r)-r.b>=r.n){a.req.splice(a.req.indexOf(r),1);a.m+=r.g;if(r.p)S.bloc+=r.p;if(r.tu)a.step++;a.rq=(a.rq||0)+1;toast(`✅ ${r.t} → +${fmtM(r.g)}${r.p?` et ${r.p} 🍬`:''}`);sfx('new');save();ui()}}
 if(a.step<TUTO.length&&!a.req.some(r=>r.tu))reqAdd({...TUTO[a.step],tu:1});
 if(a.step>=2&&!a.cvd&&HZ()){a.cvd=1;reqAdd({k:'amg',n:2,rel:1,t:`${HZ().ic} ${HZ().n} : pose 2 aménagements près des maisons`,g:350})}
 if(a.step>=2&&a.req.filter(r=>!r.tu).length<(a.step>=TUTO.length?3:1)){a.rt=(a.rt||0)-1;if(a.rt<=0){const r=reqNew();if(r)reqAdd(r);a.rt=14}}}
/* ---------- temps qui passe ---------- */
let aT=0,aSave=0;
function advTick(dt){const a=C.ad;aT+=dt;if(aT<.5)return;const now=Date.now(),gap=(now-a.last)/1000;a.last=now;workB(Math.max(0,gap||0));const st=Math.min(aT,.6);aT=0;
 if(gap>8){const s=Math.min(gap,4*3600),g=Math.round((AST.inc||advCalc().inc)/60*s*.5);if(g>50){a.m+=g;toast(`🌙 Pendant ton absence, la ville a gagné ${fmtM(g)}.`)}}
 advStep(st);hud();aSave+=st;if(aSave>15){aSave=0;save()}}
function advStep(st){const a=C.ad;a.t+=st;advCalc();const d=AST.pop-a.pop;a.pop+=Math.sign(d)*Math.min(Math.abs(d),st*(.25+AST.pop*.012));a.m+=AST.inc/60*st;
 reqTick();
 if(a.st<10&&ready()&&a.sg!==a.st){a.sg=a.st;toast(`⚔️ Ta ville est prête : défie ${foe()} pour ta ${a.st+1}${a.st?'e':'re'} étoile !`);sfx('new')}
 if((AST.kind.pension||[]).length){a.pt-=st*AST.kind.pension.length;if(a.pt<=0){a.pt=240;S.bloc++;toast('🥚 La Maison aux œufs t’offre un Pokébloc.');ui()}}
 if((AST.kind.port||[]).length){a.bt-=st;if(a.bt<=0){a.bt=95;boatIn()}}
 const want=Math.min(16,Math.floor(a.pop/5));while(CIT.length<want){const c=citSpot();if(!c)break;CIT.push(mkHab(Math.random()<.5?'trainer_m':'trainer_f',c[0],c[1]))}if(CIT.length>want)CIT.length=want}
function citSpot(){for(let k=0;k<40;k++){const o=OBJS[ri(OBJS.length)];if(!o||OB[o.id].c!=='bat')continue;const x=o.x+ri(OB[o.id].fw),y=o.y+1+ri(2);if(walkable(x,y,null))return[x,y]}return null}
/* bateaux qui arrivent au port */
function boatIn(){const p=AST.kind.port[ri(AST.kind.port.length)],g=Math.round((80+AST.esp*4+C.ad.st*25)/10)*10;C.ad.m+=g;const[cx,cy]=cen(p);let best=null;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(GR[y*MW+x]===SI.eau){const d=Math.hypot(x-cx,y-cy);if(!best||d<best[0])best=[d,x,y]}
 toast(`⚓ Un bateau arrive au port : +${fmtM(g)}`);if(!best)return;let y=best[2];const north=y<cy;for(let k=0;k<8;k++){let ok=true;for(let yy=y-2;yy<=y+1;yy++)for(let x=Math.max(0,best[1]-8);x<=best[1]+4;x++)if(yy>=0&&yy<MH&&x<MW&&GR[yy*MW+x]!==SI.eau)ok=false;if(ok)break;y+=north?-1:1}
 BOATS.push({id:['yacht1','yacht2','yacht3'][ri(3)],x:-9,tx:best[1]-3,y:clamp(y,2,MH-1),w:9,out:0})}
function boatsTick(dt){for(const b of BOATS){if(!b.out){b.x+=dt*4;if(b.x>=b.tx){b.x=b.tx;b.w-=dt;if(b.w<=0)b.out=1}}else b.x-=dt*4}BOATS=BOATS.filter(b=>!(b.out&&b.x<-9))}
/* ---------- règles de placement ---------- */
function advWhy(id,x,y,moving){const m=OB[id],i=AI_(id);if(i.st>C.ad.st&&!moving)return`🔒 Il faut ${i.st} étoile${i.st>1?'s':''} pour ${m.fr}.`;if(id.startsWith('ligue')&&!C.ad.won&&!moving)return'🏆 Statue réservée aux vainqueurs de la Ligue.';
 if(UNI[baseId(id)]&&!moving&&OBJS.some(o=>baseId(o.id)===baseId(id)))return`⭐ ${m.fr} est unique : un seul par ville.`;const bo=BOAT.has(id);let wn=false,wc=0;
 for(let yy=y-m.fh+1;yy<=y;yy++)for(let xx=x;xx<x+m.fw;xx++){if(xx<0||yy<0||xx>=MW||yy>=MH)return'Hors de la carte.';const j=yy*MW+xx;if(!OWN[j])return'🪧 Ce terrain n’est pas à toi : clique dessus pour acheter la parcelle.';const s=GR[j],pn=s!==baseAt(j);/* sol que le joueur a peint : on peut tout y poser */if(PONT.has(id)){if(WAT.has(s))wc++;if(OCC[j])return'Il y a déjà quelque chose ici.';if(!pn&&(s===SI.colline||s===SI.lave))return'⛰️ Le terrain est trop escarpé.';continue}if(BRM.has(j)&&m.b)return'🌉 Il y a un pont ici.';if(bo){if(!WAT.has(s))return'⚓ Un bateau se pose sur l’eau.';if(OCC[j])return'Il y a déjà quelque chose ici.';continue}
  if(!pn&&WAT.has(s))return'🌊 On ne construit pas dans l’eau : peins d’abord un ponton.';if(!pn&&(s===SI.colline||s===SI.lave))return'⛰️ Trop escarpé : peins d’abord un autre sol ici.';if(m.b&&OCC[j])return'Il y a déjà quelque chose ici.'}
 if(PONT.has(id)&&wc<9)return'🌉 Un pont se pose au-dessus de l’eau, entre deux rives.';
 if(i.k==='port'){for(let yy=y-m.fh-2;yy<=y+3;yy++)for(let xx=x-3;xx<x+m.fw+3;xx++)if(xx>=0&&yy>=0&&xx<MW&&yy<MH&&WAT.has(GR[yy*MW+xx]))wn=true;if(!wn)return'⚓ Le port se pose au bord de l’eau (à 3 cases au plus).'}
 if(!moving&&C.ad.m<price(id))return`💰 Il te manque ${fmtM(price(id)-C.ad.m)}.`;return''}
const pay=n=>{C.ad.m-=n;C.ad.sp+=n;aDirty=1};
let BASE=null,BASEC=null;function baseAt(i){if(BASEC!==C){BASE=C.ad.b?dec(C.ad.b):advBase(C.ad.seed,C.ad.map||0);BASEC=C}return BASE[i]}
/* repeindre une case en aventure : vrai si la case change */
function advPaint(i,s){const id=SOLS[s].id,x=i%MW,b=baseAt(i);if(!OWN[i]||GR[i]===s||BRM.has(i))return false;const wb=b===SI.eau;
 if(id==='eau')return false;if(wb&&!(id==='ponton'))return false;if(id==='ponton'&&!WAT.has(b)&&!WAT.has(GR[i])&&!(b===SI.plage&&MP().g!=='plage'))return false;if(GR[i]===SI.colline&&C.ad.m<60)return false;
 const p=solPrice(id)+(GR[i]===SI.colline?60:0);if(C.ad.m<p){if(!advPaint.t||Date.now()-advPaint.t>1500){advPaint.t=Date.now();toast('💰 Pas assez d’argent.')}return false}pay(p);GR[i]=s;return true}
/* ---------- chantier : modifier l'île pendant la partie ---------- */
/* id : image, nom, étoile, prix par case, ce que ça fait */
const TER={pioche:['⛏️','Pioche',2,25,'Casse les collines et les falaises pour faire du terrain plat.'],terre:['🟫','Bloc de terre',3,60,'Remplit la mer, un lac ou une rivière.'],seau:['🪣','Seau d’eau',4,40,'Creuse la mer, un lac ou une rivière. Sur la lave, elle durcit en roche.'],roche:['🪨','Bloc de roche',5,50,'Élève une colline avec ses falaises.']};
let TN=null,TP=new Map();
function terCells(c){const r=(brush-1)/2,L=[];if(!TN)TN=noiseF(4711);for(let y=Math.floor(c.y-r-1);y<=c.y+r+1;y++)for(let x=Math.floor(c.x-r-1);x<=c.x+r+1;x++){if(x<0||y<0||x>=MW||y>=MH)continue;if(brush===1?x===c.x&&y===c.y:Math.hypot(x-c.x,y-c.y)<=r+.35+(TN(x/2.3,y/2.3,2)-.5)*1.7)L.push(y*MW+x)}return L}
const terBase=()=>{baseAt(0);if(!C.ad.b)C.ad.b=enc(BASE)};
function terra(c){const T=TER[sel.id],id=sel.id,M=MP(),G=SI[M.g],N4=i=>[i%MW?i-1:-1,i%MW<MW-1?i+1:-1,i-MW,i+MW].filter(j=>j>=0&&j<MW*MH);if(C.ad.st<T[2])return;baseAt(0);const pk=new Set();for(const p of PK){pk.add((p.y|0)*MW+(p.x|0));pk.add((p.hy|0)*MW+(p.hx|0))}
 let ch=0,poor=false,a0=MW,b0=MH,a1=0,b1=0,why='';const put=(i,s)=>{GR[i]=s;BASE[i]=s;const x=i%MW,y=i/MW|0;a0=Math.min(a0,x);b0=Math.min(b0,y);a1=Math.max(a1,x);b1=Math.max(b1,y)};
 for(const i of terCells(c)){const s=GR[i],x=i%MW;if(!OWN[i]){why='🪧 Ce terrain n’est pas à toi : achète d’abord la parcelle.';continue}let to=-1;
  if(id==='pioche'&&s===SI.colline)to=G;else if(id==='terre'&&WAT.has(s))to=G;else if(id==='seau'&&s===SI.lave)to=SI.colline;else if(id==='seau'&&!WAT.has(s)&&s!==SI.colline)to=-2;else if(id==='roche'&&!WAT.has(s)&&s!==SI.colline&&s!==SI.lave)to=SI.colline;
  if(to===-1)continue;if(OCC[i]||BRM.has(i)||(id==='seau'||id==='roche')&&(ROAD.has(s)||pk.has(i))){why='🚧 Enlève d’abord ce qui est posé ici (bâtiment, décor ou route).';continue}if(C.ad.m<T[3]){poor=true;break}
  if(to===-2)to=N4(i).some(j=>GR[j]===SI.eau)?SI.eau:SI.lagon;if(!TP.has(i))TP.set(i,s);pay(T[3]);put(i,to);ch++}
 if(ch){C.ad.b=enc(BASE);S.st.ground+=ch;aDirty=1;groundAround(a0,b0,a1,b1);sfx('paint');miniDirty=1;hud()}
 else if((poor||why)&&!(terra.t>Date.now()-1600)){terra.t=Date.now();toast(poor?'💰 Pas assez d’argent.':why);sfx('no')}lastCell=c}
/* fin du geste : la côte redevient naturelle, sans bande ni filet d'une seule case */
function terEnd(){if(!TP.size)return;const M=MP(),G=SI[M.g],T=TER[sel.id],soft=new Set([G,SI.plage,SI.herbe,SI.herbe3,SI.fleuri,SI.prairie]),W=MW,H=MH,N4=i=>[i%W?i-1:-1,i%W<W-1?i+1:-1,i-W,i+W].filter(j=>j>=0&&j<W*H);let a0=W,b0=H,a1=0,b1=0;for(const i of TP.keys()){const x=i%W,y=i/W|0;a0=Math.min(a0,x);b0=Math.min(b0,y);a1=Math.max(a1,x);b1=Math.max(b1,y)}a0=Math.max(1,a0-5);b0=Math.max(1,b0-5);a1=Math.min(W-2,a1+5);b1=Math.min(H-2,b1+5);const set=(i,s)=>{GR[i]=s;BASE[i]=s},each=f=>{for(let y=b0;y<=b1;y++)for(let x=a0;x<=a1;x++)f(y*W+x,x,y)},free=(i,x)=>GR[i]===BASE[i]&&OWN[i]&&!BRM.has(i);
 const thin=(i,t)=>!t(i-1)&&!t(i+1)||!t(i-W)&&!t(i+W),wat=i=>WAT.has(GR[i]),col=i=>GR[i]===SI.colline;
 for(let k=0;k<3;k++)each((i,x)=>{if(!free(i,x))return;if(wat(i)&&thin(i,wat)){if(TP.has(i)&&!WAT.has(TP.get(i))){set(i,TP.get(i));pay(-T[3])}else if(sel.id==='terre')set(i,G)}else if(col(i)&&TP.has(i)&&TP.get(i)!==SI.colline&&TP.get(i)!==SI.lave&&thin(i,col)){set(i,TP.get(i));pay(-T[3])}else if(col(i)&&sel.id==='pioche'&&thin(i,col))set(i,G)});
 // creusé jusqu'à la mer : c'est la mer
 {const Q=[...TP.keys()].filter(i=>GR[i]===SI.lagon&&N4(i).some(j=>GR[j]===SI.eau));for(let k=0;k<Q.length;k++){const i=Q[k];if(GR[i]===SI.eau)continue;set(i,SI.eau);for(const j of N4(i))if(GR[j]===SI.lagon&&TP.has(j))Q.push(j)}}
 // plage à une ou deux cases de la mer, herbe derrière
 const near=new Set();for(const i of TP.keys()){const x=i%W,y=i/W|0;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(x+a>=a0&&x+a<=a1&&y+b>=b0&&y+b<=b1)near.add((y+b)*W+x+a)}
 if(M.beach){const sea=(i,x,y)=>{let d=9;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<W&&Y<H&&GR[Y*W+X]===SI.eau)d=Math.min(d,Math.abs(a)+Math.abs(b))}return d};const L=[];each((i,x,y)=>{if(!near.has(i)||!free(i,x)||!soft.has(GR[i]))return;const d=sea(i,x,y),w=1+Math.round(TN(x/8,y/8,2)*2.4);if(d<=w)L.push([i,SI.plage]);else if(GR[i]===SI.plage&&d>3)L.push([i,G])});for(const[i,v]of L)set(i,v);
  for(let k=0;k<3;k++)each((i,x)=>{if(!near.has(i)||!free(i,x)||!soft.has(GR[i]))return;const v=GR[i];for(const[a,b]of[[i-1,i+1],[i-W,i+W]])if(GR[a]!==v&&GR[b]!==v){const q=soft.has(GR[a])?GR[a]:soft.has(GR[b])?GR[b]:-1;if(q>=0){set(i,q);break}}})}
 TP=new Map();C.ad.b=enc(BASE);groundAround(a0-1,b0-1,a1+1,b1+1);aDirty=1;miniDirty=1;hud()}
function terInfo(){const T=TER[sel.id];if(!T)return'';return C.ad.st<T[2]?`🔒 ${T[1]} : il faut ${T[2]} étoiles.`:`${T[0]} ${T[4]} ${T[3]} ₽ par case.`}
/* ---------- terrain par parcelles : on achète ce qui touche ; la distance permise est 2 + le nombre d'étoiles ---------- */
const PW=12,PH=10,PPR=[400,1000,2500,4500,8000,12500,18000,25000,34000,45000,60000];
let OWN=new Uint8Array(1),OWX=0,PG=null;
const own=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&(!A()||OWN[y*MW+x]===1);
const parAt=(x,y)=>[Math.floor((x-PG.ox)/PW)+1,Math.floor((y-PG.oy)/PH)+1];
const parIn=(c,r)=>c>=0&&r>=0&&c<PG.w&&r<PG.h;
const parOwn=(c,r)=>parIn(c,r)&&PG.o[r*PG.w+c]===1;
function parBox(c,r){const x=(c-1)*PW+PG.ox,y=(r-1)*PH+PG.oy;return[Math.max(0,x),Math.max(0,y),Math.min(MW,x+PW),Math.min(MH,y+PH)]}
const goodS=s=>!WAT.has(s)&&s!==SI.lave;
function parLand(c,r){const[a,b,e,f]=parBox(c,r);let n=0;for(let y=b;y<f;y++)for(let x=a;x<e;x++)if(goodS(GR[y*MW+x]))n++;return n}
/* distance (en parcelles) au terrain de départ */
function parDist(c,r){let d=99;for(const k of PG.s)d=Math.min(d,Math.max(Math.abs(k%PG.w-c),Math.abs((k/PG.w|0)-r)));return d}
const parStar=d=>Math.max(0,d-2);
function parPrice(c,r){const d=parDist(c,r),[a,b,e,f]=parBox(c,r),q=parLand(c,r)/(PW*PH);return Math.max(100,Math.round((PPR[d-1]??60000+(d-11)*20000)*(.3+.7*q)/50)*50)}
const parNear=(c,r)=>parOwn(c-1,r)||parOwn(c+1,r)||parOwn(c,r-1)||parOwn(c,r+1);
function landInit(fin){const a=C.ad;
 if(!a.par){let ox,oy;if(a.ld){ox=(a.s0[0]-2)%PW;oy=((a.s0[1]-9)%PH+PH)%PH}else{const z=Math.max(a.z0||0,(a.zb||ZB)[Math.min(10,a.st)]);ox=z%PW;oy=0;a.z1=z}
  PG={ox,oy,w:Math.ceil((MW-ox)/PW)+1,h:Math.ceil((MH-oy)/PH)+1};PG.o=new Uint8Array(PG.w*PG.h);
  if(a.ld){const[c0,r0]=parAt(a.s0[0]-1,a.s0[1]-1);let n=0;const add=(c,r)=>{if(parIn(c,r)&&!parOwn(c,r)){PG.o[r*PG.w+c]=1;n+=parLand(c,r)}};for(let r=r0;r<r0+2;r++)for(let c=c0;c<c0+3;c++)add(c,r);for(let k=0;k<9&&n<560;k++){let b=null;for(let r=0;r<PG.h;r++)for(let c=0;c<PG.w;c++)if(!parOwn(c,r)&&parNear(c,r)){const l=parLand(c,r);if(!b||l>b[0])b=[l,c,r]}if(!b)break;add(b[1],b[2])}}
  else for(let r=0;r<PG.h;r++)for(let c=0;c<PG.w;c++){const[x0,,x1]=parBox(c,r);if(x1>x0&&x1<=a.z1)PG.o[r*PG.w+c]=1}
  PG.s=[...PG.o].map((v,i)=>v?i:-1).filter(i=>i>=0);if(fin)parSave()}
 else{const p=a.par;PG={ox:p.ox,oy:p.oy,w:p.w,h:p.h,s:p.s,o:Uint8Array.from(p.o,Number)}}
 landMap()}
function parSave(){C.ad.par={ox:PG.ox,oy:PG.oy,w:PG.w,h:PG.h,s:PG.s,o:[...PG.o].join('')}}
function landMap(){OWN=new Uint8Array(MW*MH);OWX=0;for(let r=0;r<PG.h;r++)for(let c=0;c<PG.w;c++)if(parOwn(c,r)){const[a,b,e,f]=parBox(c,r);for(let y=b;y<f;y++)for(let x=a;x<e;x++)OWN[y*MW+x]=1;OWX=Math.max(OWX,e)}aDirty=1;miniDirty=1}
let PSEL=null;
function landDlg(x,y){const[c,r]=parAt(x,y);if(!parIn(c,r)||parOwn(c,r))return;const d=parDist(c,r),st=parStar(d),p=parPrice(c,r),q=Math.round(parLand(c,r)/(PW*PH)*100),a=C.ad;PSEL=[c,r];
 const w=!parNear(c,r)?'🧩 Achète d’abord une parcelle voisine : celle-ci ne touche pas encore ton terrain.':a.st<st?`🔒 Trop loin pour l’instant : il faut <b>${st} étoile${st>1?'s':''}</b> (tu en as ${a.st}).`:'';
 modal(`<h2>🗺️ Parcelle à vendre</h2><p>📏 Distance du départ : <b>${d}</b> · 🟩 ${q} % de terre</p><p>💰 Prix : <b>${fmtM(p)}</b> (tu as ${fmtM(a.m)})</p>${w?`<p>${w}</p>`:''}<p class="mu">Avec tes ${a.st} étoile${a.st>1?'s':''}, tu peux acheter jusqu’à ${2+a.st} parcelles du départ.</p><div class="row">${w?'':`<button class="b g" data-d="buy" ${a.m<p?'disabled':''}>Acheter (${fmtM(p)})</button>${a.fp?`<button class="b g" data-d="buy:1">🎁 Parcelle gratuite (${a.fp})</button>`:''}`}<button class="b" data-d="close">Fermer</button></div>`)}
function parBuy(c,r,free){const a=C.ad,p=parPrice(c,r);if(parOwn(c,r)||!parIn(c,r)||!parNear(c,r)||a.st<parStar(parDist(c,r))||(free?!a.fp:a.m<p))return false;if(free)a.fp--;else a.m-=p;PG.o[r*PG.w+c]=1;parSave();landMap();advCalc();return true}
function landDraw(){const x0=cam.x,y0=cam.y,x1=x0+VW/cam.z,y1=y0+VH/cam.z,lab=[];for(let r=0;r<PG.h;r++)for(let c=0;c<PG.w;c++){if(parOwn(c,r))continue;const[a,b,e,f]=parBox(c,r);if(e<=a||f<=b||e*TS<x0||a*TS>x1||f*TS<y0||b*TS>y1)continue;const n=parNear(c,r),st=parStar(parDist(c,r)),ok=n&&C.ad.st>=st;g.fillStyle=ok?'rgba(16,28,44,.4)':'rgba(16,28,44,.58)';g.fillRect(a*TS,b*TS,(e-a)*TS,(f-b)*TS);if(n)lab.push([a,b,e,f,ok,st,c,r])}
 for(const[a,b,e,f,ok,st,c,r]of lab){g.strokeStyle=ok?'#ffe9a0':'#9aa7b8';g.lineWidth=2.5;g.setLineDash([10,7]);g.strokeRect(a*TS+2,b*TS+2,(e-a)*TS-4,(f-b)*TS-4);g.setLineDash([]);const X=(a+e)/2*TS,Y=(b+f)/2*TS,s=clamp(1/cam.z,.6,1.6),t=ok?`🪧 ${fmtM(parPrice(c,r))}`:`🔒 ${st} ⭐`;g.font=`bold ${20*s}px "Trebuchet MS",sans-serif`;g.textAlign='center';g.lineWidth=5*s;g.strokeStyle='#22180f';g.strokeText(t,X,Y);g.fillStyle=ok?(C.ad.m>=parPrice(c,r)?'#ffe9a0':'#e0b0a0'):'#c9d2dd';g.fillText(t,X,Y)}}
function landMini(mg,mf){mg.fillStyle='rgba(16,28,44,.55)';for(let r=0;r<PG.h;r++)for(let c=0;c<PG.w;c++)if(!parOwn(c,r)){const[a,b,e,f]=parBox(c,r);mg.fillRect(a*mf,b*mf,(e-a)*mf,(f-b)*mf)}}
/* ---------- fiche d'un bâtiment ---------- */
let SELO=null;
function openInfo(o){SELO=o;const m=OB[o.id],i=AI_(o.id),l=o.l||0;let h=`<h2>${m.fr}${m.c!=='nat'&&(m.c==='bat'||i.k==='amg')?` <span class="mu">niveau ${l+1}</span>`:''}</h2><canvas width="144" height="124" data-inf style="float:right;image-rendering:pixelated;margin-left:8px"></canvas>`;
 const HX=HZ(),hv=hzGives(o.id);
 if(i.k==='amg'){const T={froid:'❄️ froid',chaud:'🔥 chaleur',sombre:'🌫️ forêt sombre',isole:'🏝️ isolement',cendre:'🌋 cendres'};h+=`<p>🛡️ Dans un rayon de <b>${i.r+l} cases</b>, compense :<br>${Object.entries(AMG[o.id][4]).map(([k,v])=>`${T[k]} <b>${Math.round(v*(1+.25*l))} %</b>`).join('<br>')}</p><p>🌸 Beauté : ${i.b}.</p>${hv?`<p class="mu">Avec des aménagements de niveau 1, une maison est protégée à 70 % au plus. Niveau 2 : 85 %. Niveau 3 : 100 %.</p>`:HX?`<p class="mu">Sans effet contre « ${HX.n} », la difficulté de cette carte.</p>`:'<p class="mu">Cette carte n’a pas de difficulté : c’est un joli décor.</p>'}`}
 else if(m.c!=='bat'){h+=`<p>${i.k==='bateau'?`⚓ Rapporte ${i.v} ₽ par minute grâce aux touristes.`:`🌸 Beauté : ${i.b}. Rend les maisons proches plus agréables. Varie les décors : le même en plusieurs exemplaires compte moins.`}</p>${hv?`<p>🛡️ Compense aussi ${hv} % de « ${HX.n} » autour.</p>`:''}`}
 else if(!o.lk)h+=workHtml(o)+'<p>🚫 <b>Pas relié, donc il ne marche pas.</b> Peins un chemin (🟩 Sols) qui part du Centre Pokémon et qui vient <b>toucher</b> ce bâtiment.</p>';
 else if(o.r&&!o.u)h+=workHtml(o);
 else if(i.k==='mais'){h+=workHtml(o)+`<p>👥 <b>${o.rs} / ${o.cp||Math.round(i.v*(1+.5*l))}</b> habitants · 😊 confort <b>${o.cf} %</b></p><p>${(o.why||[]).map(w=>`${w[0]} <b${w[1]<0?' style="color:#c03a28"':''}>${w[1]<0?'−'+-w[1]:'+'+w[1]}</b>`).join('<br>')}</p>${o.cf<85?`<p class="mu">Pour remplir la maison (85 %) : ${[!(o.why||[]).some(w=>/Centre/.test(w[0]))&&'un Centre Pokémon',!(o.why||[]).some(w=>/Boutique/.test(w[0]))&&'une boutique',!(o.why||[]).some(w=>/École/.test(w[0]))&&'une école',!(o.why||[]).some(w=>/Loisirs/.test(w[0]))&&'des loisirs',o.hz>5&&'des aménagements 🛡️','des décors variés'].filter(Boolean).join(', ')} à proximité.</p>`:''}`}
 else{h+=workHtml(o)+`<p>${KTXT[i.k]||''}</p>`;if(i.k==='com')h+=`<p>🛍️ <b>${o.cl||0}</b> clients, +${Math.round((o.cl||0)*2*(1+(o.tx||0)))} ₽ par minute (au plus ${Math.round(i.v*(1+.5*l))} clients).</p>`;if(i.k==='ferme')h+=`<p>🌾 <b>${o.ch||0} / ${Math.round(40*(1+.5*l))}</b> champs, +${Math.round((o.ch||0)*2*(o.fm||1))} ₽ par minute.</p>${o.fm<1?`<p>${HX.ic} ${HX.n} : récolte à ${Math.round(o.fm*100)} %. Pose des aménagements 🛡️ autour de la ferme.</p>`:''}`;if(i.k==='phare')h+=`<p>+${Math.round(i.v*(1+.5*l))} ₽ par minute.</p>`}
 if(TRT[o.id]){const t=TRT[o.id],q=o.tr||{};h+=`<div class="trt"><b>Son caractère</b><br>💚 Aime ${VOI[t[0]][0]} ${trName(o.id)} à ${VOI[t[0]][2]} cases : <b>${trTxt(o.id)}</b> ${q.p?'✅':'<span class="mu">(pas encore)</span>'}<br>💔 N’aime pas ${VOI[t[2]][0]} ${trName(o.id,1)} à ${VOI[t[2]][2]} cases : <b>${trTxt(o.id,1)}</b> ${q.m?'⚠️':'<span class="mu">(rien à craindre)</span>'}</div>`}
 const R=[];if(!o.r&&(m.c==='bat'&&o.ok||i.k==='amg')&&['amg','mais','com','ferme','phare','soin','edu','loi','hot'].includes(i.k)){if(l<2){const p=upPrice(o);R.push(`<button class="b g" data-d="up" ${C.ad.m<p||C.ad.st<upSt(o)?'disabled':''}>⬆️ Améliorer (${C.ad.st<upSt(o)?`${upSt(o)} ⭐`:fmtM(p)})</button>`);if(upNext(o)&&C.ad.st>=upSt(o,0)){const p0=upPrice(o,0);R.push(`<button class="b" data-d="up:0" ${C.ad.m<p0?'disabled':''}>Garder la même allure (${fmtM(p0)})</button>`)}}else R.push('<b>Niveau maximum ✨</b>')}
 if(o.ok&&i.k==='arene')R.push('<button class="b g" data-d="gyms">🏅 Défier un champion</button>');if(o.ok&&i.k==='dojo')R.push('<button class="b g" data-d="dojo">🥋 Entraîner</button>');if(o.ok&&i.k==='ligue')R.push('<button class="b g" data-d="ligue">🏆 Défier la Ligue</button>');
 if(m.c==='bat'&&!o.r)h+=famHtml(o);
 modal(h+`<div class="row" style="clear:both">${R.join('')}<button class="b" data-d="close">Fermer</button></div>`);const c=document.querySelector('[data-inf]'),x=c.getContext('2d'),s=Math.min(140/m.w,120/m.h,2);x.imageSmoothingEnabled=false;x.drawImage(IO,m.x,m.y,m.w,m.h,72-m.w*s/2,123-m.h*s,m.w*s,m.h*s);thumbs()}
const UPS=[2,5];
/* ---------- familles : un même bâtiment change d'allure en s'améliorant, ou change de couleur ---------- */
const EVO={maisonr1:['maisonr2'],maisonv2:['maisonv1'],maisonb1:['maisonb2'],g_rose:['g_roseg'],g_grise:['g_fin','g_grisimm'],g_beigep:['g_beige'],g_immS:['g_immJ'],g_immc:['g_immC'],s_dore:['s_doregrand'],immeuble1:['immeuble2'],j_creme:['villa1'],g_algatia:['g_pierre'],chaume2:['chaume1'],petitimm:['tourjaune'],petite_D4:['maison_D2','manoir_D18'],maisonvert:['j_serreP','grandchalet'],maisont:['villa2'],j_epicerie:['g_cycles'],s_entrepotV:['s_hangar'],halleP:['halle1']};
const COLG=[['maisonr1','maisonv2'],['s_verte','s_violet'],['maisont','j_ardoiseM'],['g_brune','g_vermi'],['g_noire','g_sevii','g_seviir','g_annexe'],['g_lavande','g_parmanie'],['maisoncor','j_pignon'],['chalet2','j_chaletT'],['petitimm','j_atelierJ'],['maisonard','j_glace2'],['grandeauberge','j_lodge'],['s_ville','immeuble_D22R']];
const HID=new Set(),COLS={},LOOK={};
for(const g of COLG){const a=AI_(g[0]);g.forEach((k,i)=>{if(i){HID.add(k);OB[k].ad={...a}}})}
for(const b in EVO)EVO[b].forEach((k,i)=>{const L=AI_(k),a=AI_(b),id=b+'~'+(i+1);HID.add(k);LOOK[id]={c:Math.round(L.c*.09)*10,st:L.st};OB[id]={...OB[k],id,fr:OB[b].fr,s:'x',ad:{...a,v:Math.max(a.v,Math.round(L.v/(1.5+.5*i))),r:Math.max(a.r||0,L.r||0)}};if(TRT[b])TRT[id]=TRT[b]});
const baseId=id=>id.split('~')[0],lvId=id=>+(id.split('~')[1]||0);
const colOf=id=>{const b=baseId(id),l=lvId(id),g=COLG.find(g=>g.includes(b));return g?g.map(k=>l?k+'~'+l:k).filter(k=>OB[k]):[]};
const upNext=o=>{const k=baseId(o.id)+'~'+((o.l||0)+1);return OB[k]?k:null};
const upPrice=(o,g=1)=>{const n=g&&upNext(o),p=Math.round(AI_(o.id).c*(.9+.6*(o.l||0))/10)*10;return n?Math.max(p,LOOK[n].c):p};
const upSt=(o,g=1)=>{const n=g&&upNext(o);return Math.max(UPS[o.l||0]||0,n?LOOK[n].st:0)};
/* remplace l'image d'un bâtiment posé ; il peut se décaler un peu s'il grandit. Faux s'il n'y a pas la place */
function swapLook(o,id){const a=OB[o.id],b=OB[id],i=OBJS.indexOf(o),X=Math.round(o.x+a.fw/2-b.fw/2),was=o.ok;OBJS.splice(i,1);rebuildOcc();advCalc();let hit=null;
 for(const dy of[0,1,-1,2])for(const dx of[0,1,-1,2,-2,3,-3]){if(hit)break;const x=X+dx,y=o.y+dy;if(advWhy(id,x,y,1))continue;let rd=false;for(let q=y-b.fh+1;q<=y&&!rd;q++)for(let p=x;p<x+b.fw;p++)if(ROAD.has(GR[q*MW+p])){rd=true;break}if(rd||was&&AI_(id).k!=='soin'&&!ring(id,x,y).some(j=>RCM[j]))continue;hit=[x,y]}
 if(hit){o.id=id;o.x=hit[0];o.y=hit[1]}OBJS.splice(i,0,o);rebuildOcc();aDirty=1;advCalc();return!!hit}
/* améliore ; g = 0 : sans changer d'allure */
function upDo(o,g=1){const p=upPrice(o,g),n=g&&upNext(o);if((o.l||0)>=2||C.ad.m<p||C.ad.st<upSt(o,g))return false;if(n&&!swapLook(o,n))return false;pay(p);o.l=(o.l||0)+1;advCalc();return true}
function famHtml(o){const l=o.l||0,n=l<2&&upNext(o),L=colOf(o.id);return(n?`<p>🏗️ <b>En s’améliorant, il devient :</b></p><canvas width="96" height="64" data-hz="${n}"></canvas><p class="mu">Il lui faut ${OB[n].fw} cases de large sur ${OB[n].fh}.</p>`:'')+(L.length>1?`<p>🎨 <b>Couleurs</b> <span class="mu">(gratuit, mais chaque couleur a son caractère)</span></p><div class="hzl">${L.map(k=>`<div data-d="col:${k}" style="cursor:pointer;${k===o.id?'outline:3px solid #ffd24a;border-radius:8px':''}"><canvas width="96" height="64" data-hz="${k}"></canvas></div>`).join('')}</div>`:'')}
/* ---------- combats ---------- */
const TC={neutre:{roche:.5,acier:.5,spectre:0},feu:{plante:2,glace:2,insecte:2,acier:2,feu:.5,eau:.5,roche:.5,dragon:.5},eau:{feu:2,sol:2,roche:2,eau:.5,plante:.5,dragon:.5},plante:{eau:2,sol:2,roche:2,feu:.5,plante:.5,poison:.5,vol:.5,insecte:.5,dragon:.5,acier:.5},foudre:{eau:2,vol:2,plante:.5,foudre:.5,dragon:.5,sol:0},glace:{plante:2,sol:2,vol:2,dragon:2,feu:.5,eau:.5,glace:.5,acier:.5},combat:{neutre:2,glace:2,roche:2,tenebres:2,acier:2,poison:.5,vol:.5,psy:.5,insecte:.5,fee:.5,spectre:0},poison:{plante:2,fee:2,poison:.5,sol:.5,roche:.5,spectre:.5,acier:0},sol:{feu:2,foudre:2,poison:2,roche:2,acier:2,plante:.5,insecte:.5,vol:0},vol:{plante:2,combat:2,insecte:2,foudre:.5,roche:.5,acier:.5},psy:{combat:2,poison:2,psy:.5,acier:.5,tenebres:0},insecte:{plante:2,psy:2,tenebres:2,feu:.5,combat:.5,poison:.5,vol:.5,spectre:.5,acier:.5,fee:.5},roche:{feu:2,glace:2,vol:2,insecte:2,combat:.5,sol:.5,acier:.5},spectre:{psy:2,spectre:2,tenebres:.5,neutre:0},dragon:{dragon:2,acier:.5,fee:0},tenebres:{psy:2,spectre:2,combat:.5,tenebres:.5,fee:.5},acier:{glace:2,roche:2,fee:2,feu:.5,eau:.5,foudre:.5,acier:.5},fee:{combat:2,dragon:2,tenebres:2,feu:.5,poison:.5,acier:.5}};
const effT=(a,b)=>{const D=DEX[a],E=DEX[b];let m=0;for(const t of[D[1],D[2]])if(t){let e=1;for(const u of[E[1],E[2]])if(u)e*=(TC[t]||{})[u]??1;m=Math.max(m,e)}return m};
const pw=(n,l)=>(DEX[n][3]||400)*(1+.07*l);
const score=(n,l,f,o)=>pw(n,l)*Math.pow(clamp(effT(n,o),.35,4),.55)*f;
const GYM=[['Pierre','roche','Badge Roche',[74,111,95],1.05],['Ondine','eau','Badge Cascade',[118,120,121],.95],['Major Bob','foudre','Badge Foudre',[100,81,26],1.65],['Erika','plante','Badge Prisme',[114,70,45],1.7],['Koga','poison','Badge Âme',[109,89,110],2.2],['Morgane','psy','Badge Marais',[122,64,65],2.35],['Auguste','feu','Badge Volcan',[77,78,59],2.8],['Giovanni','sol','Badge Terre',[51,34,112],2.4]];
const LIG=[['Olga','Conseil 4 · Glace',[87,124,131],2.15],['Aldo','Conseil 4 · Combat',[95,107,68],2.7],['Agatha','Conseil 4 · Spectre',[93,24,94],2.62],['Peter','Conseil 4 · Dragon',[148,142,149],2.42],['Régis','Maître de la Ligue',[65,59,9],2.3]];
let FT=null;
const lvOf=n=>C.ad.tr[n]||0,maxTr=()=>Math.min(10,3+C.ad.st);
function spr(n,s=48){return`<canvas width="${s}" height="${s}" data-dx="${n}" title="${pname(n)}"></canvas>`}
function drawSpr(){document.querySelectorAll('#dlg [data-dx]').forEach(c=>{const n=+c.dataset.dx,f=()=>{const im=sheet(n);if(!im)return setTimeout(f,120);const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);x.drawImage(im,4,4,56,60,0,0,c.width,c.height)};f()})}
const tyTxt=n=>[DEX[n][1],DEX[n][2]].filter(Boolean).map(t=>TYN[t]).join(' / ');
/* types qui frappent le mieux une équipe */
const best=T=>{const L=Object.keys(TYN).map(t=>[t,T.reduce((s,n)=>{let e=1;for(const u of[DEX[n][1],DEX[n][2]])if(u)e*=(TC[t]||{})[u]??1;return s+Math.min(e,2)},0)]).sort((a,b)=>b[1]-a[1]);return L.filter(l=>l[1]>=L[0][1]-1&&l[1]>T.length).slice(0,3).map(l=>TYN[l[0]])};
function openGyms(){const a=C.ad,ar=(AST.kind.arene||[]).length,li=(AST.kind.ligue||[]).length;if(!a.gc){a.gc=1;return guideC()}
 const row=(k,ic,t,sub,btn)=>`<div class="slot ${k===a.st?'on':''}"><div><b>${k<a.st?'⭐':ic} ${k+1}. ${t}</b><br><span class="mu">${sub}</span>${k===a.st?`<div class="st">${reqHtml()}</div>`:''}</div>${k<a.st?'<b>Gagné</b>':k>a.st?'<span class="mu">Plus tard</span>':btn}</div>`,no=ready()?'':'disabled';
 modal(`<h2>⭐ ${a.st} / 10 étoiles</h2><p class="mu">Chaque victoire donne une étoile, du terrain et de nouvelles constructions.</p>${ar||a.st>7?'':'<p>🚫 Construis une <b>Arène</b> reliée à la route pour défier les champions.</p>'}${GYM.map((g,k)=>row(k,'🏅',`${g[0]} <small>(${g[2]})</small>`,`Type ${TYN[g[1]]} · envoie plutôt : ${best(g[3]).join(', ')}`,`<button class="b g" data-d="gym:${k}" ${ar?no:'disabled'}>⚔️ Défier</button>`)).join('')}${row(8,'🏆','La Ligue <small>(Conseil 4)</small>','4 combats à la suite, dans le Stade',`<button class="b g" data-d="ligue" ${li?no:'disabled'}>⚔️ Défier</button>`)}${row(9,'👑',`Le Maître ${LIG[4][0]}`,`Envoie plutôt : ${best(LIG[4][2]).join(', ')}`,`<button class="b g" data-d="maitre" ${li?no:'disabled'}>⚔️ Défier</button>`)}<div class="row"><button class="b" data-d="guide">❓ Comment combattre</button><button class="b" data-d="close">Fermer</button></div>`)}
function guideC(){modal(`<h2>⚔️ Comment gagner un combat</h2><p>1️⃣ <b>Tes combattants sont les Pokémon de ta ville.</b> Accueille ceux qui passent (bulle ❗).</p><p>2️⃣ <b>Prépare la ville.</b> Chaque champion attend un nombre d’habitants et d’espèces. La liste est dans 🎯 Objectifs.</p><p>3️⃣ <b>Choisis 3 Pokémon.</b> Le jeu affiche leurs chances contre cette équipe : <b style="color:#2a8a34">Très bon</b>, <b style="color:#5a8a14">Bon</b>, <b style="color:#b07a00">Moyen</b> ou <b style="color:#c03a28">Risqué</b>.</p><p>4️⃣ <b>À chaque duel, choisis qui envoyer.</b> Le plus fort gagne, avec un peu de hasard. Le bon type change tout : l’Eau bat le Feu, la Plante bat l’Eau… Un Pokémon qui vient de se battre est un peu fatigué.</p><p>5️⃣ <b>Trop faible ?</b> Entraîne tes Pokémon au <b>Dojo</b> : +7 % de force par niveau. Et si tu perds, l’adversaire sera un peu moins fort la fois suivante.</p><p>⭐ <b>10 étoiles</b> : 8 champions, puis la Ligue, puis le Maître.</p><div class="row"><button class="b g" data-d="gyms">Voir les champions</button><button class="b" data-d="close">Fermer</button></div>`)}
const learn=n=>1-.04*Math.min(9,(C.ad.ls||{})[n]||0);
function startFight(op,mul,name,sub,done){FT={op:op.map(n=>({n,f:1})),mul0:mul,mul:mul*learn(name),name,sub,done,my:[],pick:[],log:''};pickTeam()}
const mine=()=>[...new Set(PK.map(p=>p.n))];
function adv3(n){let s=0;for(const o of FT.op)s+=score(n,lvOf(n),1,o.n)/(score(o.n,0,1,n)*FT.mul);return s/FT.op.length}
const badge=r=>r>1.25?'<b style="color:#2a8a34">Très bon</b>':r>1?'<b style="color:#5a8a14">Bon</b>':r>.8?'<b style="color:#b07a00">Moyen</b>':'<b style="color:#c03a28">Risqué</b>';
function pickTeam(){const L=mine().sort((a,b)=>adv3(b)-adv3(a));modal(`<h2>⚔️ ${FT.name}</h2><p class="mu">${FT.sub}</p><div class="team">${FT.op.map(o=>`<div>${spr(o.n,56)}<br><b>${pname(o.n)}</b><br><span class="mu">${tyTxt(o.n)}</span></div>`).join('')}</div>
 <p>💡 Types conseillés : <b>${best(FT.op.map(o=>o.n)).join(', ')}</b></p><h3>Choisis 3 Pokémon (${FT.pick.length} / 3)</h3><div class="dex pick">${L.map(n=>`<div data-d="pk:${n}" class="${FT.pick.includes(n)?'sel':''}">${spr(n)}<br>${pname(n)}<br>Nv ${lvOf(n)} · ${badge(adv3(n))}</div>`).join('')}</div><div class="row"><button class="b g" data-d="fight" ${FT.pick.length===Math.min(3,L.length)&&FT.pick.length?'':'disabled'}>⚔️ Combattre</button><button class="b" data-d="close">Annuler</button></div>`);drawSpr()}
function round(){const o=FT.op.find(q=>!q.ko),k=FT.op.filter(q=>q.ko).length;modal(`<h2>⚔️ ${FT.name} <span class="mu">${k} / ${FT.op.length} battus</span></h2>${FT.log}<div class="team"><div style="flex:1">${spr(o.n,96)}<br><b>${pname(o.n)}</b> <span class="mu">${tyTxt(o.n)}</span>${o.f<1?'<br>😮‍💨 fatigué':''}</div></div><h3>Qui envoies-tu ?</h3><div class="team">${FT.my.map((m,j)=>`<div class="${m.ko?'ko':''}" ${m.ko?'':`data-d="send:${j}"`} style="cursor:pointer">${spr(m.n,64)}<br><b>${pname(m.n)}</b><br><span class="mu">${tyTxt(m.n)}${m.f<1&&!m.ko?' · fatigué':''}</span><br>${m.ko?'K.O.':badge(score(m.n,lvOf(m.n),m.f,o.n)/(score(o.n,0,o.f,m.n)*FT.mul))}</div>`).join('')}</div>`);drawSpr()}
function duel(j){const m=FT.my[j],o=FT.op.find(q=>!q.ko),e=effT(m.n,o.n),a=score(m.n,lvOf(m.n),m.f,o.n)*rnd(.9,1.1),b=score(o.n,0,o.f,m.n)*FT.mul*rnd(.9,1.1);const w=a>=b;if(w){o.ko=1;m.f*=clamp(1-.3*(b/a),.7,.95)}else{m.ko=1;o.f*=clamp(1-.3*(a/b),.7,.95)}
 FT.log=`<p>${w?'💥':'💢'} <b>${pname(m.n)}</b> ${w?'bat':'perd contre'} <b>${pname(o.n)}</b>.${e>1?' C’est super efficace !':e<1?' Ce n’est pas très efficace…':''}</p>`;sfx(w?'ok':'no');return w}
function afterDuel(){if(FT.op.every(q=>q.ko))return FT.done(true);if(FT.my.every(q=>q.ko))return FT.done(false);round()}
const lost=()=>{C.ad.ls=C.ad.ls||{};C.ad.ls[FT.name]=(C.ad.ls[FT.name]||0)+1;save();modal(`<h2>😵 Perdu contre ${FT.name}…</h2>${FT.log}<p>Accueille des Pokémon du bon type, ou entraîne-les au <b>Dojo</b>. Tu peux réessayer quand tu veux.</p><p>💡 Tu connais mieux son équipe : il sera ${Math.round(100-100*learn(FT.name))} % moins fort.</p><div class="row"><button class="b g" data-d="again">Réessayer</button><button class="b" data-d="close">Fermer</button></div>`)};
function gym(k){const g=GYM[k];if(k!==C.ad.st||!ready())return openGyms();startFight(g[3],g[4],`Champion ${g[0]}`,`${g[2]} · type ${TYN[g[1]]}`,w=>{if(!w)return lost();const m=500+k*250;C.ad.bd=k+1;C.ad.m+=m;S.bloc++;starUp(`<p>🏅 <b>${g[2]}</b> gagné contre ${g[0]} ! +${fmtM(m)}</p>`)})}
function ligue(k=0){if(C.ad.st!==8||!ready())return openGyms();const g=LIG[k];startFight(g[2],g[3],g[0],`${g[1]} · combat ${k+1} / 4`,w=>{if(!w)return lost();if(k<3){modal(`<h2>🏆 ${g[0]} est battu !</h2>${FT.log}<p>Prochain adversaire : <b>${LIG[k+1][0]}</b> (${LIG[k+1][1].split('· ')[1]}). Tu peux changer d’équipe.</p><div class="row"><button class="b g" data-d="ligue:${k+1}">Continuer</button></div>`);return}C.ad.m+=6000;starUp('<p>🏆 <b>Le Conseil 4 est battu !</b> +6 000 ₽. Il ne reste que le Maître.</p>')})}
function maitre(){if(C.ad.st!==9||!ready())return openGyms();const g=LIG[4];startFight(g[2],g[3],g[0],g[1],w=>{if(!w)return lost();C.ad.won=C.ad.won||Date.now();C.ad.m+=20000;S.sbloc+=5;const t=Math.round(C.ad.t/60);starUp(`<p>👑 <b>Tu es le Maître de la Ligue !</b> +20 000 ₽, 5 Super Pokéblocs et les 6 statues de la Ligue.</p><p>⏱️ ${Math.floor(t/60)} h ${String(t%60).padStart(2,'0')} · 👥 ${Math.floor(C.ad.pop)} habitants · 📖 ${AST.esp} espèces</p>`)})}
function openDojo(){const L=mine().sort((a,b)=>pw(b,lvOf(b))-pw(a,lvOf(a)));modal(`<h2>🥋 Dojo</h2><p class="mu">Chaque niveau donne 7 % de force. Niveau maximum : ${maxTr()} (il monte avec tes étoiles). 💰 ${fmtM(C.ad.m)}</p><div class="dex pick">${L.map(n=>{const l=lvOf(n),p=trP(l),mx=l>=maxTr();return`<div data-d="${mx?'':'tr:'+n}" class="${mx||C.ad.m<p?'no2':''}">${spr(n)}<br>${pname(n)}<br><b>Nv ${l}</b><br>${mx?'max':fmtM(p)}</div>`}).join('')}</div><div class="row"><button class="b" data-d="close">Fermer</button></div>`);drawSpr()}
const trP=l=>Math.round((120+130*l)*(1-Math.min(.3,.03*tyN(['combat'])))/10)*10;
/* ---------- affichage ---------- */
function openMoney(){const r=AST,L=[['👥 Habitants',r.tax],['🛍️ Commerces',r.com],['📸 Touristes (espèces, hôtels, gare)',r.tou],['⚓ Mer (port, phares, bateaux)',r.mer],['🌾 Fermes',r.fer]];modal(`<h2>💰 ${fmtM(C.ad.m)}</h2><p>${L.map(l=>`${l[0]} : <b>+${Math.round(l[1])} ₽</b>`).join('<br>')}</p><p><b>Total : +${Math.round(r.inc)} ₽ par minute</b></p><h3>Bonus de tes Pokémon</h3><p class="mu">Plante et Insecte : décors plus beaux (+${Math.min(30,2*tyN(['plante','insecte']))} %)<br>Électrik : commerces (+${Math.min(30,2*tyN(['foudre']))} %)<br>Eau : mer (+${Math.min(40,3*tyN(['eau']))} %)<br>Sol, Roche, Acier : bâtiments moins chers (−${Math.min(10,tyN(['sol','roche','acier']))} %)<br>Combat : entraînement moins cher (−${Math.min(30,3*tyN(['combat']))} %)<br>Normal et Fée : confort (+${Math.round(Math.min(8,.6*tyN(['neutre','fee'])))})</p><p class="mu">Quand le jeu est fermé, la ville gagne la moitié, jusqu’à 4 heures.</p><div class="row"><button class="b" data-d="close">Fermer</button></div>`)}
function openHaz(){const h=HZ();if(!h)return;const L=OBL.filter(o=>o.c==='amg'&&AMG[o.id][4][h.k]).sort((a,b)=>AI_(a.id).st-AI_(b.id).st||AMG[a.id][0]-AMG[b.id][0]),E=HELP.filter(q=>q[2][h.k]).map(q=>OBL.find(o=>q[0].test(o.id))).filter(Boolean),w=OBJS.filter(o=>o.hz>5).length;
 modal(`<h2>${h.ic} ${h.n}</h2><p>${h.t} Une maison mal protégée perd du confort, donc des habitants.</p><p>🛡️ Protection moyenne : <b>${AST.cov} %</b>${w?` · <b>${w}</b> maison${w>1?'s':''} à mieux protéger (signe ${h.ic} au-dessus)`:''}</p><h3>${h.a}</h3><div class="hzl">${L.map(o=>{const v=AMG[o.id];return`<div><canvas width="96" height="64" data-hz="${o.id}"></canvas><br><b>${o.fr}</b><br>−${v[4][h.k]} % à ${v[2]} cases<br>${AI_(o.id).st>C.ad.st?`🔒 ${AI_(o.id).st} ⭐`:fmtM(price(o.id))}</div>`}).join('')}</div>
 <p class="mu">Aident aussi un peu : ${E.map(o=>o.fr).join(', ')}.</p><p>Mélange les aménagements : le même en double compte moitié moins. Au niveau 1, ils compensent <b>70 %</b> au plus ; améliore-en un au niveau 2 pour monter à <b>85 %</b>, au niveau 3 pour <b>100 %</b> (outil 🔎 Infos).${(MP().B.fer||1)<1?' Près d’une ferme, ils sauvent aussi la récolte.':''}</p><div class="row"><button class="b g" data-d="amg">🛡️ Ouvrir les aménagements</button><button class="b" data-d="close">Fermer</button></div>`);
 document.querySelectorAll('[data-hz]').forEach(c=>{const m=OB[c.dataset.hz],x=c.getContext('2d'),s=Math.min(94/m.w,62/m.h,1.5);x.imageSmoothingEnabled=false;x.drawImage(IO,m.x,m.y,m.w,m.h,48-m.w*s/2,63-m.h*s,m.w*s,m.h*s)})}
let obOpen=innerWidth>700;
function hud(){const a=A(),H=$('hud'),B=$('adv');H.style.display=a?'flex':'none';B.style.display=a?'block':'none';if(!a)return;const r=AST;if(!r.kind)return;
 H.innerHTML=`<button class="b" data-h="money">💰 ${fmtM(a.m)} <small>+${Math.round(r.inc)}/min</small></button><button class="b" data-h="obj">👥 ${Math.floor(a.pop)} <small>/ ${r.cap}</small></button><button class="b" data-h="obj">😊 ${r.conf} %</button><button class="b" data-h="gyms">⭐ ${a.st}/10 <small>${RANK[a.st]}</small></button>${HZ()?`<button class="b" data-h="haz">${HZ().ic} 🛡️ ${r.cov} %</button>`:''}`;
 const L=starReq();B.innerHTML=`<div class="ah" data-h="obj">🎯 Objectifs ${obOpen?'▾':'▸'}</div>`+(obOpen?`${a.req.map((r,i)=>{const v=clamp(reqNow(r)-r.b,0,r.n);return`<div class="rq"><span>${r.tu?'👨‍🔬':'💬'} ${r.t}</span><small>${r.n>1?`${v} / ${r.n} · `:''}+${r.g} ₽${r.p?` +${r.p} 🍬`:''}${r.tu?'':` <a data-h="skip" data-i="${i}">passer</a>`}</small></div>`}).join('')}
 ${a.st<10?`<div class="st"><b>⭐ ${a.st+1}${a.st?'e':'re'} étoile : battre ${foe()}</b>${reqHtml()}<button class="b ${ready()?'g':''}" style="margin-top:5px" data-h="gyms">⚔️ ${ready()?'Défier maintenant':'Voir le défi'}</button></div>`:'<div class="st">👑 Maître de la Ligue, 10 étoiles !</div>'}`:'')}
document.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-h]');if(!t)return;e.stopPropagation();const k=t.dataset.h;if(k==='money')openMoney();else if(k==='gyms')openGyms();else if(k==='haz')openHaz();else if(k==='obj'){obOpen=!obOpen;hud()}else if(k==='skip'){C.ad.req.splice(+t.dataset.i,1);C.ad.rt=6;hud()}},true);
/* dessin : terrain fermé, bulles d'état, rayon d'action, flèches vers les visiteurs */
let GT=['',[]];
function ghostTxt(q){const m=OB[q.id];if(m.c!=='bat')return[];const k=[q.id,q.x,q.y,q.ok,clock>>0].join();if(GT[0]===k)return GT[1];const L=[],i=AI_(q.id);if(q.ok&&i.k!=='soin'&&!(RCM&&ring(q.id,q.x,q.y).some(j=>RCM[j])))L.push(['🛣️ Sans chemin : il ne marchera pas','#ffb35a']);
 if(!dragObj)L.push([`⏳ ${fmtT(buildT(q.id)/crewS())} de chantier${UNI[baseId(q.id)]?' · ⭐ unique':''}`,'#ffe9a0']);
 if(TRT[q.id]){const t=TRT[q.id],r=traitOf(q.id,q.x+m.fw/2,q.y-m.fh/2+.5,dragObj&&dragObj.o);L.push([`💚 ${VOI[t[0]][0]} ${trName(q.id)} : ${trTxt(q.id)} ${r.p?'✔':''}`,r.p?'#8dff8d':'#cfc6b4']);L.push([`💔 ${VOI[t[2]][0]} ${trName(q.id,1)} : ${trTxt(q.id,1)} ${r.m?'✖':''}`,r.m?'#ff8d7d':'#cfc6b4'])}GT=[k,L];return L}
function advDraw(x0,y0,x1,y1,ghost){const b=bound(),X=b*TS;
 for(const o of OBJS){if(OB[o.id].c!=='bat'||o.x>x1||o.y<y0-2)continue;const m=OB[o.id],i=AI_(o.id);let t='';if(!o.lk)t='🚫';else if(o.r)t='';else if(i.k==='mais'&&o.hz>5&&o.cf<85)t=HZ().ic;else if(i.k==='mais'&&o.cf<50)t='😟';if(t){g.fillStyle='#000';g.font='24px sans-serif';g.textAlign='center';g.fillText(t,(o.x+m.fw/2)*TS,(o.y+1)*TS-m.h-2+Math.sin(clock*4)*2)}}
 if(ghost){const L=ghostTxt(ghost);if(L.length){const m=OB[ghost.id],z=1/cam.z;g.font=`bold ${13*z}px "Trebuchet MS",sans-serif`;const w=Math.max(...L.map(l=>g.measureText(l[0]).width))+14*z,X=(ghost.x+m.fw/2)*TS-w/2,Y=(ghost.y+1)*TS+6*z;g.fillStyle='rgba(34,24,15,.86)';g.beginPath();g.roundRect(X,Y,w,(L.length*18+8)*z,6*z);g.fill();g.textAlign='left';L.forEach((l,k)=>{g.fillStyle=l[1];g.fillText(l[0],X+7*z,Y+(17+18*k)*z)})}
  const i=AI_(ghost.id),m=OB[ghost.id],r=i.k==='mais'?0:i.r||(hzGives(ghost.id)&&i.k!=='bat'&&HZ()?hzOf(ghost.id,HZ().k)[1]:0)||(i.k==='ferme'?8:i.k==='deco'?8:0);if(r){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.arc((ghost.x+m.fw/2)*TS,(ghost.y-m.fh/2+.5)*TS+16,r*TS,0,7);g.stroke();g.setLineDash([])}}
 siteBars();landDraw()}
function arrows(){for(const v of VIS){const sx=(v.x*TS-cam.x)*cam.z,sy=(v.y*TS-20-cam.y)*cam.z;if(sx>0&&sy>0&&sx<VW&&sy<VH)continue;const ax=clamp(sx,26,VW-26),ay=clamp(sy,60,VH-26),r=Math.atan2(sy-ay,sx-ax);g.save();g.translate(ax,ay);g.fillStyle='#ffd24a';g.strokeStyle='#22180f';g.lineWidth=3;g.beginPath();g.arc(0,0,15,0,7);g.fill();g.stroke();g.fillStyle='#e8412c';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('!',0,6);g.rotate(r);g.fillStyle='#ffd24a';g.beginPath();g.moveTo(24,0);g.lineTo(15,-7);g.lineTo(15,7);g.fill();g.restore();v.ax=ax;v.ay=ay}}
/* ---------- générateur d'îles : grandes cartes naturelles, carte au hasard, île sur mesure ---------- */
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* bruit doux (0 à 1), plusieurs échelles */
function noiseF(seed){const h=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(seed|0,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296},s=t=>t*t*(3-2*t),v=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=s(x-a),w=s(y-b);return(h(a,b)*(1-u)+h(a+1,b)*u)*(1-w)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*w};return(x,y,o=4)=>{let t=0,k=.5,m=0;for(let i=0;i<o;i++){t+=k*v(x,y);m+=k;x=x*2+17.3;y=y*2+9.1;k*=.5}return t/m}}
const TAILLE=[[96,60],[120,76],[144,90]];
/* forme, terre %, îles, côtes découpées, relief, eau douce, forêt : 0 à 100 (îles : 1 à 12) */
const PRE=[{f:'pen',terre:52,iles:1,cotes:55,relief:22,eau:45,foret:40},{f:'cote',terre:56,iles:1,cotes:50,relief:25,eau:55,foret:95},{f:'arc',terre:38,iles:10,cotes:60,relief:15,eau:15,foret:45},{f:'cote',terre:55,iles:1,cotes:65,relief:50,eau:50,foret:45},{f:'cote',terre:56,iles:1,cotes:45,relief:35,eau:30,foret:35},{f:'ile',terre:50,iles:1,cotes:60,relief:30,eau:45,foret:40}];
/* dessin brut : 0 mer, 1 terre, 2 colline, 3 lac ou rivière, 4 lave ; F : forêt */
/* l'île la plus naturelle parmi quelques essais : 0 = parfaite ; on évite les formes de boîte et les côtes plaquées au bord */
function boite(I){const{W,H,G}=I;let a0=W,a1=0,b0=H,b1=0,ar=0,pb=0,per=0;for(let i=0;i<W*H;i++)if(G[i]){const x=i%W,y=i/W|0;ar++;if(x<a0)a0=x;if(x>a1)a1=x;if(y<b0)b0=y;if(y>b1)b1=y;if(!G[i-1]||!G[i+1]||!G[i-W]||!G[i+W]){per++;if(x<W*.05||y<H*.07||x>W*.95-1||y>H*.93-1)pb++}}return Math.max(0,ar/((a1-a0+1)*(b1-b0+1))-.68)*4+Math.max(0,pb/per-.09)*3}
function rawIsle(p){let b=null;for(let k=0;k<9;k++){const I=rawOne(p,p.seed+k*7919),q=boite(I);if(!b||q<b[0])b=[q,I];if(q<=.02)break}return b[1]}
function rawOne(p,sd){const[W,H]=TAILLE[p.t??2],R=mul(sd),n=noiseF(sd),n2=noiseF(sd+77),n3=noiseF(sd+991),N=W*H,f=new Float32Array(N),q=W/144,am=.35+p.cotes/100*1.15,cy=H*(.42+R()*.16),st=[W*.13,cy];
 const K=[[st[0]+4*q,cy,16*q]];for(let k=0;k<400&&K.length<p.iles;k++){const x=W*(.12+R()*.8),y=H*(.12+R()*.76),r=(9+R()*13)*q;if(K.every(c=>Math.hypot(c[0]-x,(c[1]-y)*1.15)>(c[2]+r)*.92))K.push([x,y,r])}
 // forme générale : contour penché, grands golfes et caps
 const th0=(R()-.5)*.75,ca=Math.cos(th0),sa=Math.sin(th0),cx=W*(p.f==='cote'?.53:.51),ph=R()*6.28,GO=[];if(p.f!=='arc'){const ng=2+(R()*3|0)+(p.cotes>70?1:0),a0=R()*6.28;for(let k=0;k<ng*2-1;k++){let a=a0+k*6.28/(ng*2-1)+(R()-.5)*.7;const c=Math.cos(a),e=Math.sin(a),west=c<-.72,gf=k%2===0;if(west&&gf)continue;GO.push([W*(.5+c*.43),H*(.5+e*.44),(gf?9+R()*13:7+R()*7)*q,gf?-(1.3+R()*1.1):.9+R()*.7])}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,wx=x+(n2(x/26,y/26,3)-.5)*26,wy=y+(n2(x/26+50,y/26+8,3)-.5)*22,u=wx/W,v=wy/H;let s;
  if(p.iles>1||p.f==='arc'){s=-2;for(const c of K)s=Math.max(s,1-Math.hypot(wx-c[0],(wy-c[1])*1.1)/c[2]);s=Math.max(s,-1)}
  else{const X=(wx-cx)/W,Y=(wy-H/2)/W,a=X*ca+Y*sa,b=(Y*ca-X*sa);
   if(p.f==='pen'){const t=clamp(u,0,1),hw=.16+.27*t,c=.5+(cy/H-.5)*(1-t)+Math.sin(t*5+ph)*.09*(1-t*.4);s=1-((v-c)/hw)**2-Math.max(0,(.1-u)*14)-Math.max(0,(u-.86)*8)}
   else s=1-(a/(p.f==='cote'?.47:.43))**2-(b/(.29+(p.f==='cote'?.02:0)))**2}
  s+=(n2(x/(44*q)+200,y/(38*q)+90,2)-.5)*(p.f==='arc'?.7:2.1);for(const g of GO){const d=((wx-g[0])**2+(wy-g[1])**2)/g[2]**2;if(d<6)s+=g[3]*Math.exp(-d)}
  s+=(n(x/(19*q),y/(19*q),5)-.5)*am*1.5;s+=1.5*Math.exp(-(((x-st[0]-5*q)/(13*q))**2+((y-cy)/(9*q))**2));
  const b=Math.min(x,W-1-x,y,H-1-y);const bb=b+(n2(x/8+30,y/8+70,3)-.5)*24*q;if(bb<12*q)s-=(12*q-bb)*.2/q;if(b<2)s-=9;f[i]=s}
 const srt=Float32Array.from(f).sort(),th=srt[Math.floor(N*(1-p.terre/100))];let L=new Uint8Array(N);for(let i=0;i<N;i++)L[i]=f[i]>th?1:0;
 L=tidy(L,W,H,14,10);
 // distance à la mer
 const D=distTo(L,W,H,0),nr=(x,y)=>((x-st[0]-6*q)/(17*q))**2+((y-cy)/(10*q))**2<1,G=L.slice();
 // collines
 const hl=[];for(let i=0;i<N;i++){const x=i%W,y=i/W|0;if(L[i]&&D[i]>3&&!nr(x,y))hl.push([n3(x/17,y/14,4)+Math.min(D[i],14)*.006,i])}
 hl.sort((a,b)=>b[0]-a[0]);const nb=Math.round(hl.length*p.relief/100*.34);{const h=new Uint8Array(N);for(let k=0;k<nb;k++)h[hl[k][1]]=1;tidy(h,W,H,14,10);for(let i=0;i<N;i++)if(h[i]&&G[i]===1&&!nr(i%W,i/W|0)&&D[i]>2)G[i]=2}
 // rivières : de l'intérieur vers la mer
 const wet=p.m===4?0:Math.round(p.eau/100*3+R()*.4),inn=[];for(let i=0;i<N;i++)if(D[i]>9&&!nr(i%W,i/W|0))inn.push(i);
 for(let k=0;k<wet&&inn.length;k++){let b=inn[R()*inn.length|0];for(let t=0;t<12;t++){const c=inn[R()*inn.length|0];if(D[c]>D[b])b=c}let x=b%W,y=b/W|0,a=R()*6.28;const P=[];let ok=false;
  for(let s=0;s<260;s++){const i=(y|0)*W+(x|0);if(x<1||y<1||x>=W-1||y>=H-1||!L[i]){ok=true;break}if(nr(x,y))break;P.push([x,y]);let gx=0,gy=0;for(let d=0;d<12;d++){const t=d*.5236,X=Math.round(x+Math.cos(t)*4),Y=Math.round(y+Math.sin(t)*4);if(X<0||Y<0||X>=W||Y>=H)continue;const w=D[i]-D[Y*W+X];gx+=Math.cos(t)*w;gy+=Math.sin(t)*w}const g=Math.atan2(gy,gx)+(n3(x/9+k*31,y/9,3)-.5)*4.6;a+=Math.atan2(Math.sin(g-a),Math.cos(g-a))*.35;x+=Math.cos(a)*.8;y+=Math.sin(a)*.8}
  if(ok&&P.length>9)P.forEach(([X,Y],z)=>{const r=1.05+.9*z/P.length;for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)if(b*b+c*c<=r*r){const i=(Y+b|0)*W+(X+c|0);if(G[i]===1||G[i]===2)G[i]=3}})}
 for(let i=0;i<N;i++)if(G[i]===3&&D[i]<=2+Math.round(n3(i%W/3,(i/W|0)/3,2)*2))G[i]=0;
 // lacs, oasis ou lave
 const lk=Math.round(p.eau/100*7+(p.m===5?2:0));let made=0;for(let t=0;t<300&&made<lk&&inn.length;t++){const i=inn[R()*inn.length|0],x=i%W,y=i/W|0,rx=(3.4+R()*4)*Math.sqrt(q),ry=rx*(.55+R()*.25),v=p.m===5&&(made<3||R()<.4)?4:3;if(D[i]<rx+2||((x-st[0])/(26*q))**2+((y-cy)/(15*q))**2<1)continue;made++;for(let b=-12;b<=12;b++)for(let c=-14;c<=14;c++){const X=x+c,Y=y+b;if(X<1||Y<1||X>=W-1||Y>=H-1)continue;const j=Y*W+X;if((c/rx)**2+(b/ry)**2+(n2(X/5,Y/5,2)-.5)*1.1<1&&G[j]&&D[j]>2)G[j]=v}}
 ondule(G,W,H,R);
 const F=new Uint8Array(N),fo=[];for(let i=0;i<N;i++)if(G[i]===1&&!nr(i%W,i/W|0))fo.push([n2(i%W/13+90,(i/W|0)/12+40,4),i]);fo.sort((a,b)=>b[0]-a[0]);const nf=Math.round(fo.length*p.foret/100*.72);for(let k=0;k<nf;k++)F[fo[k][1]]=1;
 return{W,H,G,F,p}}
/* aucune ligne droite de plus de 7 cases entre deux sols : on y creuse ou on y pousse une petite bosse */
function ondule(G,W,H,R,ok){const set=(i,j)=>{if(!ok||ok(G[i])&&ok(G[j]))G[i]=G[j]};const MX=7;for(let t=0;t<14;t++){let n=0;for(const v of t%2?[1,0]:[0,1]){const A_=v?W:H,B_=v?H:W,at=(a,b)=>v?b*W+a:a*W+b;for(let a=2;a<A_-1;a++){let k=0;for(let b=0;b<=B_;b++){const cut=b<B_&&G[at(a,b)]!==G[at(a-1,b)]&&(!ok||ok(G[at(a,b)])&&ok(G[at(a-1,b)]));if(cut){k++;if(b<B_-1)continue}if(k>MX){n++;const e=cut?b+1:b,s0=e-k;let q=s0+2+(R()*3|0);while(q<e-2){const w=2+(R()*3|0),up=R()<.5,to=Math.min(q+w,e-1);for(let c=q;c<to;c++){const i=at(a,c),j=at(a-1,c);if(up)set(i,j);else set(j,i)}if(w>3&&a>3&&a<A_-3)for(let c=q+1;c<to-1;c++){const i=at(a+1,c),j=at(a-2,c);if(up)set(i,at(a,c));else set(j,at(a-1,c))}q+=w+3+(R()*3|0)}}k=0}}}if(!n)break}
 if(ok)return G;for(let i=0;i<W;i++)G[i]=G[(H-1)*W+i]=0;for(let y=0;y<H;y++)G[y*W]=G[y*W+W-1]=0;return G}
/* bords adoucis, îlots et mares minuscules retirés */
function tidy(L,W,H,mi,mo){for(let k=0;k<3;k++){const Q=L.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0,c=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H)continue;c++;s+=Q[Y*W+X]}L[y*W+x]=s*2>c?1:s*2<c?0:Q[y*W+x]}}
 const S=new Uint8Array(W*H);for(let i=0;i<W*H;i++)if(!S[i]){const v=L[i],C_=[i];S[i]=1;let edge=0;for(let k=0;k<C_.length;k++){const j=C_[k],x=j%W;if(!x||x===W-1||j<W||j>=W*H-W)edge=1;for(const m of[x?j-1:-1,x<W-1?j+1:-1,j-W,j+W])if(m>=0&&m<W*H&&!S[m]&&L[m]===v){S[m]=1;C_.push(m)}}if(!edge&&C_.length<(v?mi:mo))for(const j of C_)L[j]=1-v}return L}
function distTo(L,W,H,v){const D=new Int16Array(W*H).fill(999),Q=[];for(let i=0;i<W*H;i++)if(L[i]===v){D[i]=0;Q.push(i)}for(let k=0;k<Q.length;k++){const j=Q[k],x=j%W;for(const m of[x?j-1:-1,x<W-1?j+1:-1,j-W,j+W])if(m>=0&&m<W*H&&D[m]>D[j]+1){D[m]=D[j]+1;Q.push(m)}}return D}
/* dessin brut -> vrais sols : plage, prés, oasis, terre brûlée */
function finIsle(I){const{W,H,G,F,p}=I,N=W*H,M=MAPS[p.m],g=SI[M.g],n=noiseF(p.seed+5),gr=new Array(N),sea=distTo(G,W,H,0),lac=distTo(G,W,H,3),lav=p.m===5?distTo(G,W,H,4):null;
 for(let i=0;i<N;i++){const x=i%W,y=i/W|0,v=G[i];if(v===0)gr[i]=SI.eau;else if(v===2)gr[i]=SI.colline;else if(v===3)gr[i]=p.m===3?SI.glace:SI.lagon;else if(v===4)gr[i]=SI.lave;else{let s=g;const k=n(x/13,y/11,2);if(M.beach&&sea[i]<=1+Math.round(n(x/8,y/8,2)*2.4))s=SI.plage;else if(p.m===4&&lac[i]<=2+Math.round(k*3))s=SI.herbe;else if(p.m===5&&lav[i]<=4+k*7)s=SI.prairie;else if((p.m===0||p.m===2||p.m===5)&&sea[i]>4){if(k>.66)s=SI.herbe3;else if(k<.3)s=SI.fleuri}else if(p.m===1&&k>.56)s=SI.herbe3;gr[i]=s}}
 const PS=new Set([g,SI.herbe3,SI.fleuri,SI.prairie,SI.herbe].filter(v=>v!==SI.plage));ondule(gr,W,H,mul(p.seed+3),v=>PS.has(v));
 for(let k=0;k<4;k++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,v=gr[i];if(gr[i-1]!==v&&gr[i+1]!==v){gr[i]=gr[i-1]}else if(gr[i-W]!==v&&gr[i+W]!==v)gr[i]=gr[i-W]}
 return gr}
/* départ : la première zone plate assez grande en partant de l'ouest */
function startAt(I,gr){const{W,H}=I,flat=i=>!WAT.has(gr[i])&&gr[i]!==SI.colline&&gr[i]!==SI.lave;for(const[w,h]of[[20,10],[17,9]]){let b=null;const T=new Int32Array((W+1)*(H+1));for(let y=0;y<H;y++)for(let x=0;x<W;x++)T[(y+1)*(W+1)+x+1]=(flat(y*W+x)?1:0)+T[y*(W+1)+x+1]+T[(y+1)*(W+1)+x]-T[y*(W+1)+x];
  for(let x=1;x+w<W;x++)for(let y=1;y+h<H;y++)if(T[(y+h)*(W+1)+x+w]-T[y*(W+1)+x+w]-T[(y+h)*(W+1)+x]+T[y*(W+1)+x]===w*h){const d=x+Math.abs(y+h/2-H/2)*.35;if(!b||d<b[0])b=[d,x,y]}if(b)return[b[1]+1,b[2]+5]}return null}
const usable=gr=>gr.reduce((t,s)=>t+(!WAT.has(s)&&s!==SI.colline&&s!==SI.lave?1:0),0);
const ISMIN=900;
/* ville prête à jouer. Le terrain ouvert à chaque étoile dépend de la terre, pas des colonnes */
function isleCity(name,I){const{W,H,F,p}=I,gr=finIsle(I),s0=startAt(I,gr),U=usable(gr);if(!s0||U<ISMIN)return null;const M=MAPS[p.m],R=mul(p.seed+13),[sx,sy]=s0,base=enc(gr),d={};for(const n of M.p)d[n]=1;
 const col=[];let t=0;for(let x=0;x<W;x++){for(let y=0;y<H;y++){const s=gr[y*W+x];if(!WAT.has(s)&&s!==SI.colline&&s!==SI.lave)t++}col.push(t)}
 const zb=[.13,.2,.27,.35,.43,.51,.6,.7,.85,1,1].map((q,k)=>{const need=Math.min(U,Math.max(q*U,700+k*180));let x=col.findIndex(v=>v>=need);return x<0||k>8?W:Math.min(W,Math.max(x+1,sx+20+k))});
 const c={name:name||M.city,W,H,g:'',o:[],p:[],h:[],night:0,snow:M.snow||0,ad:{ld:1,seed:p.seed,map:p.m,b:base,s0,zb,pk:Math.round(clamp(.75+(U-2000)/4800,.4,1)*100)/100,m:M.m,sp:0,st:0,bd:0,v10:1,v100:1,v11:1,d,tr:{},wt:{},req:[],step:0,pop:0,t:0,last:Date.now(),won:0,bt:40,pt:120}};
 for(let x=sx-1;x<sx+17;x++)gr[(sy+1)*W+x]=SI[M.road];c.g=enc(gr);
 const occ=new Uint8Array(W*H),free=(x,y,w,h)=>{for(let b=y-h+1;b<=y;b++)for(let a=x;a<x+w;a++)if(a<0||b<0||a>=W||b>=H||occ[b*W+a])return false;return true},put=(id,x,y)=>{const m=OB[id];if(!m||!free(x,y,m.fw,m.fh))return;for(let b=y-m.fh+1;b<=y;b++)for(let a=x;a<x+m.fw;a++)occ[b*W+a]=1;c.o.push([id,x,y])};
 put('centre',sx,sy);put('lampeP',sx+8,sy);put('banc',sx+9,sy+3);
 const VG=M.V.filter(v=>v[0]!=='plage'||M.g==='plage'),VP=M.V.find(v=>v[0]==='plage'),T={};for(const[s,L]of VG)T[SI[s]]=L;const G0=T[SI[M.g]]||VG[0][1];
 const cap=180+Math.round(p.foret*4.6*Math.sqrt(W*H/12960)),near=(x,y)=>x>sx-5&&x<sx+22&&y>sy-8&&y<sy+7;
 for(let k=0;k<W*H*2&&c.o.length<cap;k++){const x=1+R()*(W-5)|0,y=2+R()*(H-4)|0,i=y*W+x,s=gr[i];if(near(x,y))continue;const fo=F[i];if(s===SI.plage&&M.g!=='plage'){if(R()<.05&&VP&&gr[i+1]===s&&gr[i+2]===s&&free(x-1,y+1,5,3))put(VP[1][R()*VP[1].length|0],x,y);continue}
  if(WAT.has(s)||s===SI.colline||s===SI.lave||s===SI.glace||ROAD.has(s)||!fo&&R()>.02)continue;let ok=true;for(let a=0;a<3&&ok;a++)for(let b=-1;b<=0;b++){const q=gr[i+a+b*W];if(WAT.has(q)||q===SI.colline||q===SI.lave)ok=false}if(ok&&free(x,y,3,2)){const L=T[s]||G0;put(L[R()*L.length|0],x,y)}}
 c.p=M.p.map((n,k)=>[n,sx+[4,7,11][k],sy+[2,2,3][k]]);
 for(const q of c.p)if(WATER_ONLY.has(q[0])){let b=null;for(let i=0;i<W*H;i++)if(gr[i]===SI.eau){const x=i%W,y=i/W|0,D=Math.hypot(x-sx,y-sy);if(x<zb[0]&&(!b||D<b[0]))b=[D,x,y]}if(b){q[1]=b[1];q[2]=b[2]}else{q[0]=[1,16,25].find(n=>SHEETS.P[n]&&!d[n]);d[q[0]]=1}}
 return c}
const rndSeed=()=>1+Math.floor(Math.random()*999999);
const preIsle=(m,seed,t=2)=>rawIsle({...PRE[m],m,seed,t});
/* une île tirée du générateur est toujours jouable : sinon on essaie la suivante */
function sureCity(name,p){for(let k=0;k<40;k++){const c=isleCity(name,rawIsle({...p,seed:p.seed+k}));if(c)return c}return null}
function rndParams(){const m=ri(6),f=['pen','cote','ile','ile','arc'][ri(5)],il=f==='arc'?3+ri(9):Math.random()<.25?2+ri(3):1;return{m,f,terre:Math.round(f==='arc'?rnd(28,44):rnd(36,57)),iles:il,cotes:Math.round(rnd(25,95)),relief:Math.round(rnd(5,65)),eau:Math.round(rnd(5,85)),foret:Math.round(rnd(10,95)),t:2,seed:rndSeed()}}
/* ---------- atelier : réglages et pinceau ---------- */
let ED=null,SCOL=null;
function solCol(){if(SCOL)return SCOL;const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d',{willReadFrequently:true});return SCOL=SOLS.map((s,i)=>{x.clearRect(0,0,1,1);x.drawImage(ISOL,SX(i)+32,SY(i)+32,32,32,0,0,1,1);const d=x.getImageData(0,0,1,1).data;return[d[0],d[1],d[2]]})}
function drawIsle(cv,I,gr){const{W,H,F}=I,col=solCol(),s=Math.max(1,Math.round(cv.dataset.z||2));cv.width=W*s;cv.height=H*s;const x=cv.getContext('2d'),im=x.createImageData(W*s,H*s),d=im.data;for(let y=0;y<H*s;y++)for(let a=0;a<W*s;a++){const i=(y/s|0)*W+(a/s|0),c=col[gr[i]],v=gr[i],tr=F[i]&&!WAT.has(v)&&v!==SI.colline&&v!==SI.lave&&v!==SI.plage&&v!==SI.glace&&((a>>1)+(y>>1))%2===0,k=(y*W*s+a)*4;d[k]=tr?c[0]*.55:c[0];d[k+1]=tr?c[1]*.68:c[1];d[k+2]=tr?c[2]*.55:c[2];d[k+3]=255}x.putImageData(im,0,0);return x}
function edStart(x,s0,s){if(!s0)return;x.fillStyle='#e8412c';x.strokeStyle='#fff';x.lineWidth=Math.max(1,s/2);x.beginPath();x.arc((s0[0]+3)*s,(s0[1]-1)*s,2.4*s,0,7);x.fill();x.stroke()}
const BIO=[['🌼','Prairie'],['🌲','Forêt'],['🏝️','Tropiques'],['❄️','Neige'],['🏜️','Désert'],['🌋','Volcan']];
const EDS=[['terre','🟩 Terre','🌊 Eau',20,58],['iles','🏝️ Une île','12 îles',1,12],['cotes','〰️ Côtes lisses','découpées',0,100],['relief','⛰️ Peu de collines','beaucoup',0,100],['eau','💧 Peu de lacs et rivières','beaucoup',0,100],['foret','🌲 Peu d’arbres','beaucoup',0,100]];
const BRS=[[1,'🟩','Terre'],[0,'🌊','Mer'],[3,'💧','Lac'],[2,'⛰️','Colline'],[5,'🌲','Forêt'],[6,'🪓','Sans arbres'],[4,'🌋','Lave']];
function openIsle(rnd_){ED={p:rnd_?rndParams():{...PRE[5],m:0,t:2,seed:rndSeed()},tab:'reg',br:1,sz:5,h:[],own:false,rnd:rnd_};ED.I=rawIsle(ED.p);edDraw()}
function edDraw(){const e=ED,p=e.p;modal(`<h2>${e.rnd?'🎲 Carte au hasard':'🏝️ Crée ton île'}</h2><canvas id="edc" data-z="4"></canvas><div id="edi" class="mu"></div><div class="row"><button class="b ${e.tab==='reg'?'on':''}" data-d="edt:reg">🎚️ Réglages</button><button class="b ${e.tab==='pin'?'on':''}" data-d="edt:pin">🖌️ Peindre</button><button class="b" data-d="edr">🎲 Au hasard</button><button class="b" data-d="edu" ${e.h.length?'':'disabled'}>↶ Annuler</button></div>
 <div class="row">${BIO.map((b,k)=>`<button class="b ${p.m===k?'on':''}" data-d="edm:${k}">${b[0]} ${b[1]}</button>`).join('')}</div>
 ${e.tab==='reg'?`<div class="eds">${EDS.map(([k,a,b,lo,hi])=>`<label><span>${a}</span><input type="range" min="${lo}" max="${hi}" value="${k==='terre'?lo+hi-p.terre:p[k]}" data-ed="${k}"><span>${b}</span></label>`).join('')}</div><div class="row">${['Petite','Moyenne','Grande'].map((n,k)=>`<button class="b ${p.t===k?'on':''}" data-d="edz:${k}">${n}</button>`).join('')}<button class="b" data-d="edn">🔄 Autre forme</button></div>${e.own?'<p class="mu">Changer un réglage refait l’île et efface ton dessin (↶ pour revenir).</p>':''}`
 :`<div class="row">${BRS.filter(b=>b[0]!==4||p.m===5).map(b=>`<button class="b ${e.br===b[0]?'on':''}" data-d="edb:${b[0]}">${b[1]} ${b[2]}</button>`).join('')}</div><div class="row"><span>Pinceau</span>${[2,5,9,15].map(z=>`<button class="b ${e.sz===z?'on':''}" data-d="eds:${z}">${z}</button>`).join('')}<button class="b" data-d="edo">✨ Côtes naturelles</button><button class="b" data-d="edv:0">🌊 Tout en mer</button><button class="b" data-d="edv:1">🟩 Tout en terre</button></div>`}
 <p class="mu">✨ ${MAPS[p.m].bt}${HAZ[p.m]?` ${HAZ[p.m].ic} ${HAZ[p.m].n}.`:''} On commence à l’ouest (point rouge), et tu achètes ensuite les parcelles voisines.</p><div class="row"><input id="edname" maxlength="24" placeholder="${MAPS[p.m].city}" value="${(e.name||'').replace(/"/g,'&quot;')}"><button class="b g" data-d="edgo">▶️ Jouer</button><button class="b" data-d="maps">Retour</button></div>`);
 edPrev();const c=$('edc');c.onpointerdown=v=>{if(e.tab!=='pin'){e.tab='pin';edDraw();return}edPush();e.own=true;c.setPointerCapture(v.pointerId);e.dn=1;e.l=null;edBr(v)};c.onpointermove=v=>{if(e.dn)edBr(v)};c.onpointerup=c.onpointercancel=()=>{if(e.dn){e.dn=0;edPrev();const u=document.querySelector('[data-d="edu"]');if(u)u.disabled=false}};
 document.querySelectorAll('[data-ed]').forEach(r=>{r.oninput=()=>{const k=r.dataset.ed,v=+r.value;if(!e.drag){edPush();e.drag=1}p[k]=k==='terre'?+r.min+ +r.max-v:v;if(k==='iles'&&v>1)p.f='arc';else if(k==='iles')p.f='ile';clearTimeout(e.to);e.to=setTimeout(()=>{e.I=rawIsle(p);e.own=false;edPrev()},40)};r.onchange=()=>{e.drag=0;const u=document.querySelector('[data-d="edu"]');if(u)u.disabled=false}});$('edname').oninput=()=>e.name=$('edname').value}
function edPush(){const e=ED;e.h.push({G:e.I.G.slice(),F:e.I.F.slice(),W:e.I.W,H:e.I.H,p:{...e.p},own:e.own});if(e.h.length>25)e.h.shift()}
function edPrev(){const e=ED,c=$('edc');if(!c)return;const gr=finIsle(e.I),x=drawIsle(c,e.I,gr),s0=startAt(e.I,gr),U=usable(gr);e.ok=!!s0&&U>=ISMIN;edStart(x,s0,4);const w=gr.reduce((t,s)=>t+(s===SI.eau?1:0),0)/gr.length;$('edi').innerHTML=e.ok?`🟩 ${Math.round(100-w*100)} % de terre · 🌊 ${Math.round(w*100)} % de mer · ${fmtN(U)} cases à construire · île n° ${e.p.seed}`:s0?`⚠️ Trop petit pour une ville : ajoute de la terre (${fmtN(U)} cases sur ${fmtN(ISMIN)}).`:'⚠️ Il faut une zone de terre plate d’au moins 17 cases sur 9 pour le départ.';const b=document.querySelector('[data-d="edgo"]');if(b)b.disabled=!e.ok}
const fmtN=n=>Math.round(n).toLocaleString('fr-FR');
function edBr(v){const e=ED,c=$('edc'),r=c.getBoundingClientRect(),{W,H,G,F}=e.I,x=(v.clientX-r.left)/r.width*W,y=(v.clientY-r.top)/r.height*H,l=e.l||[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-l[0],y-l[1])));e.l=[x,y];const g=c.getContext('2d'),R=e.sz/2,CO={0:'#3a78c8',1:'#8fd36f',2:'#a07a4c',3:'#6fc3ea',4:'#e0561f',5:'#3f8f3a',6:'#8fd36f'};
 for(let k=1;k<=n;k++){const X=l[0]+(x-l[0])*k/n,Y=l[1]+(y-l[1])*k/n;for(let b=Math.floor(Y-R);b<=Y+R;b++)for(let a=Math.floor(X-R);a<=X+R;a++){if(a<0||b<0||a>=W||b>=H||(a+.5-X)**2+(b+.5-Y)**2>R*R+.3)continue;const i=b*W+a;if(e.br===5){if(G[i]!==1)continue;F[i]=1}else if(e.br===6)F[i]=0;else{G[i]=e.br;if(e.br!==1)F[i]=0}g.fillStyle=CO[e.br];g.fillRect(a*4,b*4,4,4)}}}
const EDACT={maps:()=>openMaps(mapFirst),isle:k=>openIsle(k==='1'),edt:k=>{ED.tab=k;edDraw()},edb:k=>{ED.br=+k;edDraw()},eds:k=>{ED.sz=+k;edDraw()},
 edm:k=>{edPush();ED.p.m=+k;ED.I.p=ED.p;if(!ED.own)ED.I=rawIsle(ED.p);else if(+k!==5)for(let i=0;i<ED.I.G.length;i++)if(ED.I.G[i]===4)ED.I.G[i]=3;edDraw()},
 edz:k=>{edPush();ED.p.t=+k;ED.I=rawIsle(ED.p);ED.own=false;edDraw()},edn:()=>{edPush();ED.p.seed=rndSeed();ED.I=rawIsle(ED.p);ED.own=false;edDraw()},edr:()=>{edPush();const t=ED.p.t;ED.p={...rndParams(),t};ED.I=rawIsle(ED.p);ED.own=false;edDraw()},
 edv:k=>{edPush();ED.I.G.fill(+k);ED.I.F.fill(0);ED.own=true;ED.br=+k?0:1;edDraw()},edu:()=>{const h=ED.h.pop();if(!h)return;ED.p=h.p;ED.own=h.own;ED.I={W:h.W,H:h.H,G:h.G,F:h.F,p:h.p};edDraw()},
 edo:()=>{edPush();const{W,H,G,F}=ED.I,sd=rndSeed(),n=noiseF(sd),A=G.slice(),B=F.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=clamp(Math.round(x+(n(x/9,y/9,3)-.5)*13),0,W-1),Y=clamp(Math.round(y+(n(x/9+60,y/9+30,3)-.5)*13),0,H-1);A[y*W+x]=G[Y*W+X];B[y*W+x]=F[Y*W+X]}ondule(A,W,H,mul(sd));ED.I.G=A;ED.I.F=B;ED.own=true;edDraw()},
 edgo:()=>{if(!ED.ok)return;ED.I.p=ED.p;const c=isleCity((ED.name||'').trim(),ED.I);if(c)startCity(c)}};
/* ---------- chantiers : temps de construction et Pokémon ouvriers ---------- */
/* bâtiments uniques : un seul par ville, durée en minutes */
const UNI={stade:60,tourradio:60,j_pokeathlon:180,g_espace:180,g_dome:120,g_pyramide:120,g_palais:120,g_sylphe:120,s_galaxie:120,s_tele:120,s_chateauL:120,chateau_A149A148:120,palais_A152A153:120,j_radio:120,j_grandhall:90,j_grandmagJ:90,j_chetiflor:90,pagode:90,magasin:90,g_celadon:90,s_dome:90};
function buildT(id){const b=baseId(id);if(UNI[b])return UNI[b]*60;const i=AI_(id),c=LOOK[id]?LOOK[id].c:i.c;return Math.round(i.k==='mais'&&c<=1000?3+(c/1000)**2*12:clamp(c*.03,4,300))}
const crewN=()=>tyN(['combat','sol','roche','acier']),crewS=()=>1+Math.min(1,.08*crewN());
const fmtT=s=>{s=Math.max(0,Math.ceil(s));if(s<60)return s+' s';if(s<600)return Math.floor(s/60)+' min'+(s%60?' '+s%60+' s':'');const m=Math.ceil(s/60);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')};
function startB(o){if(OB[o.id].c!=='bat')return;o.r=o.rt=buildT(o.id);JT=0}
/* amélioration : le bâtiment continue de marcher pendant les travaux */
function upStart(o,g=1){const p=upPrice(o,g),n=g&&upNext(o);if(o.r||(o.l||0)>=2||C.ad.m<p||C.ad.st<upSt(o,g))return false;if(n){const s=[o.id,o.x,o.y];if(!swapLook(o,n))return false;[o.id,o.x,o.y]=s;rebuildOcc();advCalc()}pay(p);o.u=g?2:1;o.r=o.rt=Math.max(5,Math.min(1200,Math.round(buildT(n||o.id)*.6)));JT=0;return true}
function endB(o){const u=o.u;delete o.r;delete o.rt;delete o.u;if(u){const n=u===2&&upNext(o);if(n&&!swapLook(o,n))toast(`🏗️ ${OB[o.id].fr} n’a plus la place de grandir : il garde son allure.`);o.l=(o.l||0)+1}toast(`🎉 ${OB[o.id].fr} : ${u?'amélioration terminée':'construction terminée'} !`);sfx('new');burst((o.x+OB[o.id].fw/2)*TS,o.y*TS-24);aDirty=1;miniDirty=1}
let JT=0;
function workB(dt){const s=crewS();let fin=0;for(const o of OBJS.slice())if(o.r){o.r-=dt*s;if(o.r<=0){endB(o);fin=1}}if(fin){advCalc();habCalc();save();hud()}JT-=dt;if(JT<=0){JT=1;jobs()}}
/* 1 à 4 Pokémon de la ville par chantier ; les bâtisseurs d'abord, puis les plus proches */
function jobs(){const L=OBJS.filter(o=>o.r);for(const p of PK)if(p.job&&(!p.job.o.r||!OBJS.includes(p.job.o))){p.job=null;p.tx=null;p.wait=.3}if(!L.length)return;const F=PK.filter(p=>!p.job&&!WATER_ONLY.has(p.n)&&!(dragObj&&dragObj.a===p)),B=new Set(['combat','sol','roche','acier']),bt=n=>B.has(DEX[n][1])||B.has(DEX[n][2]);
 for(const o of L){const m=OB[o.id],n=clamp(Math.round(m.fw/2.4),1,4),used=new Set(PK.filter(p=>p.job&&p.job.o===o).map(p=>p.job.k));for(let k=0;k<n&&F.length;k++){if(used.has(k))continue;let b=0,bs=1e9;F.forEach((p,i)=>{const s=Math.hypot(p.x-o.x,p.y-o.y)-(bt(p.n)?60:0);if(s<bs){bs=s;b=i}});const p=F.splice(b,1)[0];p.job={o,k,n,t:Math.random()};const[X,Y]=jobAt(p);if(Math.hypot(p.x-X,p.y-Y)>13){const a=Math.random()*6.28;p.x=clamp(X+Math.cos(a)*6,1,MW-1);p.y=clamp(Y+Math.abs(Math.sin(a))*6,1,MH-1)}}}}
/* place autour du chantier : devant, puis sur les côtés */
function jobAt(p){const{o,k,n}=p.job,m=OB[o.id];if(n>2&&k===n-1)return[o.x-.45,o.y+.1,2];if(n>3&&k===n-2)return[o.x+m.fw+.45,o.y+.1,1];const f=n>3?n-2:n>2?n-1:n;return[o.x+m.fw*(k+1)/(f+1),o.y+1.35,3]}
function jobMove(p,dt){const[X,Y,d]=jobAt(p),dx=X-p.x,dy=Y-p.y,L=Math.hypot(dx,dy),J=p.job;if(L>.08){const s=Math.min(L,2.6*dt);p.x+=dx/L*s;p.y+=dy/L*s;p.dir=Math.abs(dx)>Math.abs(dy)?dx<0?1:2:dy<0?3:0;p.tx=0;p.anim+=dt*8;J.on=0;return}p.tx=null;p.anim=0;p.dir=d;J.on=1;const t0=J.t;J.t+=dt*1.7;if(Math.floor(t0)!==Math.floor(J.t))for(let i=0;i<4;i++)FX.push({x:p.x*TS+(d===1?-16:d===2?16:rnd(-6,6)),y:p.y*TS-(d===3?26:10),vx:rnd(-32,32),vy:rnd(-60,-15),t:0,l:rnd(.25,.5),c:['#d9c7a0','#b89a6a','#fff'][ri(3)]})}
/* le marteau tape : levé, puis coup sec */
function drawHam(p){const J=p.job;if(!J||!J.on)return;const f=J.t%1,a=f<.7?-1.15*Math.sin(f/.7*1.57):-1.15+1.75*(f-.7)/.3,s=p.dir===1?-1:1;g.save();g.translate(p.x*TS+s*13,p.y*TS-10);g.scale(s,1);g.rotate(a);g.scale(-1,1);g.font='20px sans-serif';g.textAlign='center';g.fillStyle='#000';g.fillText('🔨',-3,-4);g.restore()}
/* bâtiment en chantier : il monte du bas vers le haut derrière un échafaudage */
function drawSite(o){const m=OB[o.id],X=Math.round(o.x*TS+(m.fw*TS-m.w)/2),Y=Math.round((o.y+1)*TS-m.h),q=clamp(1-o.r/o.rt,0,1),h=Math.max(6,Math.round(m.h*(.08+.92*q)));g.fillStyle='rgba(150,112,62,.55)';g.fillRect(o.x*TS+2,(o.y-m.fh+1)*TS+2,m.fw*TS-4,m.fh*TS-4);g.globalAlpha=.22;g.drawImage(IO,m.x,m.y,m.w,m.h,X,Y,m.w,m.h);g.globalAlpha=1;g.drawImage(IO,m.x,m.y+m.h-h,m.w,h,X,Y+m.h-h,m.w,h);
 g.strokeStyle='#6b4522';g.lineWidth=3;g.beginPath();const T=Y+m.h-h-10,n=Math.max(1,Math.round(m.w/70));for(let i=0;i<=n;i++){const x=X+3+(m.w-6)*i/n;g.moveTo(x,Y+m.h);g.lineTo(x,T)}for(let y=Y+m.h-34;y>T;y-=34){g.moveTo(X-2,y);g.lineTo(X+m.w+2,y)}g.stroke()}
function siteBars(){for(const o of OBJS)if(o.r){const m=OB[o.id],z=clamp(1/cam.z,.7,1.5),w=Math.max(64*z,Math.min(m.fw*TS*.8,130)),X=(o.x+m.fw/2)*TS-w/2,Y=(o.y+1)*TS-m.h-22*z,q=clamp(1-o.r/o.rt,0,1);g.fillStyle='#22180f';g.beginPath();g.roundRect(X-3*z,Y-3*z,w+6*z,16*z,5*z);g.fill();g.fillStyle='#4d3a26';g.fillRect(X,Y,w,10*z);g.fillStyle=o.u?'#6fc3ea':'#ffc94a';g.fillRect(X,Y,w*q,10*z);g.font=`bold ${13*z}px "Trebuchet MS",sans-serif`;g.textAlign='center';g.lineWidth=4*z;g.strokeStyle='#22180f';const t=(o.u?'⬆️ ':'🔨 ')+fmtT(o.r/crewS());g.strokeText(t,X+w/2,Y-6*z);g.fillStyle='#fff';g.fillText(t,X+w/2,Y-6*z)}}
function workHtml(o){if(!o.r)return'';const n=crewN(),w=PK.filter(p=>p.job&&p.job.o===o).map(p=>pname(p.n));return`<div class="trt"><b>${o.u?'⬆️ Amélioration':'🔨 Construction'} en cours</b><br>⏳ Encore <b>${fmtT(o.r/crewS())}</b> (le chantier avance aussi quand le jeu est fermé).<br>👷 ${w.length?w.join(', '):'Des ouvriers arrivent'}. Vitesse ×${crewS().toFixed(2).replace('.',',')}<br><span class="mu">${n} espèce${n>1?'s':''} Combat, Sol, Roche ou Acier dans la ville : chacune ajoute 8 % de vitesse, jusqu’au double.</span></div>`}
/* installe une nouvelle ville (remplace la ville vide du tout premier lancement) */
function startCity(c){if(mapFirst&&S.slots.length&&S.slots[0].ad&&S.slots[0].ad.step===0&&!S.st.placed){C=null;S.slots[0]=c;openCity(0)}else{if(S.slots.length>=6){toast('Tu as déjà 6 villes : supprimes-en une dans 🏙️ Mes villes.');return}syncCity();const n0=c.name;let q=2;while(S.slots.some(s=>s.name===c.name))c.name=n0+' '+q++;S.slots.push(c);openCity(S.slots.length-1)}save();advIntro()}
Object.assign(DACT,EDACT);
/* écran de choix de la carte */
let mapSeed=MAPS.map(()=>rndSeed()),mapFirst=false;
function openMaps(first){mapFirst=!!first;modal(`<h2>🗺️ ${first?'Bienvenue à Pokéville ! ':''}Choisis ta carte de départ</h2><p class="mu">Partout, on commence à l’ouest au bord de la mer, et tu achètes le terrain parcelle par parcelle. Plus tu as d’étoiles, plus tu peux aller loin. Le but est le même : 10 étoiles, une par champion, puis la Ligue et le Maître.</p><div class="maps"><div class="mapc iso" data-d="isle:1"><span>🎲</span><b>Carte au hasard</b><p>Une île différente à chaque fois. Tu peux relancer autant que tu veux.</p></div><div class="mapc iso" data-d="isle:0"><span>🏝️</span><b>Crée ton île</b><p>Choisis la quantité de terre et d’eau, les collines, les forêts… ou peins ton île au pinceau.</p></div></div><h3>Six cartes toutes prêtes</h3><div class="maps">${MAPS.map((M,k)=>`<div class="mapc" data-d="map:${k}"><canvas width="192" height="120" data-mp="${k}"></canvas><b>${M.ic} ${M.n}</b><em class="df${M.dif==='Facile'?0:M.dif==='Moyen'?1:2}">${M.dif}</em><p>${M.d}</p><p class="mu">✨ ${M.bt}</p>${HAZ[k]?`<p class="mu">${HAZ[k].ic} <b>${HAZ[k].n}</b>. ${HAZ[k].a}</p>`:''}<div class="mpk">${M.p.map(n=>spr(n,40)).join('')}<span>${fmtM(M.m)}</span></div></div>`).join('')}</div><div class="row"><button class="b" data-d="close">${first?'Prendre la presqu’île':'Annuler'}</button></div>`);
 drawSpr();
 document.querySelectorAll('[data-mp]').forEach(c=>{const k=+c.dataset.mp,I=preIsle(k,mapSeed[k]),gr=finIsle(I);c.dataset.z=2;const x=drawIsle(c,I,gr);edStart(x,startAt(I,gr),2)})}
function startMap(k){startCity(sureCity('',{...PRE[k],m:k,t:2,seed:mapSeed[k]}))}
function newAdventure(){if(S.slots.length>=6){toast('Tu as déjà 6 villes : supprimes-en une dans 🏙️ Mes villes.');return}openMaps(false)}
function advIntro(){const M=MP();modal(`<h2>${M.ic} Bienvenue à ${C.name} !</h2><p>Tu arrives avec <b>${fmtM(M.m)}</b> et un Centre Pokémon, au bord de la mer. Au début, tu n’as qu’un petit terrain. <b>Clique sur une parcelle voisine 🪧 pour l’acheter.</b> Autour de chez toi, il faut juste de l’argent ; plus loin, il faut aussi des étoiles.<br>🔨 Chaque bâtiment demande un temps de chantier : les Pokémon de ta ville viennent aider, et les types Combat, Sol, Roche et Acier vont plus vite.</p><p>✨ ${M.bt}</p>${HZ()?`<p>${HZ().ic} <b>${HZ().n}</b> : ${HZ().t} ${HZ().a} Tout est dans l’onglet 🛡️ Aménagements.</p>`:''}${M.n==='Archipel'?'<p>🪵 <b>Pontons</b> : dans 🟩 Sols, peins un ponton sur la mer pour relier les îles. Il compte comme une route.</p>':''}
 <p>🏠 <b>Maisons</b> : elles amènent des habitants, donc de l’argent. Un bâtiment ne marche que si un <b>chemin</b> relié au Centre le touche : peins-le dans 🟩 Sols.<br>💚 <b>Caractère</b> : chaque maison et chaque boutique aime quelque chose et n’aime pas autre chose autour d’elle.<br>😊 <b>Confort</b> : boutique, école, décors variés et vue sur la mer remplissent les maisons.<br>❗ <b>Pokémon sauvages</b> : accueille-les. Chaque espèce attire des touristes.<br>🏅 <b>Arène</b> : bats les 8 champions avec les Pokémon de ta ville.<br>⭐ <b>But</b> : 10 étoiles. Une par champion, la 9e contre la Ligue, la 10e contre le Maître. Chacune débloque des constructions et te laisse acheter du terrain plus loin.</p><p class="mu">Outil 🔎 Infos : clique sur un bâtiment pour voir ce qu’il lui manque et l’améliorer.</p><div class="row"><button class="b g" data-d="close">C’est parti !</button></div>`)}
