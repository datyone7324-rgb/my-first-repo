// Reusable, data-driven obstacle components. Each one owns Object3Ds whose
// transforms drive the attached dynamic colliders, so the visible geometry and
// the collision surface are always in the same place.
import * as THREE from 'three';
import { cycle, clamp, damp, lerp, mulberry32, DEG } from './util.js';
import { getMaterials, boxGeo, cylGeo, platformMesh } from './assets.js';

const _v = new THREE.Vector3();

export class Obstacle {
  constructor(room) {
    this.room = room;
    this.game = room.game;
    room.obstacles.push(this);
    this.lastPhase = null;
  }
  update(t, dt) {}
  reset() { this.lastPhase = null; }
  worldPos(obj, out = new THREE.Vector3()) { return obj.getWorldPosition(out); }
  occupied(col, within = 0.03) { return col.occupiedAt !== undefined && col.occupiedAt >= this.game.simTime - within; }
  phaseChanged(name) {
    const ch = name !== this.lastPhase && this.lastPhase !== null;
    this.lastPhase = name;
    return ch;
  }
}

/** Blinking warning lamp helper. */
export function warnLamp(parent, x, y, z) {
  const m = getMaterials();
  const mat = m.lampAmber.clone();
  const lamp = new THREE.Mesh(cylGeo(0.07, 0.07, 0.1, 10), mat);
  lamp.position.set(x, y, z);
  parent.add(lamp);
  return {
    mesh: lamp,
    set(on, t = 0) {
      mat.emissiveIntensity = on ? (Math.sin(t * 22) > 0 ? 4 : 0.6) : 0.25;
    },
  };
}

// ------------------------------------------------------------------ hinged lid / ramp
export class HingedPanel extends Obstacle {
  /**
   * opts: x,z hinge position (room local), y top height at rest, w (along x), len (along z), thick,
   *       dir (+1: panel extends toward +z from hinge, -1 toward -z), maxAngle (deg),
   *       segs [{name,d,a,b,ease}], phase, mats, kind 'lid' | 'ramp'
   */
  constructor(rb, o) {
    super(rb.room);
    this.o = o;
    const m = getMaterials();
    this.pivot = new THREE.Group();
    this.pivot.position.set(o.x, o.y, o.z);
    rb.group.add(this.pivot);
    const panel = o.mesh || platformMesh(o.w, o.thick, o.len, { red: o.red });
    panel.position.set(0, -o.thick / 2, (o.dir * o.len) / 2);
    this.pivot.add(panel);
    this.panel = panel;
    this.col = rb.addCollider(panel, o.w / 2, o.thick / 2, o.len / 2, { dynamic: true, surface: o.surface || 'metal' });
    if (o.decorate) o.decorate(panel, m);
    this.lamp = o.lamp !== false ? warnLamp(this.pivot, o.w / 2 - 0.12, 0.08, o.dir * 0.12) : null;
    this.angle = 0;
  }
  update(t) {
    const c = cycle(t + (this.o.phase || 0), this.o.segs);
    this.angle = c.v;
    this.pivot.rotation.x = -this.o.dir * c.v * DEG;
    if (this.lamp) this.lamp.set(c.name === 'warn' || c.name === 'open' || c.name === 'up' || c.name === 'hold', t);
    if (this.phaseChanged(c.name)) {
      const p = this.worldPos(this.panel, _v);
      const a = this.game.audio;
      if (c.name === 'open' || c.name === 'up') {
        if (this.o.kind === 'ramp') a.whir(p, 0.35, 0.4, 1.6), a.clunk(p, 0.8, 0.7);
        else a.creak(p, 0.6, 0.18), a.clunk(p, 0.4, 1.3);
      } else if (c.name === 'closed' || c.name === 'flat') {
        a.clunk(p, this.o.kind === 'ramp' ? 0.9 : 0.5, this.o.kind === 'ramp' ? 0.6 : 1.1);
      } else if (c.name === 'warn') a.buzzer(p, 0.25, 0.08);
    }
  }
}

