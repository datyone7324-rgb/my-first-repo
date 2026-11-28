// Low-lying mist: big soft sprites drifting just above the water around the viewer.
// Combined with the scene's exponential fog, distant rooms fade into a hazy glow.
import * as THREE from 'three';

function mistTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d');
  // a few overlapping blobs so each puff is irregular
  for (let i = 0; i < 6; i++) {
    const x = S / 2 + (Math.random() - 0.5) * S * 0.35;
    const y = S / 2 + (Math.random() - 0.5) * S * 0.2;
    const r = S * (0.25 + Math.random() * 0.2);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Mist {
  constructor(scene, max = 70) {
    this.scene = scene;
    this.max = max;
    this.count = 45;
    this.tex = mistTexture();
    this.puffs = [];
    for (let i = 0; i < max; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.tex, color: 0x9cc4bf, transparent: true, opacity: 0, depthWrite: false, fog: true,
      });
      const s = new THREE.Sprite(mat);
      s.renderOrder = 4;
      s.visible = false;
      scene.add(s);
      this.puffs.push({ s, vx: 0, vz: 0, base: 0, life: 0, ttl: 1 });
    }
    this.center = new THREE.Vector3();
  }

  setCount(n) {
    this.count = Math.min(n, this.max);
    this.puffs.forEach((p, i) => { if (i >= this.count) p.s.visible = false; });
  }

  _spawn(p, center, anywhere) {
    const ang = Math.random() * Math.PI * 2;
    const dist = anywhere ? 4 + Math.random() * 40 : 30 + Math.random() * 14;
    p.s.position.set(
      Math.max(-10, Math.min(10, center.x + Math.cos(ang) * dist * 0.35)),
      0.25 + Math.random() * 1.6,
      center.z + Math.sin(ang) * dist,
    );
    const size = 6 + Math.random() * 9;
    p.s.scale.set(size, size * 0.45, 1);
    p.vx = (Math.random() - 0.5) * 0.25;
    p.vz = (Math.random() - 0.5) * 0.35;
    p.base = 0.05 + Math.random() * 0.08;
    p.ttl = 14 + Math.random() * 16;
    p.life = anywhere ? Math.random() * p.ttl : 0;
    p.s.material.rotation = Math.random() * Math.PI;
    p.s.visible = true;
  }

  update(dt, camPos) {
    const first = this.center.lengthSq() === 0 || camPos.distanceTo(this.center) > 60;
    this.center.copy(camPos);
    for (let i = 0; i < this.count; i++) {
      const p = this.puffs[i];
      if (!p.s.visible || first) this._spawn(p, camPos, true);
      p.life += dt;
      p.s.position.x += p.vx * dt;
      p.s.position.z += p.vz * dt;
      const k = p.life / p.ttl;
      const fade = Math.min(1, k * 4) * Math.min(1, (1 - k) * 4);
      p.s.material.opacity = p.base * Math.max(0, fade);
      if (p.life > p.ttl || Math.abs(p.s.position.z - camPos.z) > 48) this._spawn(p, camPos, false);
    }
  }
}
