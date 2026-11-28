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
    const run = (room, start, hops, t0s, extraWhen) => {
      const r = g.rooms[room]; let ok=0; const fails={};
      for (const t0 of t0s) {
        P.reset(new V(start[0], start[1], r.z0+start[2]), 0);
        g.checkpoint=room; g.setActiveRoom(room); g.state='playing';
        r.reset(); r.t=t0; g.monster.reset(r); g.monster.pos.set(-9,-3,r.z0-r.L+3); g.monster.state='idle'; g.monster.timer=1e9; g.monster.cfg.senseRadius=0;
        P.reset(new V(start[0], start[1], r.z0+start[2]), 0); P.intent.x=0;P.intent.y=0; step(10);
        let good=true, hi=0;
        for (const h of hops) {
          const [tx,tz]=h.to; const when=h.when||(()=>true);
          let w=0; while(!when(r) && w<120*15){ step(); w++; if(P.state==='water')break; }
          if (P.state==='water'||w>=120*15){ good=false; fails[hi+'pre']=(fails[hi+'pre']||0)+1; if(!fails.d) fails.d=`t0=${t0} hop${hi} pre ${P.state} lz=${(P.pos.z-r.z0).toFixed(2)}`; break; }
          const face=()=>{ const dx=tx-P.pos.x, dz=(r.z0+tz)-P.pos.z; P.yaw=Math.atan2(-dx,-dz); return Math.hypot(dx,dz); };
          face(); P.intent.y=1;
          if (h.walk) { for(let k=0;k<600;k++){ step(); if(face()<0.35) break; if(P.state==='water') break; } }
          else {
            for(let k=0;k<300 && P.grounded;k++){ step(); face(); }
            P.requestJump(); let air=false;
            for(let k=0;k<300;k++){ step(); if(face()<0.3) P.intent.y=0; if(!P.grounded) air=true; else if(air) break; if(P.state==='water') break; }
          }
          P.intent.y=0; step(h.settle??12);
          const d=Math.hypot(P.pos.x-tx, P.pos.z-(r.z0+tz));
          if (P.state==='water' || !P.grounded || d>(h.tol||1.4)) { good=false; fails[hi]=(fails[hi]||0)+1; if(!fails.d) fails.d=`t0=${t0} hop${hi} ${P.state} g=${P.grounded} y=${P.pos.y.toFixed(2)} lz=${(P.pos.z-r.z0).toFixed(2)} x=${P.pos.x.toFixed(2)} d=${d.toFixed(2)}`; break; }
          hi++;
        }
        if (good) ok++;
      }
      return `${ok}/${t0s.length} ${JSON.stringify(fails)}`;
    };
    const T=(a,b,s)=>{const x=[];for(let t=a;t<b;t+=s)x.push(t);return x;};
    const out=[];
    // R1 freezers: hop each lid when it is closed (lid angle 0)
    { const r=g.rooms[0]; const lids=r.obstacles; const F=[[-1.5,-5.5],[1.5,-8.3],[-1.2,-11.1],[1.6,-13.9],[-1.4,-16.7],[1.3,-19.5],[-1.1,-22.3],[1.4,-25.0]];
      const hops=F.map(([x,z],i)=>({to:[x,z], when:()=>lids[i].angle===0 && (((lids[i].o.phase+r.t)%lids[i].o.segs.reduce((a,b)=>a+b.d,0))+20)%lids[i].o.segs.reduce((a,b)=>a+b.d,0) < 1.2, tol:1.2}));
      hops.push({to:[0,-28], tol:1.5});
      out.push('R1 freezers: '+run(0,[-1.2,0.6,-3.0],hops,T(0,5.3,0.5))); }
    // R3 belts
    out.push('R3 belts: '+run(2,[-2.5,0.6,-3.0],[{to:[-2.5,-6]},{to:[0,-10],tol:1.6},{to:[2.6,-15.6]},{to:[2.6,-19],tol:1.6},{to:[-0.2,-23],tol:1.8},{to:[0,-29],tol:1.6}],[0]));
    // R4 trays
    out.push('R4 trays: '+run(3,[0,0.6,-3.0],[[0,-5.2],[2.1,-7.7],[-0.2,-10.2],[-2.5,-12.6],[-0.3,-15.0],[2.0,-17.4],[0.1,-19.9],[-1.9,-22.3],[0,-26]].map(p=>({to:p,settle:4,tol:1.2})),[0]));
    // R9 weigh
    out.push('R9 weigh: '+run(8,[0,0.6,-3.0],[[0,-5.4],[2.4,-8.2],[0.2,-11.0],[-2.4,-13.6],[-0.2,-16.4],[2.2,-19.2],[0,-22.0],[0,-25.5]].map(p=>({to:p,settle:4,tol:1.2})),[0]));
    // R5 carousels: board arm tip when aligned, walk to hub, wait for other tip aligned to island, walk
    { const r=g.rooms[4]; const [c1,c2]=r.obstacles; const al=(c,ph)=>{const a=((c.g.rotation.y%Math.PI)+Math.PI)%Math.PI; return Math.min(a, Math.PI-a) < ph;};
      const aligned=(c)=>{const a=((c.g.rotation.y % Math.PI)+Math.PI)%Math.PI; return Math.abs(a-Math.PI/2)<0.12;};
      out.push('R5 carousels: '+run(4,[0,0.6,-3.0],[
        {to:[0,-5.6], when:()=>aligned(c1), tol:1.6},
        {to:[0,-9], walk:true, tol:1.2},
        {to:[0,-12.4], walk:true, when:()=>aligned(c1), tol:1.6, settle:2},
        {to:[0,-15.3], tol:1.3},
        {to:[0,-18.2], when:()=>aligned(c2), tol:1.6},
        {to:[0,-21.5], walk:true, tol:1.2},
        {to:[0,-24.9], walk:true, when:()=>aligned(c2), tol:1.6, settle:2},
        {to:[0,-28.5], tol:1.5},
      ],[0,3,6])); }
    // R8 grid: step plate, wait preview, follow path
    { const r=g.rooms[7]; const grid=r.obstacles[0];
      const hops=[{to:[0,-2.7], walk:true, tol:0.6},{to:[0,-2.75], walk:true, when:()=>grid.state==='active', tol:1}];
      for (let k=0;k<8;k++) hops.push({to:null, k, tol:1.0});
      // resolve path targets lazily
      const lazy = hops.map(h=> h.to? h : ({get to(){ const i=grid.path[h.k]; const c=i%4, rr=Math.floor(i/4); return [-3+c*2, -4.8-rr*2]; }, tol:1.15}));
      lazy.push({to:[0,-22], tol:1.6});
      out.push('R8 grid: '+run(7,[0,0.6,-1.5],lazy,[0])); }
    // R10 barriers: hop belts when barrier parked
    { const r=g.rooms[9]; const bars=r.obstacles.filter(o=>o.o&&o.o.sound==='barrier');
      const parked=(b)=>b.k===0;
      out.push('R10 barriers: '+run(9,[0,0.6,-3.0],[
        {to:[0,-5.2], tol:1.6},{to:[0,-8.0], walk:true, when:()=>parked(bars[0]), tol:1},{to:[0,-11.8], walk:true, tol:1},
        {to:[2.6,-13.0], tol:1.6},{to:[2.6,-15.4], walk:true, when:()=>parked(bars[1]), tol:1.2},{to:[2.6,-19.2], walk:true, tol:1.3},
        {to:[0,-19.4], tol:1.2},{to:[0,-23.7], walk:true, when:()=>parked(bars[2])&&parked(bars[3]), tol:1.2},{to:[0,-26.8], walk:true, tol:1.2},{to:[0,-30], tol:1.6},
      ],[0,1,2,3])); }
    // R12 ramps: cross each ramp while flat
    { const r=g.rooms[11]; const R=r.obstacles.filter(o=>o.o&&o.o.kind==='ramp');
      const per=R[0].o.segs.reduce((a,b)=>a+b.d,0); const flatFor=(i)=>()=>R[i].angle===0 && (((r.t+R[i].o.phase)%per)+per)%per<0.6;
      out.push('R12 ramps: '+run(11,[0,0.6,-3.0],[
        {to:[0,-5.6], when:flatFor(0)},{to:[0,-8.5], walk:true, tol:0.8},
        {to:[0,-11.4], when:flatFor(1)},{to:[0,-14.3], walk:true, tol:0.8},
        {to:[0,-17.2], when:flatFor(2)},{to:[0,-20.1], walk:true, tol:0.8},
        {to:[0,-23.0], when:flatFor(3)},{to:[0,-25.9], walk:true, tol:0.8},
        {to:[0,-28.8], when:flatFor(4)},{to:[0,-32.5], walk:true, tol:1},
      ],[0,1,2])); }
    out.push('final state='+g.state);
    return out;
  }, process.argv[2]||'normal');
  console.log(res.join('\n')); console.log(errs.join('\n'));
  await browser.close();
})();