// ------------------------------------------------------------------ keyframed mover
export class Mover extends Obstacle {
  /** opts: obj (Object3D already in room), from, to (Vector3 local), segs (a/b in 0..1), phase,
   *  sound: 'pallet' | 'gate' | 'lift' | 'shelf' | 'barrier', jitter (segment name that rattles) */
  constructor(rb, o) {
    super(rb.room);
    this.o = o;
    this.obj = o.obj;
    this.from = o.from.clone();
    this.to = o.to.clone();
    this.lamp = o.lamp || null;
    this.k = 0;
    this.rng = mulberry32(7);
  }
  update(t) {
    const c = cycle(t + (this.o.phase || 0), this.o.segs);
    this.k = c.v;
    this.obj.position.lerpVectors(this.from, this.to, c.v);
    if (this.o.jitter && c.name === this.o.jitter) {
      this.obj.position.x += (this.rng() - 0.5) * 0.04;
      this.obj.position.y += (this.rng() - 0.5) * 0.03;
      this.obj.rotation.z = (this.rng() - 0.5) * 0.04;
    } else this.obj.rotation.z = 0;
    if (this.lamp) this.lamp.set(c.name === 'warn' || c.name === this.o.jitter || (this.o.warnOn || []).includes(c.name), t);
    if (this.phaseChanged(c.name)) this._sound(c.name);
  }
  _sound(name) {
    const a = this.game.audio;
    const p = this.worldPos(this.obj, _v);
    const s = this.o.sound;
    if (s === 'pallet') {
      if (name === 'go' || name === 'back') a.whir(p, 1.0, 0.25, 0.8);
      else a.clunk(p, 0.35, 0.8);
    } else if (s === 'gate') {
      if (name === 'closing' || name === 'opening') a.slide(p, 0.5, 0.3);
      else if (name === 'warn') a.buzzer(p, 0.5, 0.12);
    } else if (s === 'lift') {
      if (name === 'up' || name === 'down') a.whir(p, 1.4, 0.3, 0.7);
      else a.clunk(p, 0.45, 0.9);
    } else if (s === 'shelf') {
      if (name === 'rattle') a.rattle(p, this.o.rattleDur || 1, 0.3);
      else if (name === 'retract' || name === 'extend') a.slide(p, 0.35, 0.25);
    } else if (s === 'barrier') {
      if (name === 'sweep' || name === 'back') a.slide(p, 0.3, 0.3);
      else if (name === 'warn') a.beep(p, 660, 0.15, 0.12);
    }
  }
}

// ------------------------------------------------------------------ conveyor belt
export class Conveyor extends Obstacle {
  /** opts: x, z, len (along z), w, top, speed (m/s, + = toward +z), counter height */
  constructor(rb, o) {
    super(rb.room);
    const m = getMaterials();
    this.o = o;
    const g = new THREE.Group();
    g.position.set(o.x, 0, o.z);
    if (o.rotY) g.rotation.y = o.rotY;
    rb.group.add(g);
    // counter body (from below water up to belt)
    const bodyH = o.top + 1.2;
    const body = new THREE.Mesh(boxGeo(o.w + 0.3, bodyH - 0.06, o.len + 0.2), m.counter);
    body.position.y = o.top - 0.06 - (bodyH - 0.06) / 2;
    g.add(body);
    rb.addCollider(body, (o.w + 0.3) / 2, (bodyH - 0.06) / 2, (o.len + 0.2) / 2, { walkable: false, surface: 'plastic' });
    // belt surface
    const beltMat = m.belt.clone();
    beltMat.map = m.belt.map.clone();
    beltMat.map.needsUpdate = true;
    beltMat.map.repeat.set(1, o.len / 1.2);
    this.beltMat = beltMat;
    const belt = new THREE.Mesh(boxGeo(o.w, 0.08, o.len), [m.darkSteel, m.darkSteel, beltMat, m.darkSteel, m.darkSteel, m.darkSteel]);
    belt.position.y = o.top - 0.04;
    g.add(belt);
    this.col = rb.addCollider(belt, o.w / 2, 0.04, o.len / 2, { conveyor: new THREE.Vector3(0, 0, o.speed), surface: 'plastic' });
    // side rails + rollers
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(boxGeo(0.08, 0.12, o.len + 0.1), m.steel);
      rail.position.set(s * (o.w / 2 + 0.06), o.top - 0.02, 0);
      g.add(rail);
    }
    for (const s of [-1, 1]) {
      const roller = new THREE.Mesh(cylGeo(0.07, 0.07, o.w, 10), m.steel);
      roller.rotation.z = Math.PI / 2;
      roller.position.set(0, o.top - 0.07, s * o.len / 2);
      g.add(roller);
    }
    // direction arrows painted on the counter side
    this.group = g;
    this.offset = 0;
    this.loopHandle = null;
    this.soundPos = new THREE.Vector3();
  }
  update(t, dt) {
    const speed = this.o.speed * this.game.diff.obstacleSpeed;
    this.offset -= (speed * dt) / 1.2;
    this.beltMat.map.offset.y = this.offset;
  }
  startSound() {
    if (this.loopHandle || !this.game.audio.ctx) return;
    this.group.getWorldPosition(this.soundPos);
    this.soundPos.y = this.o.top;
    this.loopHandle = this.game.audio.loop('motor', this.soundPos, 0.06);
  }
  stopSound() {
    if (this.loopHandle) this.loopHandle.stop();
    this.loopHandle = null;
  }
}

