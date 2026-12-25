s=open('/tmp/adv11.js',encoding='utf8').read();old=open('/tmp/traits11.js',encoding='utf8').read()
import sys;sys.path.insert(0,'gba')
from roles import R,ID
new=old.replace("magasin gare t com t`","""magasin gare t com t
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
j_neonv loi t com t`""")
assert new!=old and s.count(old)==1;s=s.replace(old,new);open('traits.js','w',encoding='utf8').write(new)
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
rep("if(id==='port'){for(","if(i.k==='port'){for(")
rep("const UPS=[2,5];\n","const UPS=[2,5];\n"+open('evo.js',encoding='utf8').read())
rep("const upPrice=o=>Math.round(AI_(o.id).c*(.9+.6*(o.l||0))/10)*10;\n","")
rep("${C.ad.m<p||C.ad.st<UPS[l]?'disabled':''}>⬆️ Améliorer (${C.ad.st<UPS[l]?`${UPS[l]} ⭐`:fmtM(p)})</button>`)","${C.ad.m<p||C.ad.st<upSt(o)?'disabled':''}>⬆️ Améliorer (${C.ad.st<upSt(o)?`${upSt(o)} ⭐`:fmtM(p)})</button>`);if(upNext(o)&&C.ad.st>=upSt(o,0)){const p0=upPrice(o,0);R.push(`<button class=\"b\" data-d=\"up:0\" ${C.ad.m<p0?'disabled':''}>Garder la même allure (${fmtM(p0)})</button>`)}")
rep(" modal(h+`<div class=\"row\" style=\"clear:both\">${R.join('')}"," if(m.c==='bat')h+=famHtml(o);\n modal(h+`<div class=\"row\" style=\"clear:both\">${R.join('')}")
rep("m.w*s,m.h*s)}\nconst UPS","m.w*s,m.h*s);thumbs()}\nconst UPS")
rep("const bs=OBL.filter(o=>o.c==='bat'&&","const bs=OBL.filter(o=>o.c==='bat'&&!HID.has(o.id)&&")
rep("const nl=k=>OBL.filter(o=>(","const nl=k=>OBL.filter(o=>!HID.has(o.id)&&(")
sv=','.join(f"{ID.get(k,'g_'+k)}:{v[3]!r}" for k,v in R.items() if len(v)>3 and v[3])
from rolesj import RJ,IJ
sv+=','+','.join(f"{IJ.get(k,'j_'+k)}:{v[3]!r}" for k,v in RJ.items() if len(v)>3 and v[3])
rep("const SV={","const SV={"+sv+",")
rep("1-.04*Math.min(5,","1-.04*Math.min(9,")
# --- chantier
rep("/* ---------- fiche d'un bâtiment ---------- */",open('terra.js',encoding='utf8').read()+"/* ---------- fiche d'un bâtiment ---------- */")
rep("${D.length?`<br>🌳 Décors","${Object.values(TER).filter(t=>t[2]===a.st).map(t=>`<br>⛏️ Chantier : <b>${t[0]} ${t[1]}</b>. ${t[4]}`).join('')}${D.length?`<br>🌳 Décors")
# --- grandes cartes, générateur, île sur mesure
rep("Des îles à relier avec des pontons. Peu de place : les étoiles demandent 25 % d’habitants en moins.","Des îles à relier avec des pontons. Moins de terre, mais la mer rapporte gros.")
rep("/* écran de choix de la carte */",open('isle.js',encoding='utf8').read()+"/* écran de choix de la carte */")
rep("Math.max(C.ad.z0||0,ZB[Math.min(10,C.ad.st)])","Math.max(C.ad.z0||0,(C.ad.zb||ZB)[Math.min(10,C.ad.st)])")
rep("BASE=advBase(C.ad.seed,C.ad.map||0)","BASE=C.ad.b?dec(C.ad.b):advBase(C.ad.seed,C.ad.map||0)")
rep("z=HH.v(x);","z=HH.v(x*95/(MW-1));")
rep("(MP().pk||1)","(C.ad.pk??MP().pk??1)")
rep("mapSeed=MAPS.map(()=>Math.random()*6)","mapSeed=MAPS.map(()=>rndSeed())")
_a=s.index("const x=c.getContext('2d'),g=advBase(mapSeed[");_b=s.index("\n",_a)
s=s[:_a]+"const k=+c.dataset.mp,I=preIsle(k,mapSeed[k]),gr=finIsle(I);c.dataset.z=2;const x=drawIsle(c,I,gr);edStart(x,startAt(I,gr),2)})}"+s[_b:]
_a=s.index(" drawSpr();const col=SOLS.map(");_b=s.index("\n",_a);s=s[:_a]+" drawSpr();"+s[_b:]
_a=s.index("function startMap(k){");_b=s.index("\n",_a);s=s[:_a]+"function startMap(k){startCity(sureCity('',{...PRE[k],m:k,t:2,seed:mapSeed[k]}))}"+s[_b:]
rep('<div class="maps">${MAPS.map(','<div class="maps"><div class="mapc iso" data-d="isle:1"><span>🎲</span><b>Carte au hasard</b><p>Une île différente à chaque fois. Tu peux relancer autant que tu veux.</p></div><div class="mapc iso" data-d="isle:0"><span>🏝️</span><b>Crée ton île</b><p>Choisis la quantité de terre et d’eau, les collines, les forêts… ou peins ton île au pinceau.</p></div></div><h3>Six cartes toutes prêtes</h3><div class="maps">${MAPS.map(')
rep(' modal(`<h2>🗺️',' modal(`<h2>🗺️',0) if 0 else None
# --- parcelles et chantiers
rep("bound=()=>A()?Math.max(C.ad.z0||0,(C.ad.zb||ZB)[Math.min(10,C.ad.st)]):MW;","bound=()=>A()?OWX:MW;")
rep("/* ---------- fiche d'un bâtiment ---------- */",open('land.js',encoding='utf8').read()+"/* ---------- fiche d'un bâtiment ---------- */")
rep("/* installe une nouvelle ville",open('work.js',encoding='utf8').read()+"/* installe une nouvelle ville")
rep(" if(x+m.fw>bound())return'🌲 Ce terrain n’est pas encore à toi : gagne une étoile.';"," if(UNI[baseId(id)]&&!moving&&OBJS.some(o=>baseId(o.id)===baseId(id)))return`⭐ ${m.fr} est unique : un seul par ville.`;")
rep("const j=yy*MW+xx,s=GR[j],pn=","const j=yy*MW+xx;if(!OWN[j])return'🪧 Ce terrain n’est pas à toi : clique dessus pour acheter la parcelle.';const s=GR[j],pn=")
rep("if(a<0||b<0||a>=bound()||b>=MH||ins(a,b))return false","if(!own(a,b)||ins(a,b))return false")
rep("if(x>=bound()||GR[i]===s||BRM.has(i))return false","if(!OWN[i]||GR[i]===s||BRM.has(i))return false")
rep("if(x>=bound()){why='🌲 Ce terrain n’est pas encore à toi.';continue}","if(!OWN[i]){why='🪧 Ce terrain n’est pas à toi : achète d’abord la parcelle.';continue}")
rep("GR[i]===BASE[i]&&x<bound()&&!BRM","GR[i]===BASE[i]&&OWN[i]&&!BRM")
rep("a.st++;const g=600*a.st+400;","a.st++;a.fp=(a.fp||0)+1;const g=600*a.st+400;")
_a=s.index("${bound()>z0?");_b=s.index(":''}",_a)+4
s=s[:_a]+"<p>🗺️ <b>Une parcelle gratuite</b> 🎁, et tu peux maintenant acheter jusqu’à <b>${2+a.st}</b> parcelles du départ. Clique sur un terrain sombre avec un panneau 🪧.</p>"+s[_b:]
rep("ad:{seed:p.seed,","ad:{ld:1,seed:p.seed,")
rep("o.ok=i.k==='soin'||ring(o.id,o.x,o.y).some(j=>rc[j])","o.lk=i.k==='soin'||ring(o.id,o.x,o.y).some(j=>rc[j]);o.ok=o.lk&&(!o.r||!!o.u)")
rep("if(OB[o.id].c==='bat'){const f=foot(o);for(let y=Math.max(0,f.y0)","if(OB[o.id].c==='bat'){const f=foot(o);for(let y=Math.max(0,f.y0)")
rep("for(const o of OBJS)if(AI_(o.id).k==='soin')for(const j of ring(","for(const o of OBJS)if(AI_(o.id).k==='soin'&&(!o.r||o.u))for(const j of ring(")
rep("let t='';if(!o.ok)t='🚫';","let t='';if(!o.lk)t='🚫';else if(o.r)t='';")
_a=s.index(" if(b<MW){g.fillStyle='rgba(16,28,44,.5)'");_b=s.index("\n",_a);s=s[:_a]+" siteBars();landDraw()}"+s[_b:]
rep(" else if(!o.ok)h+="," else if(!o.lk)h+=workHtml(o)+")
rep(" else if(i.k==='mais'){h+="," else if(o.r&&!o.u)h+=workHtml(o);\n else if(i.k==='mais'){h+=workHtml(o)+")
rep(" else{h+=`<p>${KTXT[i.k]||''}</p>`"," else{h+=workHtml(o)+`<p>${KTXT[i.k]||''}</p>`")
rep("const R=[];if((m.c==='bat'&&o.ok||i.k==='amg')","const R=[];if(!o.r&&(m.c==='bat'&&o.ok||i.k==='amg')")
rep(" if(m.c==='bat')h+=famHtml(o);"," if(m.c==='bat'&&!o.r)h+=famHtml(o);")
rep("o.l=(o.l||0)+1;advCalc();return true}","o.l=(o.l||0)+1;advCalc();return true}",1)
rep("&&!HID.has(o.id)&&SV[o.id]","&&!HID.has(o.id)&&!UNI[o.id]&&SV[o.id]")
rep(" if(TRT[q.id]){const t=TRT[q.id],r=traitOf"," if(!dragObj)L.push([`⏳ ${fmtT(buildT(q.id)/crewS())} de chantier${UNI[baseId(q.id)]?' · ⭐ unique':''}`,'#ffe9a0']);\n if(TRT[q.id]){const t=TRT[q.id],r=traitOf")
rep("a.last=now;const st=","a.last=now;workB(Math.max(0,gap||0));const st=")
rep("et chaque étoile ouvre du terrain vers l’est. Le but","et tu achètes le terrain parcelle par parcelle. Plus tu as d’étoiles, plus tu peux aller loin. Le but")
rep("Au début, tu n’as qu’un petit terrain : <b>chaque étoile t’ouvre la suite vers l’est</b>.","Au début, tu n’as qu’un petit terrain. <b>Clique sur une parcelle voisine 🪧 pour l’acheter.</b> Autour de chez toi, il faut juste de l’argent ; plus loin, il faut aussi des étoiles.<br>🔨 Chaque bâtiment demande un temps de chantier : les Pokémon de ta ville viennent aider, et les types Combat, Sol, Roche et Acier vont plus vite.")
rep(" et les étoiles ouvrent la suite vers l’est."," et tu achètes ensuite les parcelles voisines.")
rep("Chacune débloque des constructions.","Chacune débloque des constructions et te laisse acheter du terrain plus loin.")
open('adv.js','w',encoding='utf8').write(s)
s=open('/tmp/build11.py',encoding='utf8').read()
rep("'V00.11'","'V00.16'")
rep("# falaises avec grotte\n","""# villes de Hoenn et de Kanto recomposées (dépôts pret)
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
""")
rep("advCity('Cap Pikachu',0)","sureCity('Cap Pikachu',{...PRE[0],m:0,t:2,seed:rndSeed()})")
rep("cam.x=17*TS-VW/2/cam.z;cam.y=30*TS-VH/2/cam.z;","const s0=C.ad.s0||[13,30];cam.x=(s0[0]+4)*TS-VW/2/cam.z;cam.y=s0[1]*TS-VH/2/cam.z;")
rep("# ---------- V00.11 : pointeur","""rep("adv10();adv100();adv11();","landInit(0);adv10();adv100();adv11();landInit(1);")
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
rep(" if(tool==='view')return;"," if(A()&&e.button===0&&c.x>=0&&c.y>=0&&c.x<MW&&c.y<MH&&!own(c.x,c.y)){landC={sx,sy,x:c.x,y:c.y};panning={sx,sy,cx:cam.x,cy:cam.y,moved:0};return}\\n if(tool==='view')return;")
rep("function endPtr(e){const[sx,sy]=stageXY(e);","let landC=null;function endPtr(e){const[sx,sy]=stageXY(e);if(landC){const q=landC;landC=null;if(e.type==='pointerup'&&ptr.size<2&&Math.hypot(sx-q.sx,sy-q.sy)<7){ptr.delete(e.pointerId);panning=null;landDlg(q.x,q.y);return}}")
rep("DACT={close:()=>dlg.close(),","DACT={close:()=>dlg.close(),buy:k=>{if(!PSEL)return;const[c,r]=PSEL;if(parBuy(c,r,k==='1')){sfx('new');toast('🎉 Le terrain s’agrandit !');dlg.close();save();ui();hud()}},")
rep("Chaque étoile ouvre du terrain vers l’est.","Tu achètes le terrain par parcelles : clique sur un terrain sombre 🪧. La distance permise est de 2 parcelles, plus 1 par étoile. Chaque bâtiment a un temps de chantier ; les Pokémon Combat, Sol, Roche et Acier de ta ville l’accélèrent. Les bâtiments ⭐ uniques prennent des heures.")
rep("['bat','🏠 Bâtiments'],","['ter','⛏️ Chantier'],['bat','🏠 Bâtiments'],")
rep("CATS.filter(c=>!A()||c[0]!=='hab')","CATS.filter(c=>A()?c[0]!=='hab':c[0]!=='ter')")
rep("if(cat==='sol')h+='<span class=\\"sep\\"></span>'+[1,3,5]","if(cat==='sol'||cat==='ter')h+='<span class=\\"sep\\"></span>'+(cat==='ter'?[3,5,7,9]:[1,3,5])")
rep("['place',cat==='sol'?'🖌️ Peindre':'✏️ Placer']","['place',cat==='sol'?'🖌️ Peindre':cat==='ter'?'⛏️ Creuser et bâtir':'✏️ Placer']")
rep("function selDefault(){if(cat==='sol')","function selDefault(){if(cat==='ter'){sel={k:'ter',id:'pioche'};if(brush<3)brush=3}else if(cat==='sol')")
rep("function itemsFor(){if(cat==='sol')","function itemsFor(){if(cat==='ter')return Object.entries(TER).map(([id,t])=>({k:'ter',id,n:t[1],p:C.ad.st<t[2]?null:t[3],z:C.ad.st<t[2]?t[2]:0}));if(cat==='sol')")
rep(":it.p!=null?",":it.z?`<i class=\\"pr lk\\">🔒${it.z}⭐</i>`:it.p!=null?")
rep("function drawThumb(c){const[k,id]=c.dataset.th.split(':'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,72,62);","function drawThumb(c){const[k,id]=c.dataset.th.split(':'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,72,62);if(k==='ter'){const q={pioche:SI.colline,terre:SI[MP().g],seau:SI.eau,roche:SI.colline}[id],p=SK[q]==='plein';x.drawImage(ISOL,SX(q),SY(q),p?64:96,p?64:96,6,6,60,54);x.font='36px sans-serif';x.textAlign='center';x.fillText(TER[id][0],36,46);return}")
rep("if(sel.k==='sol'){pushUndo();painting=true;","if(sel.k==='ter'&&C.ad.st<TER[sel.id][2]){toast(terInfo());sfx('no');return}if(sel.k==='ter')terBase();if(sel.k==='sol'||sel.k==='ter'){pushUndo();painting=true;")
rep("if(painting){painting=false;","if(painting){painting=false;if(sel.k==='ter')terEnd();")
rep("function paint(c){","function paint(c){if(sel.k==='ter'){if(!lastCell||lastCell.x!==c.x||lastCell.y!==c.y)terra(c);return}")
rep("else if((tool==='place'||tool==='fill')&&sel.k==='sol'){","else if(tool==='place'&&sel.k==='ter'){const ok=C.ad.st>=TER[sel.id][2];g.fillStyle=ok?'rgba(255,240,150,.4)':'rgba(255,80,80,.3)';for(const i of terCells(hover))g.fillRect(i%MW*TS,(i/MW|0)*TS,TS,TS)}\\n  else if((tool==='place'||tool==='fill')&&sel.k==='sol'){")
rep("&&sel.k!=='obj'&&sel.k!=='sol'&&hover","&&sel.k!=='obj'&&sel.k!=='sol'&&sel.k!=='ter'&&hover")
rep("h||(sel.k==='sol'?","h||(sel.k==='ter'?terInfo():sel.k==='sol'?")
rep("p:C.p,h:C.h,sp:A()?C.ad.sp:0}","p:C.p,h:C.h,sp:A()?C.ad.sp:0,b:A()?C.ad.b:undefined}")
rep("if(A()){C.ad.m+=C.ad.sp-o.sp;C.ad.sp=o.sp}","if(A()){C.ad.m+=C.ad.sp-o.sp;C.ad.sp=o.sp;if(o.b)C.ad.b=o.b;BASEC=null}")
rep("if(A()&&cat==='hab'){","if(A()?cat==='hab':cat==='ter'){")
rep(".slot.on{",".mapc.iso{background:#dff3ff;align-items:center;text-align:center}.mapc.iso>span{font-size:40px;line-height:1.1}#edc{width:100%;display:block;border:3px solid var(--ink);border-radius:10px;image-rendering:pixelated;touch-action:none;cursor:crosshair}#edi{margin:6px 0;font-weight:700}.eds{display:grid;gap:7px;margin:8px 0}.eds label{display:grid;grid-template-columns:1fr minmax(110px,1.6fr) 1fr;gap:8px;align-items:center;font-size:13px}.eds label span:first-child{text-align:right}.eds input{width:100%}#edname{flex:1;min-width:130px;font:inherit;padding:8px;border:3px solid var(--ink);border-radius:9px}.slot.on{")
rep("up:()=>{const o=SELO,p=upPrice(o);if(C.ad.m<p||(o.l||0)>=2||C.ad.st<UPS[o.l||0])return;pushUndo();pay(p);o.l=(o.l||0)+1;","col:k=>{const o=SELO;if(!o||k===o.id)return;pushUndo();if(!swapLook(o,k)){undoS.pop();toast('🎨 Pas assez de place ici pour cette couleur.');return}sfx('put');save();hud();openInfo(o)},up:k=>{const o=SELO,g=k==='0'?0:1;if(C.ad.m<upPrice(o,g)||(o.l||0)>=2||C.ad.st<upSt(o,g))return;pushUndo();const n=g&&upNext(o);if(!upStart(o,g)){undoS.pop();toast(`🏗️ Il lui faut ${OB[n].fw} cases de large sur ${OB[n].fh} pour grandir. Fais de la place, ou garde la même allure.`);sfx('no');return}")
rep(".includes(q))).map(o=>({k:'obj',id:o.id,n:o.fr,a:A()&&AI_(o.id),h:A()&&hzGives(o.id)}))",".includes(q))&&!(A()&&HID.has(o.id))).map(o=>{const v=A()?colOf(o.id):[],id=v.length>1?COLS[o.id]||o.id:o.id;return{k:'obj',id,n:OB[id].fr,a:A()&&AI_(o.id),h:A()&&hzGives(o.id),v:v.length>1?v.length:0}})")
rep("${it.h?`<i class=\\"hz\\">${HZ().ic} ${it.h} %</i>`:''}","${it.h?`<i class=\\"hz\\">${HZ().ic} ${it.h} %</i>`:it.v?`<i class=\\"hz\\">🎨 ${it.v}</i>`:''}")
rep("else if(t.dataset.k){sel=","else if(t.dataset.k==='obj'&&A()&&tool==='place'&&t.dataset.id===sel.id&&colOf(sel.id).length>1){const v=colOf(sel.id),n=v[(v.indexOf(sel.id)+1)%v.length];COLS[v[0]]=n;sel={k:'obj',id:n}}\\n else if(t.dataset.k){sel=")
_a=s.index('let ALPHA=null;function alphaAt(');_b=s.index('\\n',_a);s=s[:_a]+'let ALPHA={};function alphaAt(m,px,py){let q=ALPHA[m.id];if(!q){const c=document.createElement("canvas");c.width=m.w;c.height=m.h;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(IO,m.x,m.y,m.w,m.h,0,0,m.w,m.h);const d=x.getImageData(0,0,m.w,m.h).data;q=ALPHA[m.id]=new Uint8Array(m.w*m.h);for(let i=0;i<q.length;i++)q[i]=d[i*4+3]}return q[py*m.w+px]>20}'+s[_b:]
rep("<h3>Sauvegarde</h3>",'<h3>Crédits</h3><p class="mu">Jeu de fan gratuit et non officiel. Pokémon, les personnages et les images des jeux appartiennent à <b>Nintendo, Creatures Inc. et GAME FREAK</b>.<br><b>Villes de Hoenn et de Kanto</b> : images de Pokémon Émeraude, Rouge Feu et Vert Feuille, lues grâce aux projets <a href="https://github.com/pret/pokeemerald" target="_blank" rel="noopener">pokeemerald</a> et <a href="https://github.com/pret/pokefirered" target="_blank" rel="noopener">pokefirered</a> de l’équipe <b>pret</b> et de ses contributeurs.<br><b>Bâtiments de Johto</b> : images de HeartGold et SoulSilver, planche « HGSS for RMXP » de <a href="https://www.deviantart.com/sirmaio/art/HGSS-for-RMXP-837574941" target="_blank" rel="noopener">SirMaIo</a>, version transparente de <a href="https://github.com/jls-dchrn/HGSS_pokemon_tileset" target="_blank" rel="noopener">jls-dchrn</a>.<br><b>Autres images</b> : Pokémon Essentials, PokeAPI et planches de fans, dont TerribleJared, Magiscarf et Taragonia.</p><h3>Sauvegarde</h3>')
# ---------- V00.11 : pointeur""")
if 'import sys' not in s:s='import sys\n'+s
rep("open('index.html','w'","rep(\"if(cat!=='sol'&&cat!=='hab')h+=`<input\",\"if(cat!=='sol'&&cat!=='hab'&&cat!=='ter')h+=`<input\")\nopen('index.html','w'")
rep('"if(c.x>=bound()||OCC[j]&&','"if(!OWN[j]||OCC[j]&&')
open('build.py','w',encoding='utf8').write(s)
