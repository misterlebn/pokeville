const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:950}});const er=[];p.on('pageerror',e=>er.push(e.message+(e.stack||'').split('\n')[1]));
await p.goto('file:///home/claude/pv/index.html');await p.waitForTimeout(2200);
await p.click('[data-d="isle:1"]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/k1.png'});
console.log('hasard',await p.textContent('#edi'));await p.click('[data-d="edr"]');await p.waitForTimeout(300);console.log('relancé',await p.textContent('#edi'));
// réglage terre / eau
for(const v of[25,85]){await p.$eval('[data-ed="terre"]',(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))},v);await p.waitForTimeout(250);console.log('eau '+v,await p.textContent('#edi'))}
await p.click('[data-d="maps"]');await p.waitForTimeout(400);await p.click('[data-d="isle:0"]');await p.waitForTimeout(300);await p.click('[data-d="edt:pin"]');await p.click('[data-d="edv:0"]');await p.waitForTimeout(200);console.log('mer',await p.textContent('#edi'),await p.$eval('[data-d="edgo"]',e=>e.disabled));
await p.click('[data-d="eds:15"]');const B=await(await p.$('#edc')).boundingBox();const m=(x,y)=>p.mouse.move(B.x+B.width*x,B.y+B.height*y,{steps:12});
const stroke=async L=>{await m(...L[0]);await p.mouse.down();for(const q of L.slice(1))await m(...q);await p.mouse.up()};
for(const y of[.35,.42,.5,.58])await stroke([[.12,y],[.45,y+.04],[.8,y]]);await stroke([[.6,.2],[.7,.8]]);
await p.click('[data-d="edb:5"]');await stroke([[.4,.4],[.5,.55]]);await p.click('[data-d="edb:3"]');await p.click('[data-d="eds:5"]');await stroke([[.62,.4],[.66,.55]]);await p.click('[data-d="edb:2"]');await stroke([[.72,.35],[.78,.45]]);
await p.waitForTimeout(200);console.log('peint',await p.textContent('#edi'));await p.screenshot({path:'/tmp/k2.png'});
await p.click('[data-d="edo"]');await p.waitForTimeout(300);console.log('naturel',await p.textContent('#edi'));await p.screenshot({path:'/tmp/k4.png'});await p.click('[data-d="edu"]');console.log('annule',await p.textContent('#edi'));
await p.fill('#edname','Île de Nolan');await p.click('[data-d="edgo"]');await p.waitForTimeout(900);console.log('ville',await p.evaluate(()=>[C.name,MW,MH,S.slots.length,bound(),C.ad.pk,C.ad.zb+'',OBJS.length,OBJS.find(o=>o.id==='centre').ok]));
await p.click('[data-d="close"]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/k3.png'});
await p.evaluate(()=>{save()});await p.reload();await p.waitForTimeout(1500);console.log('rechargé',await p.evaluate(()=>[C.name,MW,bound(),JSON.stringify(localStorage).length,(()=>{let n=0;for(let i=0;i<GR.length;i++)if(GR[i]!==baseAt(i))n++;return n})()]));
// temps par image
console.log('image ms',await p.evaluate(()=>{const t=performance.now();for(let i=0;i<30;i++)frame(t+i*16);return Math.round((performance.now()-t)/30*10)/10}));
console.log('err',er);await b.close()})()