// ------------------------------------------------------------------ sinking tray
export class SinkingTray extends Obstacle {
  constructor(rb, o) {
    super(rb.room);
    const m = getMaterials();
    this.o = o;
    this.base = o.top;
    this.g = new THREE.Group();
    this.g.position.set(o.x, o.top, o.z);
    rb.group.add(this.g);
    const h = 0.42;
    const tray = new THREE.Mesh(boxGeo(o.w, h, o.d), [m.crateBlue, m.crateBlue, m.platformTop, m.crateBlue, m.crateBlue, m.crateBlue]);
    tray.position.y = -h / 2;
    this.g.add(tray);
    // rim
    for (const [x, z, w, d] of [[0, o.d / 2 - 0.05, o.w, 0.1], [0, -o.d / 2 + 0.05, o.w, 0.1], [o.w / 2 - 0.05, 0, 0.1, o.d], [-o.w / 2 + 0.05, 0, 0.1, o.d]]) {
      const r = new THREE.Mesh(boxGeo(w, 0.06, d), m.crateGrey);
      r.position.set(x, 0.03, z);
      this.g.add(r);
    }
    this.col = rb.addCollider(tray, o.w / 2, h / 2, o.d / 2, { dynamic: true, surface: 'plastic' });
    this.lamp = warnLamp(this.g, o.w / 2 - 0.15, 0.1, o.d / 2 - 0.15);
    this.reset();
  }
  reset() {
    super.reset();
    this.sink = 0;
    this.onTime = 0;
    this.offTime = 0;
    this.creaked = false;
    this.bubbleT = 0;
  }
  update(t, dt) {
    const d = this.game.diff;
    const occ = this.occupied(this.col);
    if (occ) {
      this.onTime += dt;
      this.offTime = 0;
    } else {
      this.offTime += dt;
      if (this.offTime > 0.8) this.onTime = 0;
    }
    const delay = 0.45 * d.warnMult;
    const p = this.worldPos(this.g, _v);
    if (this.onTime > delay) {
      this.sink = Math.min(1.6, this.sink + 0.42 * d.sinkMult * dt);
      if (!this.creaked) {
        this.creaked = true;
        this.game.audio.creak(p, 1.0, 0.22);
      }
      this.bubbleT -= dt;
      if (this.bubbleT <= 0 && this.base - this.sink < 0.15) {
        this.bubbleT = 0.35;
        this.game.water.addRipple(p.x + (Math.random() - 0.5) * this.o.w, p.z + (Math.random() - 0.5) * this.o.d, 0.18);
        this.game.audio.bubbles(p, 3);
      }
    } else if (!occ && this.offTime > 0.8) {
      this.sink = Math.max(0, this.sink - 0.5 * dt);
      this.creaked = false;
    }
    const wob = this.onTime > 0 ? Math.sin(t * 9) * 0.03 * Math.min(1, this.sink + 0.3) : 0;
    this.g.position.y = this.base - this.sink;
    this.g.rotation.set(wob, 0, wob * 0.7);
    this.lamp.set(this.onTime > 0.05, t);
  }
}

