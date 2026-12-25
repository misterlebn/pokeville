const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await p.goto('file:///home/claude/pv/index.html');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{dlg.close();S.advIntro=1;S.slots=[advCity('T',0)];openCity(0);dlg.close();const a=C.ad;a.m=9e6;a.st=9;a.step=9;visT=1e9;OBJS=OBJS.filter(o=>o.id==='centre');rebuildOcc();advCalc();const out={};
 // traits
 const B=OBL.filter(o=>o.c==='bat'),mc=B.filter(o=>['mais','com'].includes(AI_(o.id).k));out.sans=mc.filter(o=>!TRT[o.id]).map(o=>o.id);out.faux=Object.keys(TRT).filter(k=>!OB[k]||!['mais','com'].includes(AI_(k).k));const u={};for(const k in TRT){const q=AI_(k).k+TRT[k];(u[q]=u[q]||[]).push(k)}out.doubles=Object.values(u).filter(v=>v.length>1);out.cles=Object.values(TRT).filter(t=>!VOI[t[0]]||!VOI[t[2]]||t[0]===t[2]);out.n=Object.keys(TRT).length;
 // chemin
 const put=(id,x,y)=>{const w=advWhy(id,x,y);if(w)return w;const o={id,x,y};OBJS.push(o);rebuildOcc();advCalc();return o};
 const h=put('maisonb1',18,26);out.loin=h.ok;for(let y=27;y<31;y++)GR[y*MW+18]=SI.carrelage;advCalc();out.touche=h.ok;out.conf=[h.cf,h.why.map(w=>w[0]+w[1]).join('|')];
 GR[28*MW+18]=SI.herbe;advCalc();out.coupe=h.ok;GR[28*MW+18]=SI.carrelage;
 const r=put('maisonrose',20,31);out.surRoute=typeof r==='string'?r:'pose ok='+r.ok;
 // sols modifiés
 const col=GR.findIndex((s,i)=>s===SI.colline&&i%MW<bound()-6&&i%MW>5);const cx=col%MW,cy=(col/MW)|0;out.colNat=advWhy('banc',cx,cy);out.eauNat=advWhy('banc',2,2);
 for(const s of SOLS)if(s.id!=='eau'){const j=36*MW+40;const old=GR[j];GR[j]=SI[s.id];const w=advWhy('banc',40,36);if(w)(out.refus=out.refus||[]).push(s.id+':'+w);GR[j]=old}
 return JSON.stringify(out,0,1)}));
// pointeur : attraper et reposer au même endroit, redimensionner
const at=(wx,wy)=>p.evaluate(([x,y])=>{const r=cv.getBoundingClientRect();return[r.left+(x-cam.x)*cam.z,r.top+(y-cam.y)*cam.z]},[wx,wy]);
await p.evaluate(()=>{OBJS=OBJS.filter(o=>o.id!=='maisonrose');rebuildOcc();PK=[mkPoke(143,24,35),mkPoke(10,27,35)];for(const q of PK)q.wait=1e9;wander=()=>{};tool='move';ui()});await p.waitForTimeout(600);
const box=await p.evaluate(()=>{const o=OBJS.find(o=>o.id==='maisonb1'),m=OB[o.id];return[o.x*TS+(m.fw*TS-m.w)/2,(o.y+1)*TS-m.h,m.w,m.h]});
for(const[fx,fy]of[[.3,.5],[.7,.8],[.5,.95]]){const[X,Y]=await at(box[0]+box[2]*fx,box[1]+box[3]*fy);await p.mouse.move(X,Y);await p.mouse.down();await p.mouse.move(X+3,Y+2);await p.waitForTimeout(80);await p.mouse.up();console.log('repose',await p.evaluate(()=>{const o=OBJS.find(o=>o.id==='maisonb1');return[o.x,o.y,o.ok]}))}
{const[X,Y]=await at(box[0]+20,box[1]+40);await p.mouse.move(X,Y);await p.mouse.down();const z=await p.evaluate(()=>cam.z);await p.mouse.move(X+32*5*z,Y+32*2*z,{steps:4});await p.waitForTimeout(150);await p.screenshot({path:'/tmp/n1.png'});await p.mouse.up();console.log('+5,+2',await p.evaluate(()=>{const o=OBJS.find(o=>o.id==='maisonb1');return[o.x,o.y,o.ok]}))}
for(const n of[143,10]){const c=await p.evaluate(n=>{const a=PK.find(p=>p.n===n),r=actRect(a,n);return[(r[0]+r[2])/2,(r[1]+r[3])/2,...r]},n);const res=await p.evaluate(([x,y,a,b,e,f])=>[[x,y],[a+2,y],[e-2,y],[x,b+2],[x,f-2],[a-12,y]].map(q=>{const d=hitTest(...q);return d&&d.t}),c);console.log('poke',n,c.slice(2).map(Math.round)+'',res+'')}
// la zone de jeu change de taille sans que la fenêtre bouge
await p.evaluate(()=>{document.getElementById('stage').style.marginTop='90px'});await p.waitForTimeout(300);console.log('taille',await p.evaluate(()=>{const r=cv.getBoundingClientRect();return[r.height,VH,r.width,VW]}));
await p.evaluate(()=>{document.getElementById('stage').style.marginTop='';tool='place';sel={k:'obj',id:'maisonb2'};ui()});await p.waitForTimeout(200);
{const[X,Y]=await at(29*32,28*32);await p.mouse.move(X,Y);await p.waitForTimeout(200);await p.screenshot({path:'/tmp/n2.png'});const m0=await p.evaluate(()=>OBJS.length);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(200);console.log('pose',await p.evaluate(()=>{const o=OBJS[OBJS.length-1],m=OB[o.id];return[o.id,o.x+m.fw/2,o.y+1-m.fh/2,o.ok]}),m0)}
await p.evaluate(()=>{const o=OBJS.find(o=>o.id==='maisonb1');advCalc();openInfo(o)});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/n3.png'});
await b.close()})()
