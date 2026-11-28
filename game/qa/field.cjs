const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errs=[]; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await page.goto('http://localhost:8123/', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  await page.evaluate(() => { const g=window.__game; g.startRun('normal'); const r=g.rooms[0]; g.player.reset(new g.player.pos.constructor(0,0.6,r.z0-r.coreL+1.0),0); g.player.pitch=-0.12; });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'field.png' });
  // walk the block field with a bot: hop toward each next block top
  const res = await page.evaluate(() => {
    const g=window.__game; const V=g.player.pos.constructor; const P=g.player; g.state='playing';
    const step=(n=1)=>{for(let i=0;i<n;i++) g.fixedStep(1/120);};
    const out=[];
    for (const ri of [0,1,2,3,4,5,6,7,8,9,10,11]) {
      const r=g.rooms[ri]; g.checkpoint=ri; g.subCheckpoint=0; g.setActiveRoom(ri);
      g.monster.reset(r); g.monster.cfg.senseRadius=0; g.monster.state='idle'; g.monster.timer=1e9; g.monster.pos.set(-9,-3,r.z0-5);
      // route blocks = colliders in the field zone sorted along z, near the centre lane
      const z0=r.z0-r.coreL, z1=r.z0-r.segStride;
      const blocks=r.colliders.filter(c=>c.tag==='route' && c.center.z<z0 && c.center.z>z1-2).sort((a,b)=>b.center.z-a.center.z);
      // greedy chain: from start, pick the next block that's the route (they are in z order, side blocks interleave; prefer nearest)
      P.reset(new V(0,0.6,z0+0.6),0); step(10);
      let ok=true, hops=0;
      const targets=blocks.filter((b,i)=>true);
      let cur=null;
      for (const b of targets) {
        const top=b.center.y+b.he.y;
        const dist=Math.hypot(b.center.x-P.pos.x, b.center.z-P.pos.z);
        if (dist>4.6 || top-P.pos.y>1.15) { out.push('unreachable block'); } // not reachable from here: skip (side block)
        const face=()=>{const dx=b.center.x-P.pos.x, dz=b.center.z-P.pos.z; P.yaw=Math.atan2(-dx,-dz); return Math.hypot(dx,dz);};
        face(); P.intent.y=1;
        for(let k=0;k<200 && P.grounded;k++){ step(); if(face()<0.4) break; }
        P.requestJump(); let air=false;
        for(let k=0;k<240;k++){ step(); if(face()<0.5) P.intent.y=0; if(!P.grounded) air=true; else if(air) break; if(P.state==='water') break; }
        P.intent.y=0; step(10);
        if (P.state==='water') { ok=false; out.push(`room${ri+1} fell at block ${hops} lz=${(P.pos.z-r.z0).toFixed(1)}`); break; }
        hops++;
      }
      if (ok) {
        // final step onto next walkway
        const tgt=new V(0,0.6,r.z0-r.segStride-1.5);
        const dx=tgt.x-P.pos.x, dz=tgt.z-P.pos.z; P.yaw=Math.atan2(-dx,-dz); P.intent.y=1;
        for(let k=0;k<200 && P.grounded;k++) step(); P.requestJump(); let air=false; for(let k=0;k<240;k++){step(); if(!P.grounded) air=true; else if(air) break; if(P.state==='water') break;} P.intent.y=0; step(30);
        out.push(`room${ri+1}: ${hops} hops, end lz=${(P.pos.z-r.z0).toFixed(1)} state=${P.state} subCheckpoint=${g.subCheckpoint}`);
      }
    }
    return out;
  });
  console.log(res.join('\n')); console.log(errs.join('\n'));
  await browser.close();
})();