// ------------------------------------------------------------------ rotating display
export class Carousel extends Obstacle {
  constructor(rb, o) {
    super(rb.room);
    const m = getMaterials();
    this.o = o;
    const g = (this.g = new THREE.Group());
    g.position.set(o.x, o.top, o.z);
    rb.group.add(g);
    // central column (static)
    const col = new THREE.Mesh(cylGeo(0.55, 0.7, o.top + 3, 16), m.redPaint);
    col.position.set(o.x, (o.top - 3) / 2 - 0.25, o.z);
    rb.group.add(col);
    // hub (two crossed squares approximate a disc)
    const hubR = o.hubR || 1.5;
    const hubVis = new THREE.Mesh(cylGeo(hubR, hubR, 0.3, 28), [m.platformTopRed, m.platformTopRed, m.hazard]);
    hubVis.material = m.platformTop;
    hubVis.position.y = -0.15;
    g.add(hubVis);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(hubR, 0.05, 6, 32), m.yellowPaint);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.0;
    g.add(rim);
    const s = hubR * 1.414 * 0.92;
    for (const r of [0, Math.PI / 4]) {
      const o3 = new THREE.Object3D();
      o3.position.y = -0.15;
      o3.rotation.y = r;
      g.add(o3);
      rb.addCollider(o3, s / 2, 0.15, s / 2, { dynamic: true });
    }
    // arm plank
    const arm = platformMesh(o.armLen, 0.25, o.armW);
    arm.position.y = -0.125;
    g.add(arm);
    rb.addCollider(arm, o.armLen / 2, 0.125, o.armW / 2, { dynamic: true });
    // spinning sale sign above
    const pole = new THREE.Mesh(cylGeo(0.05, 0.05, 2.6, 8), m.steel);
    pole.position.y = 1.3 + 1.2;
    const signPivot = new THREE.Group();
    signPivot.position.y = 3.9;
    g.add(pole);
    g.add(signPivot);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 0.06), [m.darkSteel, m.darkSteel, m.darkSteel, m.darkSteel, o.signMat, o.signMat]);
    signPivot.add(sign);
    // product stacks on hub edge (decor, no collision; low)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const can = new THREE.Mesh(cylGeo(0.09, 0.09, 0.18, 10), m.can);
      can.position.set(Math.cos(a) * (hubR - 0.2), 0.09, Math.sin(a) * (hubR - 0.2));
      if (Math.abs(Math.sin(a)) > 0.35) g.add(can);
    }
    this.lastClick = 0;
  }
  update(t) {
    const a = (this.o.speedDeg * t + (this.o.phaseDeg || 0)) * DEG;
    this.g.rotation.y = a;
    const q = Math.floor((this.o.speedDeg * t + (this.o.phaseDeg || 0)) / 90);
    if (q !== this.lastClick) {
      this.lastClick = q;
      this.game.audio.clunk(this.worldPos(this.g, _v), 0.18, 1.6);
    }
  }
}

