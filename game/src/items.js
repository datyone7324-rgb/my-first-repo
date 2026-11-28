// Inventory, throwable distractions (pebble, tin can, flare), flashlight and pickups.
import * as THREE from 'three';
import { CONFIG } from './config.js';
import { getMaterials, cylGeo } from './assets.js';

const DOWN = new THREE.Vector3(0, -1, 0);
const _v = new THREE.Vector3();
const _d = new THREE.Vector3();

export const SLOTS = [
  { id: 'pebble', label: 'Pebbles', key: '1' },
  { id: 'flashlight', label: 'Flashlight', key: '2' },
  { id: 'flare', label: 'Flare', key: '3' },
  { id: 'can', label: 'Tin Can', key: '4' },
];

export class Items {
  constructor(game) {
    this.game = game;
    this.cfg = CONFIG.items;
    this.counts = { pebble: 0, can: 0, flare: 0, flashlight: 1 };
    this.selected = 0;
    this.cooldown = 0;
    this.projectiles = [];
    this.flares = [];
    this.floaters = [];
    this.scheduled = [];
    this.flashlightOn = false;
    const m = getMaterials();
    this.pebbleGeo = new THREE.DodecahedronGeometry(0.05, 0);
    this.canGeo = cylGeo(0.06, 0.06, 0.15, 12);
    this.flareGeo = cylGeo(0.025, 0.025, 0.28, 8);

    // trajectory preview
    const N = 48;
    this.arcPositions = new Float32Array(N * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.arcPositions, 3));
    this.arc = new THREE.Line(g, new THREE.LineDashedMaterial({ color: 0xffe2c0, dashSize: 0.18, gapSize: 0.12, transparent: true, opacity: 0.55, depthWrite: false }));
    this.arc.frustumCulled = false;
    this.arc.renderOrder = 5;
    this.arcN = N;
    game.scene.add(this.arc);
    this.marker = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 24), new THREE.MeshBasicMaterial({ color: 0xffe2c0, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }));
    this.marker.rotation.x = -Math.PI / 2;
    this.marker.renderOrder = 5;
    game.scene.add(this.marker);

    // flashlight + flare light (fixed light count => no shader recompiles)
    this.flashlight = new THREE.SpotLight(0xfff1d6, 0, 26, 0.42, 0.45, 1.4);
    this.flashlight.position.set(0.25, -0.2, 0);
    this.flashlight.target.position.set(0.1, -0.3, -5);
    game.camera.add(this.flashlight);
    game.camera.add(this.flashlight.target);
    this.flareLight = new THREE.PointLight(0xff3a1a, 0, 16, 1.6);
    game.scene.add(this.flareLight);
  }

  resetInventory() {
    this.counts = { pebble: this.cfg.pebble.start, can: this.cfg.can.start, flare: this.cfg.flare.start, flashlight: 1 };
    this.selected = 0;
    this.flashlightOn = false;
    this.clearWorld();
  }

  snapshot() { return { counts: { ...this.counts }, selected: this.selected, flashlightOn: this.flashlightOn }; }

  restore(s) {
    this.counts = { ...s.counts };
    this.selected = s.selected;
    this.flashlightOn = s.flashlightOn;
    this.clearWorld();
  }

  clearWorld() {
    for (const p of this.projectiles) this.game.scene.remove(p.mesh);
    for (const f of this.flares) { this.game.scene.remove(f.mesh); if (f.loop) f.loop.stop(); }
    for (const f of this.floaters) this.game.scene.remove(f.mesh);
    this.projectiles = [];
    this.flares = [];
    this.floaters = [];
    this.scheduled = [];
    this.flareLight.intensity = 0;
  }

  get current() { return SLOTS[this.selected].id; }

  select(i) {
    if (i < 0 || i >= SLOTS.length || i === this.selected) return;
    this.selected = i;
    this.game.audio.ui_select();
    this.game.ui.updateInventory();
  }

  cycleSelect(d) { this.select((this.selected + d + SLOTS.length) % SLOTS.length); }

  isThrowable(id = this.current) { return id === 'pebble' || id === 'can' || id === 'flare'; }

  use() {
    const id = this.current;
    const g = this.game;
    if (this.cooldown > 0) return;
    if (id === 'flashlight') {
      this.flashlightOn = !this.flashlightOn;
      g.audio.beep(null, this.flashlightOn ? 1500 : 1100, 0.03, 0.12);
      this.cooldown = 0.2;
      g.ui.updateInventory();
      return;
    }
    if (!this.counts[id]) {
      g.ui.toast(`No ${SLOTS[this.selected].label.toLowerCase()} left`);
      return;
    }
    this.counts[id]--;
    this.cooldown = this.cfg[id].cooldown;
    const { origin, vel } = this.throwParams(id);
    const m = getMaterials();
    const geo = id === 'pebble' ? this.pebbleGeo : id === 'can' ? this.canGeo : this.flareGeo;
    const mesh = new THREE.Mesh(geo, id === 'pebble' ? m.pebble : id === 'can' ? m.can : m.flare);
    mesh.position.copy(origin);
    g.scene.add(mesh);
    this.projectiles.push({ id, pos: origin.clone(), vel, mesh, life: 6, spin: new THREE.Vector3(Math.random() * 10, Math.random() * 10, 0) });
    g.player.playThrow();
    g.viewModel.playThrow();
    g.audio.throwWhoosh(origin);
    g.ui.updateInventory();
  }

  throwParams(id) {
    const g = this.game;
    const cam = g.camera;
    const origin = new THREE.Vector3();
    cam.getWorldDirection(_d);
    if (g.cameraRig.distance > 0.5) {
      origin.copy(g.player.pos).add(_v.set(0, 1.5, 0));
    } else {
      cam.getWorldPosition(origin);
      origin.add(_v.set(Math.cos(g.player.yaw) * 0.25, -0.2, -Math.sin(g.player.yaw) * 0.25));
    }
    const speed = this.cfg[id].speed;
    const vel = _d.clone().multiplyScalar(speed);
    vel.y += 2.5;
    return { origin, vel };
  }

  update(dt, showAim) {
    const g = this.game;
    this.cooldown = Math.max(0, this.cooldown - dt);
    const G = this.cfg.throwGravity;
    // projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.vel.y -= G * dt;
      const step = p.vel.length() * dt;
      _d.copy(p.vel).normalize();
      const hit = step > 0 ? g.physics.raycast(p.pos, _d, step + 0.05) : null;
      if (hit) {
        p.pos.addScaledVector(_d, Math.max(0, hit.t - 0.05));
        this._impactSurface(p, hit);
        if (p.dead) { this._remove(i); continue; }
      } else p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);
      p.mesh.rotation.x += p.spin.x * dt;
      p.mesh.rotation.y += p.spin.y * dt;
      if (p.pos.y <= g.water.level) {
        this._impactWater(p);
        this._remove(i);
        continue;
      }
      if (p.life <= 0) this._remove(i);
    }
    // scheduled skip splashes (pebble)
    for (let i = this.scheduled.length - 1; i >= 0; i--) {
      const s = this.scheduled[i];
      s.t -= dt;
      if (s.t <= 0) {
        this.scheduled.splice(i, 1);
        s.fn();
      }
    }
    // floating cans
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.t += dt;
      f.mesh.position.y = g.water.level - 0.02 + Math.sin(f.t * 2.3) * 0.02;
      f.mesh.rotation.z = Math.PI / 2 + Math.sin(f.t * 1.7) * 0.15;
      if (f.t > this.cfg.can.floatTime) {
        g.scene.remove(f.mesh);
        this.floaters.splice(i, 1);
      }
    }
    // flares
    let flareI = 0;
    for (let i = this.flares.length - 1; i >= 0; i--) {
      const f = this.flares[i];
      f.t += dt;
      const burning = f.t < this.cfg.flare.burnTime;
      if (burning) {
        flareI = Math.max(flareI, 22 * (0.8 + Math.random() * 0.4) * Math.min(1, (this.cfg.flare.burnTime - f.t) * 0.8));
        this.flareLight.position.copy(f.mesh.position).add(_v.set(0, 0.4, 0));
        if (f.onWater) f.mesh.position.y = g.water.level + Math.sin(f.t * 2) * 0.02;
        // stun check: creature within radius of a burning flare
        const mo = g.monster;
        const d = Math.hypot(mo.pos.x - f.mesh.position.x, mo.pos.z - f.mesh.position.z);
        if (d < this.cfg.flare.stunRadius && mo.bodyY > -2.5 && mo.stun()) g.ui.toast('The flare drove it back');
        if (Math.random() < dt * 30) g.water.splashes.burst(f.mesh.position.x, f.mesh.position.y + 0.15, f.mesh.position.z, 0.02);
      } else {
        f.mesh.material = getMaterials().flare;
        if (f.loop) { f.loop.stop(); f.loop = null; }
        if (f.t > this.cfg.flare.burnTime + 3) {
          g.scene.remove(f.mesh);
          this.flares.splice(i, 1);
        }
      }
    }
    this.flareLight.intensity = flareI;

    // flashlight
    this.flashlight.intensity = this.flashlightOn ? 38 : 0;

    // aim preview
    const aim = showAim && this.isThrowable() && this.counts[this.current] > 0;
    this.arc.visible = aim;
    this.marker.visible = aim;
    if (aim) this._updateArc();
  }

  _updateArc() {
    const g = this.game;
    const { origin, vel } = this.throwParams(this.current);
    const p = origin.clone();
    const v = vel.clone();
    const dt = 0.04;
    const G = this.cfg.throwGravity;
    let n = 0;
    let landed = false;
    for (; n < this.arcN; n++) {
      this.arcPositions[n * 3] = p.x;
      this.arcPositions[n * 3 + 1] = p.y;
      this.arcPositions[n * 3 + 2] = p.z;
      if (landed) break;
      v.y -= G * dt;
      const step = v.length() * dt;
      _d.copy(v).normalize();
      const hit = g.physics.raycast(p, _d, step);
      if (hit) {
        p.addScaledVector(_d, hit.t);
        landed = true;
        this.marker.position.copy(p).add(_v.copy(hit.normal).multiplyScalar(0.02));
        this.marker.lookAt(_v.copy(p).add(hit.normal));
        continue;
      }
      p.addScaledVector(v, dt);
      if (p.y <= g.water.level) {
        p.y = g.water.level;
        landed = true;
        this.marker.position.set(p.x, g.water.level + 0.02, p.z);
        this.marker.rotation.set(-Math.PI / 2, 0, 0);
      }
    }
    for (let k = n + 1; k < this.arcN; k++) {
      this.arcPositions[k * 3] = p.x;
      this.arcPositions[k * 3 + 1] = p.y;
      this.arcPositions[k * 3 + 2] = p.z;
    }
    this.marker.visible = landed;
    this.arc.geometry.attributes.position.needsUpdate = true;
    this.arc.geometry.setDrawRange(0, Math.min(this.arcN, n + 1));
    this.arc.computeLineDistances();
  }

  _remove(i) {
    const p = this.projectiles[i];
    this.game.scene.remove(p.mesh);
    this.projectiles.splice(i, 1);
  }

  _impactSurface(p, hit) {
    const g = this.game;
    if (p.id === 'flare') {
      this._ignite(p.pos.clone(), false);
      p.dead = true;
      return;
    }
    if (p.id === 'can') {
      if (!p.clattered) {
        p.clattered = true;
        g.noise({ category: 'canClatter', position: p.pos, inWater: false, source: 'item' });
      }
    } else g.audio.clatter(p.pos, 0.25);
    // bounce
    const vn = p.vel.dot(hit.normal);
    p.vel.addScaledVector(hit.normal, -1.6 * vn).multiplyScalar(0.45);
    if (p.vel.length() < 1.2) p.dead = true;
  }

  _impactWater(p) {
    const g = this.game;
    const pos = p.pos.clone();
    pos.y = g.water.level;
    if (p.id === 'pebble') {
      // a skipping pebble: a short series of small splashes along its path
      const hv = new THREE.Vector3(p.vel.x, 0, p.vel.z).multiplyScalar(0.32);
      const n = this.cfg.pebble.skips;
      for (let k = 0; k < n; k++) {
        const at = pos.clone().addScaledVector(hv, k * (1 - k * 0.15));
        const fire = () => {
          g.water.splash(at, 0.22 - k * 0.04);
          g.noise({ category: 'pebble', position: at, inWater: true, source: 'item' });
        };
        if (k === 0) fire();
        else this.scheduled.push({ t: k * this.cfg.pebble.skipInterval, fn: fire });
      }
    } else if (p.id === 'can') {
      g.water.splash(pos, 0.7);
      g.noise({ category: 'can', position: pos, inWater: true, source: 'item' });
      const mesh = new THREE.Mesh(this.canGeo, getMaterials().can);
      mesh.position.copy(pos);
      g.scene.add(mesh);
      this.floaters.push({ mesh, t: 0 });
    } else if (p.id === 'flare') {
      g.water.splash(pos, 0.35);
      g.noise({ category: 'flareSplash', position: pos, inWater: true, source: 'item' });
      this._ignite(pos, true);
    }
  }

  _ignite(pos, onWater) {
    const g = this.game;
    for (const f of this.flares) if (f.t < this.cfg.flare.burnTime) f.t = this.cfg.flare.burnTime; // one burning flare at a time
    const mesh = new THREE.Mesh(this.flareGeo, getMaterials().flareLit);
    mesh.position.copy(pos);
    mesh.rotation.z = Math.PI / 2;
    g.scene.add(mesh);
    const loop = g.audio.loop('sizzle', pos, 0.08);
    g.audio.beep(pos, 220, 0.3, 0.2);
    this.flares.push({ mesh, t: 0, onWater, loop });
  }

  // ------------------------------------------------------------ pickups
  createPickup(type, amount, pos, room) {
    const m = getMaterials();
    const g = new THREE.Group();
    g.position.copy(pos);
    if (type === 'pebble') {
      const sack = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshStandardMaterial({ color: 0x6b5a40, roughness: 0.9 }));
      sack.scale.set(1, 0.8, 1);
      sack.position.y = 0.13;
      g.add(sack);
      const tie = new THREE.Mesh(cylGeo(0.05, 0.08, 0.08, 8), sack.material);
      tie.position.y = 0.28;
      g.add(tie);
    } else if (type === 'can') {
      const c = new THREE.Mesh(this.canGeo, m.can);
      c.position.y = 0.08;
      g.add(c);
    } else if (type === 'flare') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.2), m.redPaint);
      box.position.y = 0.07;
      g.add(box);
      const f = new THREE.Mesh(this.flareGeo, m.flare);
      f.rotation.z = Math.PI / 2;
      f.position.y = 0.17;
      g.add(f);
    }
    const glow = new THREE.Sprite(m.pickupGlow);
    glow.scale.set(0.9, 0.9, 0.9);
    glow.position.y = 0.2;
    g.add(glow);
    room.group.parent.add(g);
    const pk = {
      type, amount, pos: pos.clone(), group: g, collected: false, room,
      reset() { this.collected = false; this.group.visible = true; },
    };
    return pk;
  }

  collect(pk) {
    const g = this.game;
    if (pk.collected) return;
    const max = this.cfg[pk.type].max;
    if (this.counts[pk.type] >= max) {
      g.ui.toast('Can\'t carry more');
      return;
    }
    pk.collected = true;
    pk.group.visible = false;
    this.counts[pk.type] = Math.min(max, this.counts[pk.type] + pk.amount);
    g.audio.ui_pickup();
    const label = SLOTS.find((s) => s.id === pk.type).label;
    g.ui.toast(`+${pk.amount} ${label}`);
    g.ui.updateInventory();
  }

  nearestPickup(pos, rooms, maxDist = 1.7) {
    let best = null, bd = maxDist;
    for (const r of rooms) for (const p of r.pickups) {
      if (p.collected) continue;
      const d = p.pos.distanceTo(pos);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  animatePickups(rooms, t) {
    for (const r of rooms) for (const p of r.pickups) {
      if (p.collected) continue;
      p.group.children[0].position.y = 0.1 + Math.sin(t * 2 + p.pos.x) * 0.04 + (p.type === 'pebble' ? 0.03 : 0);
      p.group.rotation.y = t * 0.8;
    }
  }
}
