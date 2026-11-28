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
    const step = (n) => { for (let i=0;i<n;i++) g.fixedStep(1/120); };
    // scan: put player at (x,y,z) relative room at room time t0, wait `wait` seconds standing (carried), then run forward + jump, simulate `dur`, success = grounded and local z <= zGoal and y >= minY
    const scan = (room, x, y, z, yaw, period, cond, opts={}) => {
      const r = g.rooms[room]; g.checkpoint=room; g.setActiveRoom(room);
      let ok = 0, n = 0, okTimes=[];
      for (let t0 = opts.tStart||0; t0 < (opts.tEnd||period); t0 += 0.1) {
        g.state='playing'; r.reset(); g.monster.reset(r); g.monster.pos.set(-9,-3,r.z0-r.L+3); g.monster.state='idle'; g.monster.timer=999;
        P.reset(new V(x, y, r.z0 + z), yaw); r.t = t0; step(1);
        P.reset(new V(x, y, r.z0 + z), yaw); P.intent.x=0; P.intent.y=0; P.intent.sprint=!!opts.sprint; step(6);
        if (!P.grounded) { n++; if(!r._fail) r._fail='not grounded at start y='+P.pos.y.toFixed(2)+' '+P.state; continue; }
        P.intent.y = 1; if (opts.jumpDelay) step(Math.round(opts.jumpDelay*120)); P.requestJump();
        let air=false; for (let k=0;k<Math.round((opts.dur||1.2)*120*2);k++){ step(1); if(!P.grounded) air=true; else if(air){ break; } if(P.state==='water') break; }
        P.intent.y=0; step(24);
        n++; const lz = P.pos.z - r.z0;
        if (cond(P, lz)) { ok++; okTimes.push(t0.toFixed(1)); } else if (!r._fail) r._fail = `t0=${t0.toFixed(1)} ${P.state} y=${P.pos.y.toFixed(2)} lz=${lz.toFixed(2)} x=${P.pos.x.toFixed(2)}`;
      }
      return `${r._fail||''} | ${ok}/${n} ok  [${okTimes.slice(0,12).join(' ')}${okTimes.length>12?' …':''}]`;
    };
    const out = [];
    out.push('R11 lift->swing1: ' + scan(10, 0, 4.2, -5.6, 0, 9.2, (P,lz)=> P.state!=='water' && P.pos.y>4.0 && lz<-7.2, {dur:0.6, tStart:4.0, tEnd:7.5}));
    out.push('R11 swing1->H1: ' + scan(10, 0, 4.8, -11.5, 0, 4.6, (P,lz)=> P.grounded && Math.abs(P.pos.y-4.0)<0.05 && lz<-15.9, {dur:0.8}));
    out.push('R11 H1->swing2: ' + scan(10, 0, 4.0, -17.6, 0, 4.6, (P,lz)=> P.state!=='water' && P.pos.y>3.9 && lz<-18.2, {dur:0.5}));
    out.push('R11 swing2->L2: ' + scan(10, 0, 4.8, -22.0, 0, 9.2, (P,lz)=> P.grounded && lz<-26.3 && P.state!=='water', {dur:1.0, tStart:0, tEnd:9.2}));
    out.push('R6 entrance->swing1: ' + scan(5, 0, 0.6, -3.2, 0, 4.2, (P,lz)=> P.state!=='water' && lz<-4.0, {dur:0.6}));
    out.push('R6 swing1->island: ' + scan(5, 0, 1.0, -7.5, 0, 4.2, (P,lz)=> P.grounded && lz<-11.9 && P.pos.y>0.55 && P.pos.y<0.65, {dur:0.9}));
    out.push('R5 entrance->carousel arm: ' + scan(4, 0, 0.6, -3.2, 0, 16.4, (P,lz)=> P.state!=='water' && lz<-4.5, {dur:0.6}));
    out.push('R1 entrance->freezer1: ' + scan(0, -1.2, 0.6, -3.2, 0, 5.3, (P,lz)=> P.state!=='water' && lz<-4.6 && P.pos.y>0.95, {dur:0.6}));
    out.push('R12 dock->ramp: ' + scan(11, 0, 0.6, -8.0, 0, 5.12, (P,lz)=> P.state!=='water' && lz<-9.8, {dur:0.5}));
    out.push('R3 entrance->belt1: ' + scan(2, -2.5, 0.6, -3.2, 0, 1, (P,lz)=> P.state!=='water' && lz<-4.5 && P.pos.y>0.9, {dur:0.6}));
    out.push('R9 station1->station2: ' + scan(8, 0.6, 0.6, -5.9, -0.7, 1, (P,lz)=> P.state!=='water' && lz<-7.2, {dur:0.6}));
    out.push('R8 grid row jump: ' + scan(7, -3, 0.6, -4.8, 0, 1, (P,lz)=> P.state!=='water' && lz<-6.1, {dur:0.6}));
    return out;
  }, process.argv[2]||'normal');
  console.log(res.join('\n')); console.log(errs.join('\n'));
  await browser.close();
})();