// ------------------------------------------------------------------ pendulum swing tray
export class Swing extends Obstacle {
  /** opts: x, z pivot, pivotY, R (rope length), ampDeg, period, phase, w, d, axis 'z'|'x' */
  constructor(rb, o) {
    super(rb.room);
    const m = getMaterials();
    this.o = o;
    const room = { group: rb.group };
    // pivot beam
    const beam = new THREE.Mesh(boxGeo(o.axis === 'x' ? 0.3 : o.w + 1.2, 0.3, o.axis === 'x' ? o.d + 1.2 : 0.3), m.rustDark);
    beam.position.set(o.x, o.pivotY + 0.15, o.z);
    room.group.add(beam);
    this.chainPivot = new THREE.Group();
    this.chainPivot.position.set(o.x, o.pivotY, o.z);
    room.group.add(this.chainPivot);
    for (const s of [-1, 1]) {
      const ch = new THREE.Mesh(cylGeo(0.03, 0.03, o.R, 6), m.steel);
      if (o.axis === 'x') ch.position.set(0, -o.R / 2, s * (o.d / 2 - 0.15));
      else ch.position.set(s * (o.w / 2 - 0.15), -o.R / 2, 0);
      this.chainPivot.add(ch);
    }
    this.tray = new THREE.Group();
    room.group.add(this.tray);
    const tray = platformMesh(o.w, 0.2, o.d);
    tray.position.y = -0.1;
    this.tray.add(tray);
    // stock on tray corners (low boxes as visual lip)
    const lip = new THREE.Mesh(boxGeo(o.w, 0.35, 0.12), m.cardboard);
    lip.position.set(0, 0.17, o.axis === 'x' ? 0 : 0);
    lip.visible = false;
    this.tray.add(lip);
    this.col = rb.addCollider(tray, o.w / 2, 0.1, o.d / 2, { dynamic: true });
    this.lastSide = 0;
  }
  update(t) {
    const o = this.o;
    const th = o.ampDeg * DEG * Math.sin((t / o.period) * Math.PI * 2 + (o.phase || 0));
    const off = Math.sin(th) * o.R;
    const y = o.pivotY - Math.cos(th) * o.R;
    if (o.axis === 'x') {
      this.tray.position.set(o.x + off, y, o.z);
      this.chainPivot.rotation.set(0, 0, th);
    } else {
      this.tray.position.set(o.x, y, o.z + off);
      this.chainPivot.rotation.set(-th, 0, 0);
    }
    const side = Math.sign(Math.cos((t / o.period) * Math.PI * 2 + (o.phase || 0)));
    if (side !== this.lastSide) {
      this.lastSide = side;
      this.game.audio.creak(this.worldPos(this.tray, _v), 0.7, 0.12);
    }
  }
}

// ------------------------------------------------------------------ tilting weigh station
export class WeighStation extends Obstacle {
  constructor(rb, o) {
    super(rb.room);
    const m = getMaterials();
    this.o = o;
    const room = { group: rb.group };
    const post = new THREE.Mesh(cylGeo(0.22, 0.3, o.top + 3, 10), m.steel);
    post.position.set(o.x, (o.top - 3) / 2 - 0.2, o.z);
    room.group.add(post);
    // dial head
    const dial = new THREE.Mesh(cylGeo(0.42, 0.42, 0.12, 20), m.enamelPlain);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(o.x, o.top - 0.55, o.z + o.d / 2 + 0.1);
    room.group.add(dial);
    this.needle = new THREE.Mesh(boxGeo(0.03, 0.34, 0.02), m.redPaint);
    this.needle.geometry = boxGeo(0.03, 0.34, 0.02);
    const np = new THREE.Group();
    np.position.set(o.x, o.top - 0.55, o.z + o.d / 2 + 0.17);
    this.needle.position.y = 0.15;
    np.add(this.needle);
    room.group.add(np);
    this.needlePivot = np;
    this.pivot = new THREE.Group();
    this.pivot.position.set(o.x, o.top, o.z);
    room.group.add(this.pivot);
    const plate = platformMesh(o.w, 0.2, o.d);
    plate.position.y = -0.1;
    this.pivot.add(plate);
    this.col = rb.addCollider(plate, o.w / 2, 0.1, o.d / 2, { dynamic: true });
    this.lamp = warnLamp(this.pivot, 0, 0.06, 0);
    this.reset();
  }
  reset() {
    super.reset();
    this.angle = 0;
    this.onTime = 0;
    this.offTime = 0;
    this.creaked = false;
  }
  update(t, dt) {
    const d = this.game.diff;
    const occ = this.occupied(this.col);
    if (occ) { this.onTime += dt; this.offTime = 0; } else { this.offTime += dt; this.onTime = 0; }
    if (occ && this.onTime > 0.25 * d.warnMult) {
      this.angle = Math.min(this.o.maxDeg, this.angle + this.o.rateDeg * d.tiltMult * dt);
      if (!this.creaked) {
        this.creaked = true;
        this.game.audio.creak(this.worldPos(this.pivot, _v), 1.4, 0.2);
      }
    } else if (this.offTime > 0.4) {
      this.angle = Math.max(0, this.angle - 30 * dt);
      if (this.angle === 0) this.creaked = false;
    }
    const a = this.angle * DEG * this.o.sign;
    if (this.o.axis === 'x') this.pivot.rotation.set(a, 0, 0);
    else this.pivot.rotation.set(0, 0, a);
    this.needlePivot.rotation.z = -this.angle * DEG * 3;
    this.lamp.set(this.angle > 18, t);
  }
}

