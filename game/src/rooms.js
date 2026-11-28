// Facility layout: twelve flooded retail rooms, each with a distinct obstacle rule.
import * as THREE from 'three';
import { Collider } from './physics.js';
import { getMaterials, boxGeo, cylGeo, platformMesh, cagedLamp, railing } from './assets.js';
import { signTexture } from './textures.js';
import { clamp, mulberry32 } from './util.js';
import {
  HingedPanel, Mover, Conveyor, SinkingTray, Carousel, Swing, WeighStation, MemoryGrid, warnLamp,
} from './obstacles.js';

export const W = 22; // room width
const TOP = 0.6; // standard walkway height above water

export class Room {
  constructor(game, index, def, z0) {
    this.game = game;
    this.index = index;
    this.def = def;
    this.name = def.name;
    this.instruction = def.instruction;
    this.z0 = z0;
    this.coreL = def.L;
    this.copies = 3;
    this.gap = Math.round(def.L * 0.9); // length of each block field between copies
    this.L = this.copies * this.coreL + (this.copies - 1) * this.gap; // ~5x the original room
    this.segStride = this.coreL + this.gap;
    this.checkpoints = [];
    this.H = def.H || 6.5;
    this.group = new THREE.Group();
    this.group.position.set(0, 0, z0);
    this.group.name = `room-${index}`;
    game.scene.add(this.group);
    this.bounds = { minX: -W / 2 + 0.4, maxX: W / 2 - 0.4, minZ: z0 - this.L, maxZ: z0 };
    this.obstacles = [];
    this.colliders = [];
    this.lightAnchors = [];
    this.lampPoints = [];
    this.pickups = [];
    this.conveyors = [];
    this.ambientFx = [];
    this.spawn = new THREE.Vector3(0, TOP, z0 - 1.3);
    this.spawnYaw = 0;
    this.t = 0;
  }

  containsXZ(p, margin = 0) {
    const b = this.bounds;
    return p.x >= b.minX - margin && p.x <= b.maxX + margin && p.z >= b.minZ - margin && p.z <= b.maxZ + margin;
  }

  containsZ(z) { return z <= this.bounds.maxZ && z > this.bounds.minZ - 1; }

  clampXZ(p, margin) {
    const b = this.bounds;
    p.x = clamp(p.x, b.minX + margin, b.maxX - margin);
    p.z = clamp(p.z, b.minZ + margin + 1.5, b.maxZ - margin - 1.5);
  }

  update(dt) {
    this.t += dt * this.game.diff.obstacleSpeed;
    for (const o of this.obstacles) o.update(this.t, dt);
    for (const f of this.ambientFx) f(this.t, dt);
  }

  reset() {
    this.t = 0;
    for (const o of this.obstacles) o.reset();
    for (const o of this.obstacles) o.update(0, 0);
    for (const p of this.pickups) p.reset();
  }

  setVisible(v) { this.group.visible = v; }

  startSounds() { for (const c of this.conveyors) c.startSound(); }
  stopSounds() { for (const c of this.conveyors) c.stopSound(); }
}

class RoomBuilder {
  constructor(game, room) {
    this.game = game;
    this.room = room;
    this.m = getMaterials();
    this.decor = { cans: [], boxes: [] };
    this.rng = mulberry32(room.index * 101 + 3);
    this.group = room.group; // where geometry goes (a segment sub-group while building copies)
    this.zShift = 0; // z offset of the current segment inside the room
    this.coreMode = false;
    this.firstCopy = true;
    this.lastCopy = true;
    this.shellOpts = null;
  }

  /** Start building one copy of the room's obstacle set at local z offset. */
  beginSegment(zShift, first, last) {
    const g = new THREE.Group();
    g.position.z = zShift;
    this.room.group.add(g);
    this.group = g;
    this.zShift = zShift;
    this.coreMode = true;
    this.firstCopy = first;
    this.lastCopy = last;
  }

  endSegments() {
    this.group = this.room.group;
    this.zShift = 0;
    this.coreMode = false;
  }

  addCollider(obj, hx, hy, hz, opts = {}) {
    const c = new Collider(obj, hx, hy, hz, opts);
    this.game.physics.add(c, this.room.index);
    this.room.colliders.push(c);
    return c;
  }

  box(x, y, z, w, h, d, mat, { collider = true, walkable = true, parent = null, surface, texScale = 1, blocksCamera = true } = {}) {
    const mesh = new THREE.Mesh(boxGeo(w, h, d, texScale), mat);
    mesh.position.set(x, y, z);
    (parent || this.group).add(mesh);
    if (collider) mesh.userData.col = this.addCollider(mesh, w / 2, h / 2, d / 2, { walkable, surface, blocksCamera });
    return mesh;
  }

