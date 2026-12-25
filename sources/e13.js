const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/claude/pv/index.html');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{dlg.close();S.advIntro=1;S.slots=[advCity('Fam',0)];openCity(0);dlg.close();const a=C.ad;a.m=9e6;a.st=10;a.won=1;a.step=9;visT=1e9;PG.o.fill(1);parSave();landMap();for(let i=0;i<GR.length;i++)GR[i]=SI.herbe;for(let x=1;x<94;x++)GR[31*MW+x]=SI.carrelage;OBJS=OBJS.filter(o=>o.id==='centre');rebuildOcc();advCalc();const r=[];
 for(const k in EVO){const m=OB[k],o={id:k,x:50,y:30};OBJS.push(o);rebuildOcc();advCalc();const L=[k,o.ok,o.rs??o.cl];for(let l=0;l<2;l++){const q=upPrice(o),s=upSt(o);L.push(upDo(o),o.id,o.ok,AI_(o.id).v,q+'₽',s+'⭐')}r.push(L.join(' '));OBJS.splice(OBJS.indexOf(o),1);rebuildOcc()}
 // couleurs
 const o={id:'maisonr1',x:30,y:30};OBJS.push(o);rebuildOcc();advCalc();upDo(o);const c=colOf(o.id);swapLook(o,c[1]);r.push('couleur '+c+' -> '+o.id+' '+o.ok+' '+TRT[o.id]);
 // manque de place
 const g={id:'maisonvert',x:10,y:24,l:1};OBJS.push(g);for(let x=0;x<40;x+=1)for(const y of[19,20,21,25,26,27])if(!(x>=10&&x<14&&y>20&&y<25))OBJS.push({id:'banc',x,y});rebuildOcc();const m0=a.m;r.push('serré '+upDo(g)+' argent égal '+(a.m===m0)+' '+g.id+' / sans '+upDo(g,0)+' '+g.l);
 save();const t=JSON.stringify(snap?0:0);return r.join('\n')}));
await p.evaluate(()=>{OBJS=OBJS.filter(o=>o.id!=='banc'&&o.id!=='maisonvert');const o={id:'maisonr1',x:40,y:30};OBJS.push(o);rebuildOcc();advCalc();openInfo(o)});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/e1.png'});
await p.click('[data-d="up"]');await p.waitForTimeout(300);await p.evaluate(()=>{const o=SELO;workB(9999);openInfo(o)});await p.waitForTimeout(200);await p.click('[data-d="col:maisonv2~1"]');await p.waitForTimeout(300);console.log(await p.evaluate(()=>OBJS.slice(-1)[0].id+' '+SELO.id+' '+SELO.l));
await p.evaluate(()=>{dlg.close();undo();undo()});console.log('annulé',await p.evaluate(()=>OBJS.filter(o=>o.x>35&&o.x<48).map(o=>o.id+(o.l||''))+''));
await p.evaluate(()=>{cat='bat';sub='m';tool='place';sel={k:'obj',id:'g_noire'};ui()});await p.waitForTimeout(300);const q=await p.$$eval('.it',L=>L.filter(e=>e.querySelector('.hz')).map(e=>e.dataset.id+e.querySelector('.hz').textContent)+'');console.log(q);
for(let i=0;i<2;i++){await p.click(`.it.on`);await p.waitForTimeout(150);console.log(await p.evaluate(()=>sel.id))}
await p.reload();await p.waitForTimeout(1200);console.log('rechargé',await p.evaluate(()=>OBJS.filter(o=>o.id.includes('~')).map(o=>o.id+' '+o.l)+''),er);
await b.close()})()
