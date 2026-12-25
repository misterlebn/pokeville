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
 const c={name:name||M.city,W,H,g:'',o:[],p:[],h:[],night:0,snow:M.snow||0,ad:{seed:p.seed,map:p.m,b:base,s0,zb,pk:Math.round(clamp(.75+(U-2000)/4800,.4,1)*100)/100,m:M.m,sp:0,st:0,bd:0,v10:1,v100:1,v11:1,d,tr:{},wt:{},req:[],step:0,pop:0,t:0,last:Date.now(),won:0,bt:40,pt:120}};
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
 <p class="mu">✨ ${MAPS[p.m].bt}${HAZ[p.m]?` ${HAZ[p.m].ic} ${HAZ[p.m].n}.`:''} On commence à l’ouest (point rouge), et les étoiles ouvrent la suite vers l’est.</p><div class="row"><input id="edname" maxlength="24" placeholder="${MAPS[p.m].city}" value="${(e.name||'').replace(/"/g,'&quot;')}"><button class="b g" data-d="edgo">▶️ Jouer</button><button class="b" data-d="maps">Retour</button></div>`);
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
/* installe une nouvelle ville (remplace la ville vide du tout premier lancement) */
function startCity(c){if(mapFirst&&S.slots.length&&S.slots[0].ad&&S.slots[0].ad.step===0&&!S.st.placed){C=null;S.slots[0]=c;openCity(0)}else{if(S.slots.length>=6){toast('Tu as déjà 6 villes : supprimes-en une dans 🏙️ Mes villes.');return}syncCity();const n0=c.name;let q=2;while(S.slots.some(s=>s.name===c.name))c.name=n0+' '+q++;S.slots.push(c);openCity(S.slots.length-1)}save();advIntro()}
Object.assign(DACT,EDACT);
