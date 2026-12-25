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
