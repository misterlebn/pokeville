const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message+(e.stack||'').split('\n')[1]));
await p.goto('file:///home/claude/pv/index.html');await p.waitForTimeout(2000);
await p.evaluate(()=>{dlg.close();S.advIntro=1;C=null;S.slots[0]=sureCity('Chantier',{...PRE[0],m:0,t:2,seed:4242,relief:60});openCity(0);C.ad.m=50000;C.ad.st=1;C.ad.step=9;visT=1e9;OBJS=OBJS.filter(o=>!/pin|arbre|sapin|rocher|palm/.test(o.id));rebuildOcc();wander=()=>{};ui()});
await p.click('[data-cat="ter"]');await p.waitForTimeout(200);console.log('cartes',await p.$$eval('.it',L=>L.map(e=>e.textContent).join(' | ')),await p.textContent('#hint'));
const at=(x,y)=>p.evaluate(([x,y])=>{const r=cv.getBoundingClientRect();return[r.left+((x+.5)*TS-cam.x)*cam.z,r.top+((y+.5)*TS-cam.y)*cam.z]},[x,y]);
await p.mouse.click(700,300);console.log('verrou',await p.evaluate(()=>[undoS.length,C.ad.m]));
await p.evaluate(()=>{C.ad.st=5;aDirty=1;ui()});
const cnt=()=>p.evaluate(()=>{const n=k=>GR.filter(s=>s===SI[k]).length;let d=0;for(let i=0;i<GR.length;i++)if(GR[i]!==baseAt(i))d++;return JSON.stringify({m:Math.round(C.ad.m),eau:n('eau'),lagon:n('lagon'),col:n('colline'),herbe:n('herbe'),plage:n('plage'),diff:d})});console.log('avant',await cnt());
const S0=await p.evaluate(()=>C.ad.s0);const use=async(id,br,L)=>{await p.click(`.it[data-id="${id}"]`);await p.click(`[data-brush="${br}"]`);let[X,Y]=await at(...L[0]);await p.mouse.move(X,Y);await p.mouse.down();for(const q of L.slice(1)){[X,Y]=await at(...q);await p.mouse.move(X,Y,{steps:12})}await p.mouse.up();await p.waitForTimeout(80)};
await use('terre',7,[[S0[0]-4,S0[1]-6],[S0[0]-4,S0[1]+8]]);console.log('terre',await cnt());
await use('seau',5,[[S0[0]+12,S0[1]+6],[S0[0]+18,S0[1]+8]]);console.log('seau',await cnt());
await use('roche',5,[[S0[0]+14,S0[1]-7],[S0[0]+20,S0[1]-5]]);console.log('roche',await cnt());
await use('seau',3,[[S0[0]+1,S0[1]],[S0[0]+4,S0[1]+1]]);console.log('sous bâtiment et route',await cnt(),await p.evaluate(()=>OBJS.find(o=>o.id==='centre').ok));
await p.waitForTimeout(300);await p.screenshot({path:'/tmp/c1.png'});
await p.evaluate(()=>{cam.z=.7;cam.x=0;cam.y=(C.ad.s0[1]-14)*TS;clampCam()});await p.mouse.move(700,20);await p.waitForTimeout(200);await p.screenshot({path:'/tmp/c2.png'});await use('pioche',7,[[S0[0]+14,S0[1]-7],[S0[0]+20,S0[1]-5]]);console.log('pioche',await cnt());
for(let i=0;i<5;i++)await p.evaluate(()=>undo());console.log('tout annulé',await cnt());for(let i=0;i<2;i++)await p.evaluate(()=>redo());console.log('rétabli 2',await cnt());
await p.evaluate(()=>save());await p.reload();await p.waitForTimeout(1300);console.log('rechargé',await cnt());
// ancienne ville
await p.evaluate(()=>{syncCity();S.slots.push(advCity('Vieille',0));openCity(S.slots.length-1);dlg.close();C.ad.st=5;C.ad.m=9999;sel={k:'ter',id:'seau'};brush=5;terBase();pushUndo();terra({x:22,y:38});});console.log('ancienne',await cnt(),await p.evaluate(()=>{undo();return !!C.ad.b}),await cnt());
await p.evaluate(()=>{cat='ter';openCity(S.slots.findIndex(s=>!s.ad));ui()});console.log('libre',await p.evaluate(()=>cat+' '+!!document.querySelector('[data-cat="ter"]')));
console.log(er);await b.close()})()