  platform(x, top, z, w, d, { thick = 0.5, red = false, legs = true } = {}) {
    const mesh = platformMesh(w, thick, d, { red });
    mesh.position.set(x, top - thick / 2, z);
    this.group.add(mesh);
    mesh.userData.col = this.addCollider(mesh, w / 2, thick / 2, d / 2);
    if (legs) {
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(cylGeo(0.08, 0.08, top + 3, 6), this.m.rustDark);
        leg.position.set(x + sx * (w / 2 - 0.2), (top - 3) / 2 - thick / 2, z + sz * (d / 2 - 0.2));
        this.group.add(leg);
      }
    }
    return mesh;
  }

  lamp(x, y, z, color = 'red') {
    const l = cagedLamp(color);
    l.position.set(x, y, z);
    this.room.lampPoints.push({ pos: new THREE.Vector3(x, y + 0.6, z + this.zShift + this.room.z0), color: color === 'red' ? new THREE.Color(1, 0.12, 0.05) : new THREE.Color(1, 0.55, 0.15) });
    this.group.add(l);
    return l;
  }

  anchor(x, y, z, color, intensity, distance = 20) {
    this.room.lightAnchors.push({ pos: new THREE.Vector3(x, y, z + this.zShift + this.room.z0), color: new THREE.Color(color), intensity, distance });
  }

  fluoro(x, y, z, len = 2.4, color = 'teal', rotY = 0) {
    const mat = color === 'red' ? this.m.lampRed : color === 'white' ? this.m.lampWhite : this.m.lampTeal;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    const housing = new THREE.Mesh(boxGeo(0.35, 0.1, len), this.m.darkSteel);
    housing.position.y = 0.05;
    const tube = new THREE.Mesh(boxGeo(0.22, 0.05, len - 0.15), mat);
    tube.position.y = -0.02;
    g.add(housing, tube);
    this.group.add(g);
    return g;
  }

  sign(text, x, y, z, w, h, { rotY = 0, ...opts } = {}) {
    const tex = signTexture(text, { w: Math.round(256 * (w / h)), h: 256, font: `700 ${Math.round(150)}px Oswald, "Arial Narrow", Arial, sans-serif`, ...opts });
    tex.repeat.set(1, 1);
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: opts.emissive ?? 0.25 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), [this.m.darkSteel, this.m.darkSteel, this.m.darkSteel, this.m.darkSteel, mat, this.m.darkSteel]);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    this.group.add(mesh);
    return mesh;
  }

  /** Grocery shelving standing in the water along a wall. */
  shelf(x, z, len, facing = 1, levels = 4) {
    if (this.coreMode) return null;
    const m = this.m;
    const depth = 0.8;
    const top = 2.3;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    this.room.group.add(g);
    const back = new THREE.Mesh(boxGeo(0.06, top + 3, len), m.rust);
    back.position.set(-facing * depth / 2, (top - 3) / 2, 0);
    g.add(back);
    for (const sz of [-1, 1]) {
      const up = new THREE.Mesh(boxGeo(depth, top + 3, 0.06), m.redPaint);
      up.position.set(0, (top - 3) / 2, sz * len / 2);
      g.add(up);
    }
    for (let i = 0; i < levels; i++) {
      const y = -0.25 + i * (top + 0.25) / (levels - 1);
      const s = new THREE.Mesh(boxGeo(depth, 0.05, len), m.rust);
      s.position.set(0, y, 0);
      g.add(s);
      if (y < 0.05) continue;
      // stock
      let zz = -len / 2 + 0.2;
      while (zz < len / 2 - 0.2) {
        const r = this.rng();
        if (r < 0.45) {
          const n = 1 + Math.floor(this.rng() * 3);
          for (let k = 0; k < n; k++) {
            this.decor.cans.push([x + facing * (0.1 + this.rng() * 0.15), y + 0.1 + k * 0.17, z + zz]);
          }
          zz += 0.2;
        } else if (r < 0.75) {
          const bw = 0.35 + this.rng() * 0.25;
          this.decor.boxes.push([x + facing * 0.05, y + 0.18, z + zz + bw / 2, bw]);
          zz += bw + 0.05;
        } else zz += 0.3 + this.rng() * 0.4;
      }
    }
    const colObj = new THREE.Object3D();
    colObj.position.set(0, (top - 3) / 2, 0);
    g.add(colObj);
    this.addCollider(colObj, depth / 2, (top + 3) / 2, len / 2, { walkable: false });
    return g;
  }

  finalizeDecor() {
    const m = this.m;
    const dummy = new THREE.Object3D();
    if (this.decor.cans.length) {
      const im = new THREE.InstancedMesh(cylGeo(0.08, 0.08, 0.16, 10), m.can, this.decor.cans.length);
      this.decor.cans.forEach(([x, y, z], i) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, this.rng() * 6, (this.rng() < 0.05 ? 1.4 : 0));
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      });
      this.room.group.add(im);
    }
    if (this.decor.boxes.length) {
      const im = new THREE.InstancedMesh(boxGeo(1, 1, 1), m.cardboard, this.decor.boxes.length);
      this.decor.boxes.forEach(([x, y, z, w], i) => {
        dummy.position.set(x, y + 0.02, z);
        dummy.rotation.set(0, (this.rng() - 0.5) * 0.3, 0);
        dummy.scale.set(0.5, 0.36, w);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      });
      this.room.group.add(im);
    }
  }

  pickup(type, amount, x, y, z) {
    const p = this.game.items.createPickup(type, amount, new THREE.Vector3(x, y, z + this.zShift + this.room.z0), this.room);
    this.room.pickups.push(p);
  }

  /** Waterfall from a wall outlet (decor + continuous ripples). */
  outlet(x, y, z, side) {
    const m = this.m;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    this.group.add(g);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.18, 8, 20), m.rustDark);
    ring.rotation.y = Math.PI / 2;
    g.add(ring);
    const grate = new THREE.Mesh(new THREE.CircleGeometry(0.85, 20), m.darkSteel);
    grate.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    g.add(grate);
    const tex = this.m.tex.beam.clone();
    tex.needsUpdate = true;
    const fallMat = new THREE.MeshBasicMaterial({ color: 0x9fe7de, map: tex, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(1.1, y), fallMat);
    fall.rotation.y = Math.PI / 2;
    fall.position.set(side * -0.35, -y / 2, 0);
    g.add(fall);
    const wx = x - side * 0.6, wz = z + this.zShift + this.room.z0;
    let acc = 0;
    this.room.ambientFx.push((t, dt) => {
      tex.offset.y = -t * 1.6;
      acc += dt;
      if (acc > 0.3) {
        acc = 0;
        this.game.water.addRipple(wx + (Math.random() - 0.5) * 0.6, wz + (Math.random() - 0.5) * 0.6, 0.3);
      }
    });
  }

  /** In a segment: the walkways at both ends. Remembers the hall options for hall(). */
  shell(opts = {}) {
    if (!this.shellOpts) this.shellOpts = opts;
    const r = this.room, m = this.m;
    const Lc = r.coreL;
    this.platform(0, TOP, -1.75, 6, 3.5);
    this.platform(0, TOP, -Lc + 1.75, 6, 3.5);
    for (const s of [-1, 1]) {
      this.group.add(railing(s * 3, -0.1, s * 3, -2.6, TOP));
      this.group.add(railing(s * 3, -Lc + 2.6, s * 3, -Lc + 0.1, TOP));
      if (this.firstCopy) this.box(s * 3.02, TOP + 0.55, -1.35, 0.08, 1.1, 2.5, m.redPaint, { walkable: false }).visible = false;
      if (this.lastCopy) this.box(s * 3.02, TOP + 0.55, -Lc + 1.35, 0.08, 1.1, 2.5, m.redPaint, { walkable: false }).visible = false;
      this.lamp(s * 2.75, TOP, -3.25, 'red');
      this.lamp(s * 2.75, TOP, -Lc + 3.25, 'red');
    }
    this.anchor(0, 1.6, -3.0, 0xff3a22, 6, 9);
    this.anchor(0, 1.6, -Lc + 3.0, 0xff3a22, 6, 9);
    r.checkpoints.push(new THREE.Vector3(0, TOP, r.z0 + this.zShift - 1.3));
  }

  /** Field of square blocks to jump across, from local z0 to z1 (z1 < z0). */
  blockField(z0, z1) {
    const m = this.m;
    const rng = this.rng;
    const sideMats = [m.crateBlue, m.crateGrey, m.cardboard, m.concrete];
    const block = (x, top, z, size, tag = '', h = top + 3.2) => {
      const sm = sideMats[Math.floor(rng() * sideMats.length)];
      const mesh = new THREE.Mesh(boxGeo(size, h, size), [sm, sm, m.platformTop, sm, sm, sm]);
      mesh.position.set(x, top - h / 2, z);
      this.group.add(mesh);
      this.addCollider(mesh, size / 2, h / 2, size / 2, { surface: sm === m.cardboard ? 'plastic' : 'metal', tag });
      return mesh;
    };
    // main route: a random walk of reachable blocks
    let x = 0, z = z0, top = TOP, prevSize = 3.5;
    let n = 0;
    while (true) {
      const size = 1.2 + rng() * 0.6;
      const gap = 0.6 + rng() * 0.7;
      const nz = z - prevSize / 2 - gap - size / 2 - (n === 0 ? 0 : 0);
      if (nz - size / 2 < z1 + 1.2) break;
      x = clamp(x + (rng() - 0.5) * 2.4, -3.5, 3.5);
      const ntop = clamp(top + (rng() - 0.5) * 0.7, 0.35, 1.6);
      const zc = n === 0 ? z0 - gap - size / 2 : nz;
      block(x, ntop, zc, size, 'route');
      z = zc;
      top = ntop;
      prevSize = size;
      n++;
      // a few optional side blocks around the route
      if (rng() < 0.55) {
        const side = x > 0 ? -1 : 1; // away from the wall, never across the next jump
        const sx = clamp(x + side * (3.4 + rng() * 1.4), -7, 7);
        block(sx, clamp(ntop - 0.2 - rng() * 0.4, 0.3, 1.6), zc, 0.9 + rng() * 0.5);
      }
    }
    // stepping block that leads onto the next walkway
    block(clamp(x * 0.5, -2, 2), Math.min(top, 1.1), z1 + 1.1 + 0.6, 1.4, 'route');
    // scattered tall stacks deeper in the water (scenery you can still climb)
    for (let k = 0; k < 6; k++) {
      const zz = z1 + (z0 - z1) * rng();
      const xx = (rng() < 0.5 ? -1 : 1) * (8 + rng() * 1.2);
      block(xx, 0.4 + rng() * 2.2, zz, 1 + rng() * 0.8);
    }
  }

  /** Walls, floor, ceiling, lights, shelves and the door, for the whole room length. */
  hall() {
    const { mood = 'teal', final = false, first = false, wallMat = null, ceilingMat = null, nextName = '' } = this.shellOpts || {};
    const r = this.room, m = this.m;
    const L = r.L, H = r.H;
    const wm = wallMat || m.wall;
    this.box(0, -3.1, -L / 2 - 0.5, W + 2, 0.2, L + 1, m.floorTile, { collider: false, texScale: 2 });
    for (const s of [-1, 1]) this.box(s * (W / 2 + 0.5), (H - 3.2) / 2, -L / 2 - 0.5, 1, H + 3.2, L + 1, wm, { walkable: false, texScale: 2 });
    this.box(0, H + 0.15, -L / 2 - 0.5, W + 2, 0.3, L + 1, ceilingMat || m.ceiling, { collider: false, texScale: 2 });
    if (first) this.box(0, (H - 3.2) / 2, 0.5, W + 2, H + 3.2, 1, wm, { walkable: false, texScale: 2 });
    const dz = -L - 0.5;
    const dw = final ? 6 : 4, dh = final ? 6 : 3.4;
    const sideW = (W + 2 - dw) / 2;
    for (const s of [-1, 1]) this.box(s * (dw / 2 + sideW / 2), (H - 3.2) / 2, dz, sideW, H + 3.2, 1, wm, { walkable: false, texScale: 2 });
    this.box(0, (TOP + dh + H) / 2, dz, dw, H - TOP - dh, 1, wm, { walkable: false, texScale: 2 });
    this.box(0, (-3.2 + TOP - 0.5) / 2, dz, dw, TOP - 0.5 + 3.2, 1, wm, { walkable: false, texScale: 2 });
    this.platform(0, TOP, dz, dw, 1.02, { legs: false });
    const teal = mood === 'red' ? 0xd8604a : 0x6fe6d8;
    for (let i = 0; i < Math.floor(L / 7); i++) {
      const z = -3 - i * 7;
      this.fluoro(-4.5, H - 0.1, z, 2.4, mood === 'red' ? 'red' : 'teal');
      this.fluoro(4.5, H - 0.1, z - 3.5, 2.4, mood === 'red' ? 'red' : i % 3 === 1 ? 'white' : 'teal');
    }
    for (let z = -8; z > -L + 4; z -= 12) {
      const alt = Math.round(-z / 12) % 2 === 0;
      this.anchor(alt ? -4.5 : 4.5, H - 0.6, z, alt ? teal : (mood === 'red' ? 0x6fe6d8 : teal), mood === 'red' ? 24 : 34, 24);
    }
    // grocery shelving along both walls for the whole length
    for (let z = -6; z > -L + 6; z -= 14) {
      for (const s of [-1, 1]) this.shelf(s * 10.1, z - 5.5, 11, -s, 4);
    }
    if (!final && nextName) this.sign(nextName.toUpperCase(), 0, TOP + dh + 0.55, dz + 0.53, 4, 0.7, { fg: '#e8e1d2', emissive: 0.35 });
  }
}

