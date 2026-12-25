const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/pv/index.html');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{dlg.close();const c=advCity('Vieux',0);delete c.ad.v11;c.ad.st=5;c.ad.t=99;c.o=c.o.filter(o=>o[0]==='centre'||o[1]>60);
 // V00.10 : collé, à une case, 2e centre à une case
 c.o.push(['maisonrose',19,30],['maisonb1',24,29],['centre2',20,37]);S.slots=[c];openCity(0);dlg.close();advCalc();const r={vieux:OBJS.filter(o=>OB[o.id].c==='bat').map(o=>[o.id,o.ok,ring(o.id,o.x,o.y).some(j=>ROAD.has(GR[j]))])};
 const h=OBJS.find(o=>o.id==='maisonb1');OBJS.splice(OBJS.findIndex(o=>o.id==='maisonrose'),1);h.x=34;h.y=28;rebuildOcc();for(let x=30;x<37;x++)GR[31*MW+x]=SI.carrelage;for(let y=29;y<31;y++)GR[y*MW+35]=SI.carrelage;advCalc();r.relie=h.ok;const k=GR[31*MW+31];GR[31*MW+31]=SI.herbe;advCalc();r.coupe=h.ok;GR[31*MW+31]=k;advCalc();r.repare=h.ok;return JSON.stringify(r)}));
await p.waitForTimeout(300);await b.close()})()
