const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 320, height: 200 } });
  const errs=[]; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8123/', { waitUntil: 'load' });
  await page.waitForTimeout(800);
  const res = await page.evaluate((diff) => {
    const g = window.__game; const V = g.player.pos.constructor; const P = g.player;
    g.startRun(diff); g.state='playing';
    const step = (n=1) => { for (let i=0;i<n;i++) g.fixedStep(1/120); };
    const route = (room, start, legs, t0s) => {
      const r = g.rooms[room]; let ok=0, n=0; const fails={};
      for (const t0 of t0s) {
        n++;
        P.reset(new V(start[0], start[1], r.z0+start[2]), 0);
        g.checkpoint=room; g.setActiveRoom(room); g.state='playing';
        r.reset(); r.t=t0; g.monster.reset(r); g.monster.pos.set(-9,-3,r.z0-r.L+3); g.monster.state='idle'; g.monster.timer=1e9; g.monster.cfg.senseRadius=0;
        P.reset(new V(start[0], start[1], r.z0+start[2]), 0); P.intent.x=0;P.intent.y=0; step(10);
        let li=0, good=true;
        for (const leg of legs) {
          let w=0; while(!leg.when(r) && w<120*14){ step(); w++; if(P.state==='water') break; }
          if (P.state==='water' || w>=120*14) { good=false; fails[li+(P.state==='water'?'w':'t')]=(fails[li+(P.state==='water'?'w':'t')]||0)+1; break; }
          if (leg.walk) { P.intent.y=1; step(Math.round(leg.walk*120)); P.intent.y=0; }
          else { P.intent.y=1; if (leg.edge!==false) { for(let k=0;k<240 && P.grounded;k++) step(); } P.requestJump(); let air=false; for(let k=0;k<300;k++){ step(); if(leg.stopAt!==undefined && (P.pos.z-r.z0)<leg.stopAt) P.intent.y=0; if(window.__tr && li===3 && k%6===0) window.__tr.push(`k${k} ${P.state} y=${P.pos.y.toFixed(2)} lz=${(P.pos.z-r.z0).toFixed(2)} vz=${P.vel.z.toFixed(2)} tray=${window.__tz&&window.__tz().toFixed(2)},${window.__ty&&window.__ty().toFixed(2)}`); if(!P.grounded) air=true; else if(air) break; if(P.state==='water') break; } P.intent.y=0; step(leg.settle??15); }
          if (!leg.ok(r)) { good=false; fails[li]=(fails[li]||0)+1; if(!fails.d) fails.d=`t0=${t0} leg${li} ${P.state} g=${P.grounded} y=${P.pos.y.toFixed(2)} lz=${lz(r).toFixed(2)} x=${P.pos.x.toFixed(2)} gr=${P.ground&&P.ground.obj.uuid.slice(0,4)}`; break; }
          li++;
        }
        if (good) ok++;
      }
      return `${ok}/${n} ok, fails(leg:count)=${JSON.stringify(fails)}`;
    };
    const swings = (r) => r.obstacles.filter(o=>o.tray);
    const lz = (r) => P.pos.z - r.z0;
    const on = (col) => () => P.grounded && P.ground===col;
    const out=[]; const T = (a,b,s=0.25)=>{const x=[];for(let t=a;t<b;t+=s)x.push(t);return x;};
    // Room 6 swings
    { const r=g.rooms[5]; const [s1,s2,s3]=swings(r); const tz=(s)=>s.tray.position.z;
      out.push('R6 route: '+route(5,[0,0.6,-3.0],[
        {when:()=>tz(s1)>-5.2, ok:on(s1.col)},
        {edge:false, when:()=>tz(s1)<-9.8, ok:()=>P.grounded&&lz(r)<-11.8&&P.pos.y<0.7},
        {when:()=>tz(s2)>-15.2, ok:on(s2.col)},
        {edge:false, when:()=>tz(s2)<-19.8, ok:()=>P.grounded&&lz(r)<-21.8&&P.pos.y<0.7},
        {when:()=>tz(s3)>-25.2, ok:on(s3.col)},
        {edge:false, when:()=>tz(s3)<-29.8, ok:()=>P.grounded&&lz(r)<-30.9},
      ], T(0,4.2,0.3))); }
    // Room 11 lift + swings
    { const r=g.rooms[10]; const [s1,s2]=swings(r); window.__tr=null; window.__tz=()=>s2.tray.position.z; window.__ty=()=>s2.tray.position.y; const lifts=r.obstacles.filter(o=>o.o&&o.o.sound==='lift'); const L1=lifts[0], L2=lifts[1];
      const tz=(s)=>s.tray.position.z;
      out.push('R11 route: '+route(10,[0,0.6,-5.5],[
        {edge:false, when:()=>L1.obj.position.y>4.0 && tz(s1)>-8.9 && tz(s1)<-8.0, ok:on(s1.col)},
        {edge:false, when:()=>tz(s1)<-14.3, ok:()=>P.grounded&&Math.abs(P.pos.y-4)<0.05},
        {when:()=>true, walk:0.25, ok:()=>P.grounded},
        {when:()=>{const z=tz(s2); const a=z>(s2._lz??z); s2._lz=z; return a && z>-20.0;}, stopAt:-19.6, ok:on(s2.col)},
        {edge:false, stopAt:-27.5, when:()=>tz(s2)<-25.0 && L2.obj.position.y>3.5, ok:()=>P.grounded&&lz(r)<-26.7, settle:40},
        {when:()=>L2.obj.position.y<0.65, walk:1.2, ok:()=>P.grounded&&lz(r)<-29.5},
      ], [0,0.5,1,1.5,2]));
    }
    
    // Room 2 ferry (cold storage): board pallet 1 when docked at A, ride to island
    { const r=g.rooms[1]; const pal=r.obstacles.filter(o=>o.o&&o.o.sound==='pallet');
      out.push('R2 ferry1: '+route(1,[0,0.6,-3.0],[
        {when:()=>pal[0].k===0, walk:0.35, ok:on(r.colliders.find(c=>c.obj===pal[0].obj.children[0]))},
        {when:()=>pal[0].k===1, walk:0.8, ok:()=>P.grounded&&lz(r)<-13.4&&P.pos.y>0.55},
      ], T(0,16,0.5))); }
    // Room 7 racks: hop shelves in sequence
    { const r=g.rooms[6]; const sh=r.obstacles.filter(o=>o.o&&o.o.sound==='shelf').slice(0,6);
      const legs=[]; sh.forEach((s,i)=>legs.push({when:()=>s.k===0, ok:()=>P.grounded&&P.pos.x>0.4 && Math.abs(lz(r)-[-5.7,-9.1,-12.5,-15.9,-19.3,-22.7][i])<1.3}));
      legs.push({when:()=>true, ok:()=>P.grounded&&lz(r)<-25.3});
      out.push('R7 racks: '+route(6,[1.4,0.6,-3.2],legs, T(0,6.8,0.4))); }
    return out;
  }, process.argv[2]||'normal');
  console.log(res.join('\n')); console.log(errs.join('\n'));
  await browser.close();
})();