// ======================================================================= room definitions

const segsLid = (closed, warn) => [
  { name: 'closed', d: closed, a: 0, b: 0 },
  { name: 'warn', d: warn, a: 0, b: 5 },
  { name: 'open', d: 0.5, a: 5, b: 80 },
  { name: 'hold', d: 1.2, a: 80, b: 80 },
  { name: 'close', d: 0.5, a: 80, b: 0 },
];

export const ROOM_DEFS = [
  {
    name: 'Frozen Aisle',
    instruction: 'Hop across the freezers and crates. Stay out of the water.',
    L: 30,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ first: true, nextName: 'Cold Storage' });
      const freezers = [[-1.5, -5.5], [1.5, -8.3], [-1.2, -11.1], [1.6, -13.9], [-1.4, -16.7], [1.3, -19.5], [-1.1, -22.3], [1.4, -25.0]];
      freezers.forEach(([x, z], i) => {
        const bw = 2.4, bd = 1.6, top = 0.9, t = 0.12;
        const wallH = top + 0.8;
        const cy = top - wallH / 2;
        rb.box(x, cy, z + bd / 2 - t / 2, bw, wallH, t, m.enamel);
        rb.box(x, cy, z - bd / 2 + t / 2, bw, wallH, t, m.enamelPlain);
        rb.box(x - bw / 2 + t / 2, cy, z, t, wallH, bd - 2 * t, m.enamelPlain);
        rb.box(x + bw / 2 - t / 2, cy, z, t, wallH, bd - 2 * t, m.enamelPlain);
        // lids stay shut in this first room: a steady place to learn jumping
        rb.box(x, top + 0.05, z, bw, 0.1, bd, [m.steel, m.steel, m.frostGlass, m.steel, m.steel, m.steel], { surface: 'plastic' });
      });
      for (const s of [-1, 1]) {
        rb.shelf(s * 10.1, -8, 9, -s);
        rb.shelf(s * 10.1, -21, 9, -s);
      }
      rb.sign('FROZEN FOODS', -6, 4.6, -12, 4, 0.8, { rotY: 0.3, emissive: 0.4 });
      rb.sign('SUPERMARKET', 6.5, 4.8, -6, 4.2, 0.9, { rotY: -0.35, fg: '#e9d9c9' });
    },
  },
  {
    name: 'Cold Storage',
    instruction: 'Ride the pallets. A shut door will knock you off.',
    L: 31.5,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Express Lanes', wallMat: m.wallTeal });
      rb.platform(0, TOP, -15.5, 5, 4);
      const ferry = (zA, zB, zGate, phase) => {
        for (const s of [-1, 1]) rb.box(s * 0.7, 0.05, (zA + zB) / 2, 0.12, 0.1, Math.abs(zB - zA) + 2, m.steel, { collider: false });
        const g = new THREE.Group();
        rb.group.add(g);
        const pallet = new THREE.Mesh(boxGeo(2, 0.3, 2), [m.cardboard, m.cardboard, m.platformTop, m.cardboard, m.cardboard, m.cardboard]);
        pallet.position.y = 0.4;
        g.add(pallet);
        rb.addCollider(pallet, 1, 0.15, 1, { dynamic: true });
        const lampP = warnLamp(g, 0.85, 0.6, 0.85);
        new Mover(rb, {
          obj: g, from: new THREE.Vector3(0, 0, zA), to: new THREE.Vector3(0, 0, zB), phase, sound: 'pallet', lamp: lampP, warnOn: ['go', 'back'],
          segs: [
            { name: 'dockA', d: 2.2, a: 0, b: 0 }, { name: 'go', d: 2.5, a: 0, b: 1 },
            { name: 'dockB', d: 0.8, a: 1, b: 1 }, { name: 'back', d: 2.5, a: 1, b: 0 },
          ],
        });
        // gate frame
        for (const s of [-1, 1]) rb.box(s * 1.75, 1.6, zGate, 0.25, 6.6, 0.3, m.yellowPaint, { walkable: false });
        rb.box(0, 4.1, zGate, 3.75, 0.3, 0.3, m.yellowPaint, { walkable: false });
        const closedD = e ? 2.0 : 2.6;
        const gsegs = [
          { name: 'open', d: 9.9, a: 0, b: 0 }, { name: 'warn', d: 0.8, a: 0, b: 0 },
          { name: 'closing', d: 0.5, a: 0, b: 1 }, { name: 'closed', d: closedD, a: 1, b: 1 },
          { name: 'opening', d: 0.5, a: 1, b: 0 }, { name: 'open2', d: 16 - 9.9 - 0.8 - 1 - closedD, a: 0, b: 0 },
        ];
        const gl = warnLamp(rb.group, 0, 4.35, zGate + 0.2);
        for (const s of [-1, 1]) {
          const leaf = new THREE.Group();
          rb.group.add(leaf);
          const pane = new THREE.Mesh(boxGeo(1.15, 3.05, 0.15), [m.steel, m.steel, m.steel, m.steel, m.frostGlass, m.frostGlass]);
          pane.position.y = 0.85 + 3.05 / 2;
          leaf.add(pane);
          const stripe = new THREE.Mesh(boxGeo(1.15, 0.25, 0.17), m.hazard);
          stripe.position.y = 1.0;
          leaf.add(stripe);
          rb.addCollider(pane, 0.575, 1.525, 0.075, { dynamic: true, walkable: false });
          new Mover(rb, {
            obj: leaf, from: new THREE.Vector3(s * 2.55, 0, zGate), to: new THREE.Vector3(s * 0.575, 0, zGate),
            phase, segs: gsegs, sound: s > 0 ? 'gate' : null, lamp: s > 0 ? gl : null, warnOn: ['closing', 'closed'],
          });
        }
      };
      ferry(-4.6, -12.4, -8.5, 0);
      ferry(-18.6, -26.4, -22.5, 3);
      rb.pickup('flare', 1, 1.8, TOP, -16.6);
      for (const s of [-1, 1]) {
        rb.shelf(s * 10.1, -10, 12, -s, 3);
        rb.shelf(s * 10.1, -24, 10, -s, 3);
      }
      rb.sign('COLD STORAGE', 0, 5.2, -13.5, 4.6, 0.9, { fg: '#cfeff0', border: '#2a6a6a', bg: '#0a1414', emissive: 0.5 });
      rb.fluoro(0, 6.3, -15.5, 3, 'white', Math.PI / 2);
    },
  },
  {
    name: 'Express Lanes',
    instruction: 'Belts pull you along. Read their direction before you jump.',
    L: 31,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Returns Bay', mood: 'red' });
      const belts = [
        [-2.5, -7.3, 7.4, 2.0], [0, -11.5, 7, -3.0], [2.6, -20, 6, 2.4], [-0.2, -24.25, 5.5, -3.2],
      ];
      for (const [x, z, len, speed] of belts) {
        rb.room.conveyors.push(new Conveyor(rb, { x, z, len, w: 1.1, top: 0.95, speed }));
        // lane light pole
        const pole = rb.box(x - 0.85, 1.6, z + len / 2 - 0.4, 0.08, 3.2, 0.08, m.steel, { collider: false });
        pole.visible = true;
        rb.lamp(x - 0.85, 3.1, z + len / 2 - 0.4, speed > 0 ? 'red' : 'amber');
      }
      rb.platform(2.6, 0.95, -15.6, 1.6, 2.8);
      // cash register on the bagging counter
      const reg = rb.box(2.6, 1.15, -14.6, 0.5, 0.35, 0.4, m.counterDark, { walkable: true });
      reg.rotation.y = 0;
      rb.pickup('pebble', 3, 2.6, 0.95, -16.3);
      if (e) rb.platform(-2.4, TOP, -18, 1.6, 1.6);
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -15, 20, -s, 4);
      rb.sign('EXPRESS 10 ITEMS OR LESS', 0, 4.9, -9, 6, 0.8, { emissive: 0.3 });
      [1, 2, 3, 4].forEach((n, i) => rb.sign(String(n), belts[i][0] - 0.85, 3.55, belts[i][1] + belts[i][2] / 2 - 0.4, 0.5, 0.5, { emissive: 0.6, border: '#c8951c' }));
    },
  },
  {
    name: 'Returns Bay',
    instruction: 'Trays sink under your weight. Keep moving.',
    L: 28,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Display Carousels', wallMat: m.wallTeal });
      const trays = [[0, -5.2], [2.1, -7.7], [-0.2, -10.2], [-2.5, -12.6], [-0.3, -15.0], [2.0, -17.4], [0.1, -19.9], [-1.9, -22.3]];
      for (const [x, z] of trays) new SinkingTray(rb, { x, z, w: 1.8, d: 1.8, top: 0.35 });
      if (e) rb.platform(2.6, TOP, -12.6, 1.6, 1.6);
      // returns counter + stacked bins on the side
      rb.box(-7.5, 0.4, -3.5, 5, 1.6, 1.2, m.counter, { walkable: false });
      for (let i = 0; i < 6; i++) rb.box(7.5 + (i % 2) * 0.9, -0.2 + Math.floor(i / 2) * 0.55, -10 - (i % 3) * 1.2, 0.8, 0.5, 1.1, m.crateBlue, { collider: false });
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -16, 14, -s, 3);
      rb.sign('RETURNS', 0, 4.6, -11, 3.2, 0.9, { emissive: 0.4 });
    },
  },
  {
    name: 'Display Carousels',
    instruction: 'Ride the turntables until the arm lines up.',
    L: 30.5,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Stock Swings', mood: 'red' });
      const signTex = signTexture('SALE', { w: 512, h: 192, bg: '#7c1712', fg: '#f3e9d2', border: '#f3e9d2' });
      const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: 0.3 });
      new Carousel(rb, { x: 0, z: -9, top: 0.8, armLen: 8, armW: 1.3, hubR: 1.5, speedDeg: e ? 17 : 22, phaseDeg: 0, signMat });
      rb.platform(0, TOP, -15.5, 3, 2);
      new Carousel(rb, { x: 0, z: -21.5, top: 0.8, armLen: 8, armW: 1.3, hubR: 1.5, speedDeg: e ? -15 : -20, phaseDeg: 90, signMat });
      rb.pickup('can', 1, 1, TOP, -15.5);
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -15, 18, -s, 4);
    },
  },
  {
    name: 'Stock Swings',
    instruction: 'Jump on as a tray swings close. Jump off at the far end.',
    L: 34.5,
    H: 10,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Retracting Racks', wallMat: m.wallTeal });
      const period = e ? 5.0 : 4.2;
      new Swing(rb, { x: 0, z: -7.5, pivotY: 8.6, R: 8, ampDeg: 19, period, phase: 0, w: 2.2, d: 1.8, axis: 'z' });
      rb.platform(0, TOP, -12.9, 3, 2);
      new Swing(rb, { x: 0, z: -17.5, pivotY: 8.6, R: 8, ampDeg: 19, period, phase: Math.PI / 2, w: 2.2, d: 1.8, axis: 'z' });
      rb.platform(0, TOP, -22.9, 3, 2);
      new Swing(rb, { x: 0, z: -27.5, pivotY: 8.6, R: 8, ampDeg: 19, period, phase: Math.PI, w: 2.2, d: 1.8, axis: 'z' });
      rb.pickup('pebble', 3, 1, TOP, -22.9);
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -17, 24, -s, 4);
      // hanging hooks
      for (const [x, z] of [[-6, -10], [6, -20], [-5, -27]]) {
        rb.box(x, 7.5, z, 0.05, 5, 0.05, m.steel, { collider: false });
        const hook = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.06, 6, 12, Math.PI * 1.4), m.rust);
        hook.position.set(x, 4.8, z);
        rb.group.add(hook);
      }
    },
  },
  {
    name: 'Retracting Racks',
    instruction: 'Shelves rattle, then pull back into the rack. Move on before they go.',
    L: 29,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Stocktake Grid', mood: 'red' });
      // central rack spine
      rb.box(-1.0, 0.75, -14.25, 3.2, 7.5, 20.5, m.rust, { walkable: false });
      rb.room.spawn.x = 1.5;
      for (let i = 0; i < 3; i++) rb.box(0.62, 1.7 + i * 0.9, -14.25, 0.05, 0.08, 20.5, m.yellowPaint, { collider: false });
      for (let zz = -4.2; zz > -24.5; zz -= 3.4) rb.box(0.62, 1.2, zz, 0.1, 4.4, 0.1, m.redPaint, { collider: false });
      for (let zz = -5; zz > -24; zz -= 1.1) for (let i = 0; i < 2; i++) if (rb.rng() < 0.7) rb.box(-0.6 + rb.rng() * 0.6, 2.05 + i * 0.9, zz, 1.1, 0.5, 0.8, m.cardboard, { collider: false });
      const ext = e ? 4.0 : 3.0, rat = e ? 1.5 : 1.1;
      const zs = [-5.7, -9.1, -12.5, -15.9, -19.3, -22.7];
      zs.forEach((z, i) => {
        const g = new THREE.Group();
        rb.group.add(g);
        const shelfMesh = platformMesh(1.8, 0.18, 2.4);
        shelfMesh.position.y = 0.7 - 0.09;
        g.add(shelfMesh);
        rb.addCollider(shelfMesh, 0.9, 0.09, 1.2, { dynamic: true });
        // bracket
        const br = new THREE.Mesh(boxGeo(1.6, 0.25, 0.1), m.rust);
        br.position.set(0, 0.42, 0);
        g.add(br);
        const lamp = warnLamp(g, 0.75, 0.75, 1.05);
        new Mover(rb, {
          obj: g, from: new THREE.Vector3(1.5, 0, z), to: new THREE.Vector3(-0.4, 0, z), phase: -i * 0.85,
          sound: 'shelf', jitter: 'rattle', rattleDur: rat, lamp,
          segs: [
            { name: 'extended', d: ext, a: 0, b: 0 }, { name: 'rattle', d: rat, a: 0, b: 0 },
            { name: 'retract', d: 0.45, a: 0, b: 1 }, { name: 'gone', d: 1.6, a: 1, b: 1 },
            { name: 'extend', d: 0.45, a: 1, b: 0 },
          ],
        });
      });
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -15, 20, -s, 4);
      rb.sign('STOCKROOM', -1.0, 4.9, -3.95, 3, 0.7, { emissive: 0.3 });
    },
  },
  {
    name: 'Stocktake Grid',
    instruction: 'Stand on the plate. Memorise the lit tiles, then cross on them.',
    L: 23.6,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Weigh Stations', wallMat: m.wallTeal });
      new MemoryGrid(rb, { cols: 4, rows: 8, x0: -3, z0: -4.8, step: 2, tile: 1.4, top: TOP, plate: { x: 0, y: TOP, z: -2.7, w: 1.4, d: 0.9 } });
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -12, 16, -s, 3);
      rb.sign('STOCKTAKE IN PROGRESS', 0, 4.8, -11, 5.4, 0.8, { emissive: 0.35 });
    },
  },
  {
    name: 'Weigh Stations',
    instruction: 'Scales tip under weight. Cross before they tip you off.',
    L: 27.5,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Jammed Checkouts', mood: 'red' });
      const st = [[0, -5.4, 'x', -1], [2.4, -8.2, 'z', -1], [0.2, -11.0, 'x', -1], [-2.4, -13.6, 'z', 1], [-0.2, -16.4, 'x', -1], [2.2, -19.2, 'z', -1], [0, -22.0, 'x', -1]];
      for (const [x, z, axis, sign] of st) new WeighStation(rb, { x, z, w: 2, d: 2, top: TOP, axis, sign, rateDeg: 14, maxDeg: 46 });
      rb.pickup('can', 1, 0, TOP, -25.2);
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -14, 18, -s, 4);
      rb.sign('PRODUCE  -  WEIGH HERE', 0, 4.8, -12, 5.5, 0.8, { emissive: 0.35 });
    },
  },
  {
    name: 'Jammed Checkouts',
    instruction: 'Belts and sliding barriers. Time both.',
    L: 32,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Lift Transfer', wallMat: m.wallTeal });
      const parked = e ? 3.2 : 2.4;
      const lanes = [
        { x: 0, z: -8.0, len: 8.8, speed: 2.0, bars: [[-8.5, 0]] },
        { x: 2.6, z: -16, len: 8, speed: -2.6, bars: [[-16, 1.6]] },
        { x: 0, z: -23.75, len: 7.5, speed: 2.2, bars: [[-22.0, 0.8], [-25.5, 3.0]] },
      ];
      for (const ln of lanes) {
        rb.room.conveyors.push(new Conveyor(rb, { x: ln.x, z: ln.z, len: ln.len, w: 1.2, top: 0.95, speed: ln.speed }));
        for (const [bz, ph] of ln.bars) {
          // housing on the -x side
          rb.box(ln.x - 1.75, 1.3, bz, 1.2, 2.6, 0.6, m.counterDark, { walkable: false });
          const g = new THREE.Group();
          rb.group.add(g);
          const pane = new THREE.Mesh(boxGeo(1.5, 1.45, 0.25), [m.hazard, m.hazard, m.hazard, m.hazard, m.redPaint, m.redPaint]);
          pane.position.y = 1.0 + 1.45 / 2;
          g.add(pane);
          rb.addCollider(pane, 0.75, 0.725, 0.125, { dynamic: true, walkable: false });
          const lamp = warnLamp(rb.group, ln.x - 1.75, 2.7, bz);
          new Mover(rb, {
            obj: g, from: new THREE.Vector3(ln.x - 1.75, 0, bz), to: new THREE.Vector3(ln.x + 0.25, 0, bz), phase: ph,
            sound: 'barrier', lamp, warnOn: ['sweep', 'blocked'],
            segs: [
              { name: 'parked', d: parked, a: 0, b: 0 }, { name: 'warn', d: 0.5, a: 0, b: 0 },
              { name: 'sweep', d: 0.3, a: 0, b: 1, ease: 'out' }, { name: 'blocked', d: 1.0, a: 1, b: 1 },
              { name: 'back', d: 0.6, a: 1, b: 0 },
            ],
          });
        }
      }
      // bagging counter where the last belt starts: somewhere to stand and read the barriers
      rb.platform(0, 0.95, -19.4, 1.4, 0.8);
      rb.pickup('pebble', 3, -1.8, TOP, -30.5);
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -16, 22, -s, 4);
      rb.sign('CHECKOUT CLOSED', -5.5, 4.6, -14, 3.8, 0.7, { rotY: 0.35, emissive: 0.35 });
    },
  },
  {
    name: 'Lift Transfer',
    instruction: 'Ride the lift up and catch the swinging tray.',
    L: 33.1,
    H: 13,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ nextName: 'Final Dispatch', mood: 'red' });
      const lift = (z, topY, botY, startTop, size = 2.2) => {
        const g = new THREE.Group();
        rb.group.add(g);
        const plat = platformMesh(2.2, 0.3, size);
        plat.position.y = -0.15;
        g.add(plat);
        rb.addCollider(plat, 1.1, 0.15, size / 2, { dynamic: true });
        const column = new THREE.Mesh(boxGeo(0.7, 1, 0.7), m.yellowPaint);
        rb.group.add(column);
        const lamp = warnLamp(g, 0.95, 0.08, 0.95);
        const segs = startTop
          // 9.2 s cycle = exactly 2 swing periods, so lift and tray stay in sync
          ? [{ name: 'top', d: 3.6, a: 0, b: 0 }, { name: 'down', d: 1.6, a: 0, b: 1 }, { name: 'bottom', d: 2.4, a: 1, b: 1 }, { name: 'up', d: 1.6, a: 1, b: 0 }]
          : [{ name: 'bottom', d: 2.4, a: 0, b: 0 }, { name: 'up', d: 1.6, a: 0, b: 1 }, { name: 'top', d: 3.6, a: 1, b: 1 }, { name: 'down', d: 1.6, a: 1, b: 0 }];
        const from = new THREE.Vector3(0, startTop ? topY : botY, z), to = new THREE.Vector3(0, startTop ? botY : topY, z);
        const mv = new Mover(rb, { obj: g, from, to, segs, sound: 'lift', lamp, warnOn: ['up', 'down'] });
        rb.room.ambientFx.push(() => {
          const y = g.position.y - 0.3;
          column.scale.y = y + 3;
          column.position.set(0, (y - 3) / 2, z);
        });
        return mv;
      };
      lift(-5.5, e ? 4.3 : 4.1, TOP, false);
      new Swing(rb, { x: 0, z: -11.5, pivotY: 12.2, R: 8.2, ampDeg: 23, period: 4.6, phase: 0, w: 2.4, d: 2.2, axis: 'z' });
      // high ledge on pillars
      rb.platform(0, 4.0, -17.0, 3, 2);
      rb.group.add(railing(-1.5, -16.1, -1.5, -17.9, 4.0));
      rb.group.add(railing(1.5, -16.1, 1.5, -17.9, 4.0));
      rb.pickup('flare', 1, 0.8, 4.0, -17.0);
      new Swing(rb, { x: 0, z: -22.4, pivotY: 12.2, R: 8.2, ampDeg: 21.5, period: 4.6, phase: Math.PI, w: 2.4, d: 2.4, axis: 'z' });
      lift(-28.15, 4.1, TOP, true, 2.8);
      for (const s of [-1, 1]) rb.shelf(s * 10.1, -16, 26, -s, 4);
      rb.sign('GOODS LIFT', 3.6, 6.0, -5.5, 3, 0.7, { rotY: -0.5, emissive: 0.4 });
    },
  },
  {
    name: 'Final Dispatch',
    instruction: 'Loading ramps flip up. Cross only while they lie flat.',
    L: 34.5,
    H: 14,
    final: true,
    build(rb, e) {
      const m = rb.m;
      rb.shell({ final: true, wallMat: m.wallTeal });
      const flat = e ? 3.4 : 2.4, warn = e ? 0.9 : 0.6;
      const segs = [
        { name: 'flat', d: flat, a: 0, b: 0 }, { name: 'warn', d: warn, a: 0, b: 3 },
        { name: 'up', d: 0.22, a: 3, b: 58, ease: 'out' }, { name: 'hold', d: 0.9, a: 58, b: 58 },
        { name: 'down', d: 1.0, a: 58, b: 0 },
      ];
      const ramps = [[-4.0, -7.2], [-9.8, -13.0], [-15.6, -18.8], [-21.4, -24.6], [-27.2, -30.4]];
      ramps.forEach(([z1, z2], i) => {
        const farHinge = i % 2 === 0;
        new HingedPanel(rb, {
          x: 0, y: TOP, z: farHinge ? z2 : z1, w: 2.6, len: 3.2, thick: 0.3, dir: farHinge ? 1 : -1, kind: 'ramp',
          segs, phase: i * 1.3,
          decorate: (panel) => {
            const chev = new THREE.Mesh(boxGeo(1.2, 0.02, 1.2), m.yellowPaint);
            chev.position.y = 0.16;
            chev.rotation.y = Math.PI / 4;
            panel.add(chev);
          },
        });
        // hinge barrel
        rb.box(0, TOP - 0.15, farHinge ? z2 : z1, 2.7, 0.2, 0.2, m.steel, { collider: false });
      });
      for (const z of [-8.5, -14.3, -20.1, -25.9]) rb.platform(0, TOP, z, 2.6, 1.4);
      // the great exit
      if (rb.lastCopy) {
      rb.sign('EXIT', 0, 8.0, -34.47, 5, 1.4, { icon: 'arrowUp', fg: '#c9fff6', bg: '#062624', border: '#7ff5e6', glow: '#7ff5e6', emissive: 1.2 });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xaef7ee });
      const glowWall = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), glowMat);
      glowWall.position.set(0, TOP + 3, -36.4);
      rb.group.add(glowWall);
      rb.platform(0, TOP, -35.6, 6, 1.6, { legs: false });
      for (const s of [-1, 1]) rb.box(s * 3.2, TOP + 3, -35.0, 0.4, 6, 0.4, m.yellowPaint, { walkable: false });
      rb.anchor(0, 3.5, -33.5, 0x9ff8ec, 45, 20);
      }
      for (const s of [-1, 1]) {
        rb.outlet(s * 10.6, 3.2, -22, s);
        rb.outlet(s * 10.6, 3.6, -9, s);
      }
      // skylight beams
      const beamMat = new THREE.MeshBasicMaterial({ map: m.tex.beam, color: 0x6fe6d8, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      for (const [x, z] of [[-3, -12], [2, -18], [-1, -25]]) {
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 2.4, 13, 12, 1, true), beamMat);
        beam.position.set(x, 7, z);
        beam.rotation.z = 0.1;
        rb.group.add(beam);
      }
      rb.fluoro(0, 13.8, -18, 6, 'white', Math.PI / 2);
      // hanging hook
      rb.box(7, 10.5, -6, 0.06, 7, 0.06, m.steel, { collider: false });
      rb.box(7, 6.8, -6, 0.5, 0.5, 0.4, m.rust, { collider: false });
    },
  },
];

export function buildFacility(game) {
  const rooms = [];
  let z0 = 0;
  const easy = game.diff.extraPlatforms;
  ROOM_DEFS.forEach((def, i) => {
    const room = new Room(game, i, def, z0);
    const rb = new RoomBuilder(game, room);
    for (let k = 0; k < room.copies; k++) {
      const zs = -k * room.segStride;
      rb.beginSegment(zs, k === 0, k === room.copies - 1);
      def.build(rb, easy);
      if (k < room.copies - 1) rb.blockField(-room.coreL, -room.segStride);
    }
    rb.endSegments();
    rb.hall();
    rb.finalizeDecor();
    room.reset();
    rooms.push(room);
    z0 -= room.L + 1;
  });
  return { rooms, totalLength: -z0 };
}