// ------------------------------------------------------------------ memory grid
export class MemoryGrid extends Obstacle {
  /** opts: cols, rows, x0 (centre x of col 0), z0 (centre z of row 0), step, tile, top, plate {x,z,w,d} */
  constructor(rb, o) {
    super(rb.room);
    const m = getMaterials();
    this.o = o;
    this.tiles = [];
    this.parent = rb.group;
    const room = { group: rb.group };
    for (let r = 0; r < o.rows; r++) {
      for (let c = 0; c < o.cols; c++) {
        const g = new THREE.Group();
        const x = o.x0 + c * o.step, z = o.z0 - r * o.step;
        g.position.set(x, o.top, z);
        room.group.add(g);
        const mat = m.tileLit.clone();
        const tile = new THREE.Mesh(boxGeo(o.tile, 0.18, o.tile), [m.darkSteel, m.darkSteel, mat, m.darkSteel, m.darkSteel, m.darkSteel]);
        tile.position.y = -0.09;
        g.add(tile);
        const frame = new THREE.Mesh(boxGeo(o.tile + 0.12, 0.12, o.tile + 0.12), m.darkSteel);
        frame.position.y = -0.2;
        g.add(frame);
        const post = new THREE.Mesh(cylGeo(0.1, 0.1, o.top + 3, 6), m.rustDark);
        post.position.set(x, (o.top - 3) / 2 - 0.3, z);
        room.group.add(post);
        const col = rb.addCollider(tile, o.tile / 2, 0.09, o.tile / 2, { dynamic: true, surface: 'plastic' });
        this.tiles.push({ r, c, g, mat, col, state: 'idle', t: 0, baseY: o.top });
      }
    }
    // start plate
    const p = o.plate;
    const plateMat = m.lampAmber.clone();
    plateMat.emissiveIntensity = 0.6;
    this.plateMat = plateMat;
    const plate = new THREE.Mesh(boxGeo(p.w, 0.04, p.d), plateMat);
    plate.position.set(p.x, p.y + 0.02, p.z);
    room.group.add(plate);
    this.plateCenter = new THREE.Vector3(p.x, p.y, p.z);
    this.attempt = 0;
    this.reset();
  }
  reset() {
    super.reset();
    this.state = 'idle'; // idle -> preview -> active -> failed
    this.timer = 0;
    this.attempt = 0;
    this._newPath();
    for (const t of this.tiles) this._restore(t);
  }
  _restore(t) {
    t.state = 'idle';
    t.g.position.y = t.baseY;
    t.g.visible = true;
    t.col.active = true;
    t.mat.emissive.setHex(0x000000);
    t.mat.color.setHex(0xd8e2e0);
  }
  _newPath() {
    const rng = mulberry32(1000 + this.room.index * 31 + this.attempt * 7);
    const { cols, rows } = this.o;
    let c = Math.floor(rng() * cols);
    this.path = [];
    for (let r = 0; r < rows; r++) {
      if (r > 0) {
        const moves = [-1, 0, 1].filter((d) => c + d >= 0 && c + d < cols);
        c += moves[Math.floor(rng() * moves.length)];
      }
      this.path.push(r * cols + c);
    }
    this.pathSet = new Set(this.path);
  }
  playerOnPlate() {
    const pl = this.game.player;
    const local = _v.copy(pl.pos);
    this.parent.worldToLocal(local);
    const p = this.o.plate;
    return pl.grounded && Math.abs(local.x - p.x) < p.w / 2 + 0.1 && Math.abs(local.z - p.z) < p.d / 2 + 0.1 && Math.abs(local.y - p.y) < 0.3;
  }
  update(t, dt) {
    const g = this.game;
    const previewStep = 0.55 * g.diff.previewMult;
    this.timer += dt;
    const onPlate = this.playerOnPlate();
    this.plateMat.emissiveIntensity = this.state === 'idle' || this.state === 'failed' ? 1.5 + Math.sin(t * 4) : 0.3;
    if ((this.state === 'idle' || this.state === 'failed') && onPlate) {
      if (this.state === 'failed') {
        this.attempt++;
        this._newPath();
        for (const tl of this.tiles) this._restore(tl);
      }
      this.state = 'preview';
      this.timer = 0;
      g.audio.beep(this.plateCenter.clone().applyMatrix4(this.parent.matrixWorld), 520, 0.2, 0.2);
    }
    if (this.state === 'preview') {
      const idx = Math.floor(this.timer / previewStep);
      for (const tl of this.tiles) tl.mat.emissive.setHex(0x000000);
      if (idx < this.path.length) {
        const tl = this.tiles[this.path[idx]];
        const f = (this.timer % previewStep) / previewStep;
        tl.mat.emissive.setRGB(0.15 * (1 - f * 0.5), 0.9 * (1 - f * 0.5), 0.7 * (1 - f * 0.5));
        if (idx !== this._lastIdx) {
          this._lastIdx = idx;
          g.audio.beep(this.worldPos(tl.g, _v), 600 + idx * 70, 0.12, 0.14);
        }
      } else if (this.timer > previewStep * (this.path.length + 0.6)) {
        this.state = 'active';
        this._lastIdx = -1;
        g.ui.toast('Go.');
      }
    }
    // stepping logic (always: stepping a wrong tile at any time drops it)
    for (let i = 0; i < this.tiles.length; i++) {
      const tl = this.tiles[i];
      if (tl.state === 'idle' && tl.col.active && this.occupied(tl.col)) {
        if (this.pathSet.has(i) && this.state === 'active') {
          tl.state = 'safe';
          tl.mat.emissive.setRGB(0.05, 0.35, 0.28);
          g.audio.beep(this.worldPos(tl.g, _v), 880, 0.08, 0.1);
        } else if (!this.pathSet.has(i) || this.state !== 'active') {
          if (!this.pathSet.has(i)) {
            tl.state = 'wrong';
            tl.t = 0;
            tl.mat.emissive.setRGB(1, 0.08, 0.04);
            g.audio.buzzer(this.worldPos(tl.g, _v), 0.3, 0.2);
            if (this.state === 'active' || this.state === 'preview') this.state = 'failed';
            else this.state = 'failed';
          }
        }
      }
      if (tl.state === 'wrong') {
        tl.t += dt;
        if (tl.t > 0.3) {
          tl.col.active = false;
          tl.g.position.y = Math.max(tl.baseY - 3, tl.g.position.y - dt * 6);
          if (tl.t > 0.32 && tl.t < 0.36) g.water.splash(this.worldPos(tl.g, _v).setY(0), 0.5), g.audio.splash(_v, 0.5);
        }
      }
    }
    // auto-restore dropped tiles once the player is off the grid
    if (this.state === 'failed' && !this.tiles.some((tl) => this.occupied(tl.col, 0.5))) {
      for (const tl of this.tiles) if (tl.state === 'wrong' && tl.t > 3) this._restore(tl), (tl.state = 'idle');
    }
  }
}
