/* ---------- chantier : modifier l'île pendant la partie ---------- */
/* id : image, nom, étoile, prix par case, ce que ça fait */
const TER={pioche:['⛏️','Pioche',2,25,'Casse les collines et les falaises pour faire du terrain plat.'],terre:['🟫','Bloc de terre',3,60,'Remplit la mer, un lac ou une rivière.'],seau:['🪣','Seau d’eau',4,40,'Creuse la mer, un lac ou une rivière. Sur la lave, elle durcit en roche.'],roche:['🪨','Bloc de roche',5,50,'Élève une colline avec ses falaises.']};
let TN=null,TP=new Map();
function terCells(c){const r=(brush-1)/2,L=[];if(!TN)TN=noiseF(4711);for(let y=Math.floor(c.y-r-1);y<=c.y+r+1;y++)for(let x=Math.floor(c.x-r-1);x<=c.x+r+1;x++){if(x<0||y<0||x>=MW||y>=MH)continue;if(brush===1?x===c.x&&y===c.y:Math.hypot(x-c.x,y-c.y)<=r+.35+(TN(x/2.3,y/2.3,2)-.5)*1.7)L.push(y*MW+x)}return L}
const terBase=()=>{baseAt(0);if(!C.ad.b)C.ad.b=enc(BASE)};
function terra(c){const T=TER[sel.id],id=sel.id,M=MP(),G=SI[M.g],N4=i=>[i%MW?i-1:-1,i%MW<MW-1?i+1:-1,i-MW,i+MW].filter(j=>j>=0&&j<MW*MH);if(C.ad.st<T[2])return;baseAt(0);const pk=new Set();for(const p of PK){pk.add((p.y|0)*MW+(p.x|0));pk.add((p.hy|0)*MW+(p.hx|0))}
 let ch=0,poor=false,a0=MW,b0=MH,a1=0,b1=0,why='';const put=(i,s)=>{GR[i]=s;BASE[i]=s;const x=i%MW,y=i/MW|0;a0=Math.min(a0,x);b0=Math.min(b0,y);a1=Math.max(a1,x);b1=Math.max(b1,y)};
 for(const i of terCells(c)){const s=GR[i],x=i%MW;if(x>=bound()){why='🌲 Ce terrain n’est pas encore à toi.';continue}let to=-1;
  if(id==='pioche'&&s===SI.colline)to=G;else if(id==='terre'&&WAT.has(s))to=G;else if(id==='seau'&&s===SI.lave)to=SI.colline;else if(id==='seau'&&!WAT.has(s)&&s!==SI.colline)to=-2;else if(id==='roche'&&!WAT.has(s)&&s!==SI.colline&&s!==SI.lave)to=SI.colline;
  if(to===-1)continue;if(OCC[i]||BRM.has(i)||(id==='seau'||id==='roche')&&(ROAD.has(s)||pk.has(i))){why='🚧 Enlève d’abord ce qui est posé ici (bâtiment, décor ou route).';continue}if(C.ad.m<T[3]){poor=true;break}
  if(to===-2)to=N4(i).some(j=>GR[j]===SI.eau)?SI.eau:SI.lagon;if(!TP.has(i))TP.set(i,s);pay(T[3]);put(i,to);ch++}
 if(ch){C.ad.b=enc(BASE);S.st.ground+=ch;aDirty=1;groundAround(a0,b0,a1,b1);sfx('paint');miniDirty=1;hud()}
 else if((poor||why)&&!(terra.t>Date.now()-1600)){terra.t=Date.now();toast(poor?'💰 Pas assez d’argent.':why);sfx('no')}lastCell=c}
/* fin du geste : la côte redevient naturelle, sans bande ni filet d'une seule case */
function terEnd(){if(!TP.size)return;const M=MP(),G=SI[M.g],T=TER[sel.id],soft=new Set([G,SI.plage,SI.herbe,SI.herbe3,SI.fleuri,SI.prairie]),W=MW,H=MH,N4=i=>[i%W?i-1:-1,i%W<W-1?i+1:-1,i-W,i+W].filter(j=>j>=0&&j<W*H);let a0=W,b0=H,a1=0,b1=0;for(const i of TP.keys()){const x=i%W,y=i/W|0;a0=Math.min(a0,x);b0=Math.min(b0,y);a1=Math.max(a1,x);b1=Math.max(b1,y)}a0=Math.max(1,a0-5);b0=Math.max(1,b0-5);a1=Math.min(W-2,a1+5);b1=Math.min(H-2,b1+5);const set=(i,s)=>{GR[i]=s;BASE[i]=s},each=f=>{for(let y=b0;y<=b1;y++)for(let x=a0;x<=a1;x++)f(y*W+x,x,y)},free=(i,x)=>GR[i]===BASE[i]&&x<bound()&&!BRM.has(i);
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
