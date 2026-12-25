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
