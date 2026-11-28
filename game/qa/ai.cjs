const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 320, height: 200 } });
  const errs=[]; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8123/', { waitUntil: 'load' });
  await page.waitForTimeout(800);
  const res = await page.evaluate(() => {
    const g = window.__game; const V = g.player.pos.constructor; const P = g.player; const M = g.monster;
    g.startRun('normal'); g.state='playing';
    const step = (n=1) => { for (let i=0;i<n;i++) g.fixedStep(1/120); g.items.update(n/120, false); };
    const out=[]; const r=g.rooms[0];
    const s=()=>`${M.state} pos=(${M.pos.x.toFixed(1)},${(M.pos.z-r.z0).toFixed(1)}) target=${M.target?M.target.category:'-'}`;
    // 1. quiet walking on platform: monster should not react
    P.reset(new V(0,0.6,-1.3),0); M.reset(r); M.state='patrol'; M.waypoint.set(-7,0,-20); step(10);
    P.intent.y=0.5; step(120); P.intent.y=0; out.push('1 quiet walk -> '+s());
    // 2. sprint on platform near: sprint noise small radius
    // 3. player splash far side
    P.reset(new V(6,-1.25,-26),0); P.state='water'; g.noise({category:'playerSplash', position:new V(6,0,-26), inWater:true, source:'player'});
    step(30); out.push('3 splash +0.25s -> '+s()); step(120); out.push('3 splash +1.25s -> '+s());
    // 4. move player out, throw a can elsewhere after 2.5s: priority decay redirect
    P.reset(new V(0,0.6,-1.3),0); step(120*1.2);
    g.noise({category:'can', position:new V(-7,0,-10), inWater:true, source:'item'}); step(2); out.push('4 can after 2.5s -> '+s());
    // 5. pebble immediately after a fresh player splash should NOT override
    M.reset(r); M.state='patrol'; step(5);
    g.noise({category:'playerSplash', position:new V(5,0,-15), inWater:true, source:'player'}); step(2);
    g.noise({category:'pebble', position:new V(-5,0,-15), inWater:true, source:'item'}); step(2); out.push('5 pebble vs fresh splash -> '+s());
    // 6. muted audio still heard
    g.audio.setVolumes({master:0}); M.reset(r); M.state='patrol'; step(5);
    const heard=g.noise({category:'can', position:new V(0,0,-15), inWater:true, source:'item'}); out.push('6 muted heard='+heard);
    // 7. flare stun: put burning flare near monster
    M.reset(r); M.state='patrol'; M.pos.set(0,-0.3,r.z0-15); M.bodyY=-0.3; step(2);
    g.items._ignite(new V(1,0,r.z0-15), true); step(5); out.push('7 flare -> '+s());
    step(120*7); out.push('7 after 7s -> '+s());
    g.items.clearWorld(); g.items._ignite(new V(1,0,M.pos.z), true); step(5); out.push('7b immune re-flare -> '+s());
    // 8. attack: player standing at low edge near approaching monster
    g.items.clearWorld(); M.reset(r); M.stunImmuneUntil=-1; M.cfg.senseRadius=3; P.reset(new V(1.5,1.0,r.z0-8.3),0); step(10);
    M.pos.set(4,-0.3,r.z0-8.3); M.state='search'; M.timer=4; M.searchCenter.copy(M.pos); step(120*1.2); out.push('8 attack -> '+s()+' game='+g.state);
    return out;
  });
  console.log(res.join('\n')); console.log(errs.join('\n'));
  await browser.close();
})();
