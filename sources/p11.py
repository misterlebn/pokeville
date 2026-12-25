import re
s=open('/tmp/adv10.js',encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# --- routes : un chemin doit toucher le bâtiment
rep("const rc=new Uint8Array(MW*MH),q=[],RD=i=>ROAD.has(GR[i])||BRM.has(i);for(const o of OBJS)if(AI_(o.id).k==='soin'){const f=foot(o);for(let y=f.y0-2;y<=f.y1+2;y++)for(let x=f.x0-2;x<=f.x1+2;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&RD(y*MW+x)&&!rc[y*MW+x]){rc[y*MW+x]=1;q.push(y*MW+x)}}",
"const rc=new Uint8Array(MW*MH),q=[],BU=new Uint8Array(MW*MH);for(const o of OBJS)if(OB[o.id].c==='bat'){const f=foot(o);for(let y=Math.max(0,f.y0);y<=f.y1;y++)for(let x=f.x0;x<=f.x1;x++)BU[y*MW+x]=1}\n const RD=i=>(ROAD.has(GR[i])||BRM.has(i))&&!BU[i];for(const o of OBJS)if(AI_(o.id).k==='soin')for(const j of ring(o.id,o.x,o.y))if(RD(j)&&!rc[j]){rc[j]=1;q.push(j)}")
rep("const f=foot(o);o.ok=i.k==='soin';for(let y=f.y0-2;y<=f.y1+2&&!o.ok;y++)for(let x=f.x0-2;x<=f.x1+2;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&rc[y*MW+x]){o.ok=true;break}","o.ok=i.k==='soin'||ring(o.id,o.x,o.y).some(j=>rc[j])")
rep("function advCalc(){","/* cases qui touchent un bâtiment par un côté */\nfunction ring(id,x,y){const m=OB[id],L=[],x1=x+m.fw-1,y0=y-m.fh+1,add=(a,b)=>{if(a>=0&&b>=0&&a<MW&&b<MH)L.push(b*MW+a)};for(let a=x;a<=x1;a++){add(a,y+1);add(a,y0-1)}for(let b=y0;b<=y;b++){add(x-1,b);add(x1+1,b)}return L}\nfunction advCalc(){")
rep(" hzSrc();const HH=HZ();"," VL=null;hzSrc();const HH=HZ();")
# --- caractère des maisons
rep("const cap=Math.round(i.v*lv(o));R.cap+=cap;o.cf=0;o.rs=0;if(!o.ok)continue;const[x,y]=cen(o),W=[['Base',35]];",
"const T=TRT[o.id],tr=o.ok?traitOf(o.id,...cen(o),o):null;o.tr=tr;const te=(e)=>tr?(tr.p&&T[1]===e?TRV.mais[e][0]:0)+(tr.m&&T[3]===e?TRV.mais[e][1]:0):0,cap=Math.max(1,Math.round(i.v*lv(o)*(1+te('h'))));o.cp=cap;o.tx=te('t');R.cap+=cap;o.cf=0;o.rs=0;if(!o.ok)continue;const[x,y]=cen(o),W=[['Base',35]];if(tr&&tr.p&&T[1]==='c')W.push([VOI[T[0]][0]+' Aime : '+trName(o.id),TRV.mais.c[0]]);if(tr&&tr.m&&T[3]==='c')W.push([VOI[T[2]][0]+' N’aime pas : '+trName(o.id,1),TRV.mais.c[1]]);")
rep("o.cl=Math.round(Math.min(i.v*lv(o),c)*fill);R.com+=o.cl*2}","o.cl=Math.round(Math.min(i.v*lv(o),c)*fill);const tr=o.tr=traitOf(o.id,x,y,o);o.tx=tr?(tr.p?TRV.com.t[0]:0)+(tr.m?TRV.com.t[1]:0):0;R.com+=o.cl*2*(1+o.tx)}")
rep("R.tax=(a.pop||0)*5;","R.tax=(a.pop||0)*5;for(const o of B)if(o.rs&&o.tx)R.tax+=o.rs*fill*5*o.tx;")
# --- pose
rep("if(s===SI.colline||s===SI.lave)return'⛰️ Le terrain est trop escarpé.';continue}if(BRM","if(!pn&&(s===SI.colline||s===SI.lave))return'⛰️ Le terrain est trop escarpé.';continue}if(BRM")
rep("const j=yy*MW+xx,s=GR[j];if(PONT.has(id))","const j=yy*MW+xx,s=GR[j],pn=s!==baseAt(j);/* sol que le joueur a peint : on peut tout y poser */if(PONT.has(id))")
rep("  if(WAT.has(s))return'🌊 On ne construit pas dans l’eau (sauf un ponton).';if(s===SI.colline||s===SI.lave)return'⛰️ Le terrain est trop escarpé.';","  if(!pn&&WAT.has(s))return'🌊 On ne construit pas dans l’eau : peins d’abord un ponton.';if(!pn&&(s===SI.colline||s===SI.lave))return'⛰️ Trop escarpé : peins d’abord un autre sol ici.';")
rep("if(m.b&&OCC[j])return'Il y a déjà quelque chose ici.';if(m.c==='bat'&&ROAD.has(s))return'🛣️ Pose le bâtiment à côté de la route, pas dessus.'}","if(m.b&&OCC[j])return'Il y a déjà quelque chose ici.'}")
rep(" if(m.c==='bat'&&i.k!=='soin'&&!linkPath(id,x,y))return'🛣️ Trop loin de la route : pose-le plus près, ou prolonge la route.';\n","")
rep("if(OCC[i]&&(WAT.has(s)||id==='colline'||id==='lave'))return false;","")
# --- anciennes villes
rep("if(advWhy('arene',o.x,o.y)){","const onR=(x,y)=>{const m=OB.arene;for(let b=y-m.fh+1;b<=y;b++)for(let a=x;a<x+m.fw;a++)if(ROAD.has(GR[b*MW+a]))return true;return false};if(advWhy('arene',o.x,o.y)||onR(o.x,o.y)){")
rep("&&!advWhy('arene',x,y))b=[d,x,y]","&&!advWhy('arene',x,y)&&!onR(x,y)&&linkPath('arene',x,y))b=[d,x,y]")
rep("/* ---------- chemin automatique jusqu'à la route ---------- */","""/* V00.11 : le chemin doit toucher le bâtiment. Dans une ville d'avant, on comble la case qui manque */
function adv11(){const a=C.ad;if(a.v11)return;a.v11=1;rebuildOcc();for(const o of OBJS){if(OB[o.id].c!=='bat')continue;const R=ring(o.id,o.x,o.y);if(R.some(j=>ROAD.has(GR[j])||BRM.has(j)))continue;const f=foot(o);for(const j of R){const x=j%MW,y=(j/MW)|0,u=x<f.x0?-1:x>f.x1?1:0,v=y<f.y0?-1:y>f.y1?1:0,X=x+u,Y=y+v,k=Y*MW+X;if(X<0||Y<0||X>=MW||Y>=MH||!ROAD.has(GR[k])||OCC[j]||WAT.has(GR[j])||GR[j]===SI.colline||GR[j]===SI.lave)continue;GR[j]=GR[k]===SI.ponton?SI[MP().road]:GR[k];groundAround(x,y,x,y);break}}}
/* ---------- chemin vers la route (sert seulement à réparer les anciennes villes) ---------- */""")
rep("v10:1,v100:1,","v10:1,v100:1,v11:1,")
# --- fiche
rep("🚫 <b>Pas relié.</b> Il faut une route qui rejoint un Centre Pokémon.","🚫 <b>Pas relié, donc il ne marche pas.</b> Peins un chemin (🟩 Sols) qui part du Centre Pokémon et qui vient <b>toucher</b> ce bâtiment.")
rep("${Math.round(i.v*(1+.5*l))}</b> habitants","${o.cp||Math.round(i.v*(1+.5*l))}</b> habitants")
rep("+${(o.cl||0)*2} ₽ par minute (au plus","+${Math.round((o.cl||0)*2*(1+(o.tx||0)))} ₽ par minute (au plus")
rep(" const R=[];if((m.c==='bat'&&o.ok"," if(TRT[o.id]){const t=TRT[o.id],q=o.tr||{};h+=`<div class=\"trt\"><b>Son caractère</b><br>💚 Aime ${VOI[t[0]][0]} ${trName(o.id)} à ${VOI[t[0]][2]} cases : <b>${trTxt(o.id)}</b> ${q.p?'✅':'<span class=\"mu\">(pas encore)</span>'}<br>💔 N’aime pas ${VOI[t[2]][0]} ${trName(o.id,1)} à ${VOI[t[2]][2]} cases : <b>${trTxt(o.id,1)}</b> ${q.m?'⚠️':'<span class=\"mu\">(rien à craindre)</span>'}</div>`}\n const R=[];if((m.c==='bat'&&o.ok")
# --- textes
rep("Pose 3 maisons le long de la route","Pose 3 maisons touchées par la route du Centre")
rep("case'mais':return AST.houses||0;","case'mais':return AST.n||0;")
rep("Tout bâtiment doit être relié à la <b>route</b> du Centre : un petit chemin se trace tout seul.","Un bâtiment ne marche que si un <b>chemin</b> relié au Centre le touche : peins-le dans 🟩 Sols.<br>💚 <b>Caractère</b> : chaque maison et chaque boutique aime quelque chose et n’aime pas autre chose autour d’elle.")
# --- fantôme : relié ou non, et caractère
rep(" if(ghost){const i=AI_(ghost.id),m=OB[ghost.id],r="," if(ghost){const L=ghostTxt(ghost);if(L.length){const m=OB[ghost.id],z=1/cam.z;g.font=`bold ${13*z}px \"Trebuchet MS\",sans-serif`;const w=Math.max(...L.map(l=>g.measureText(l[0]).width))+14*z,X=(ghost.x+m.fw/2)*TS-w/2,Y=(ghost.y+1)*TS+6*z;g.fillStyle='rgba(34,24,15,.86)';g.beginPath();g.roundRect(X,Y,w,(L.length*18+8)*z,6*z);g.fill();g.textAlign='left';L.forEach((l,k)=>{g.fillStyle=l[1];g.fillText(l[0],X+7*z,Y+(17+18*k)*z)})}\n  const i=AI_(ghost.id),m=OB[ghost.id],r=")
rep("function advDraw(","""let GT=['',[]];
function ghostTxt(q){const m=OB[q.id];if(m.c!=='bat')return[];const k=[q.id,q.x,q.y,q.ok,clock>>0].join();if(GT[0]===k)return GT[1];const L=[],i=AI_(q.id);if(q.ok&&i.k!=='soin'&&!(RCM&&ring(q.id,q.x,q.y).some(j=>RCM[j])))L.push(['🛣️ Sans chemin : il ne marchera pas','#ffb35a']);
 if(TRT[q.id]){const t=TRT[q.id],r=traitOf(q.id,q.x+m.fw/2,q.y-m.fh/2+.5,dragObj&&dragObj.o);L.push([`💚 ${VOI[t[0]][0]} ${trName(q.id)} : ${trTxt(q.id)} ${r.p?'✔':''}`,r.p?'#8dff8d':'#cfc6b4']);L.push([`💔 ${VOI[t[2]][0]} ${trName(q.id,1)} : ${trTxt(q.id,1)} ${r.m?'✖':''}`,r.m?'#ff8d7d':'#cfc6b4'])}GT=[k,L];return L}
function advDraw(""")
rep("let AST={}",open('traits.js',encoding='utf8').read()+"let AST={}")
rep("if(t){g.font='20px sans-serif';g.textAlign='center';","if(t){g.fillStyle='#000';g.font='24px sans-serif';g.textAlign='center';")
open('adv.js','w',encoding='utf8').write(s)

s=open('/tmp/build10.py',encoding='utf8').read()
rep("'V00.10'","'V00.11'")
rep("if(A()){advLink(d.o);advCalc()}sfx('put')}","if(A())advCalc();sfx('put')}")
rep("sfx('put');if(A())advLink(OBJS[OBJS.length-1]);habCalc();if(A()){advCalc();hud()}save();return}","sfx('put');habCalc();if(A()){advCalc();const o=OBJS[OBJS.length-1];if(OB[o.id].c==='bat'&&!o.ok&&!(placeAt.t>Date.now()-9000)){placeAt.t=Date.now();toast('🛣️ Il ne marche pas encore : peins un chemin relié au Centre jusqu’à lui.')}hud()}save();return}")
rep("Chaque bâtiment doit être relié à la route : un petit chemin se trace tout seul.","Un bâtiment ne marche que si un chemin relié au Centre Pokémon le touche. Chaque maison et chaque boutique a son caractère : elle aime certaines choses autour d’elle, et pas d’autres (outil 🔎 Infos).")
rep("adv10();adv100();","adv10();adv100();adv11();")
new=r'''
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
rep("if(c.x>=bound()||GR[j]===SI.ponton&&OCC[j])return;","if(c.x>=bound()||OCC[j]&&(WAT.has(baseAt(j))||baseAt(j)===SI.colline||baseAt(j)===SI.lave))return;")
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
'''
k="_i=s.index(\"if(SUBS[cat])h+=\")"
rep(k,new+k)
rep("const DACT","const DACT",s.count("const DACT"))
open('build.py','w',encoding='utf8').write(s)
