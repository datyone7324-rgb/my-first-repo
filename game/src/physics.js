// Oriented-box collision world. Every collider follows an Object3D's world
// transform, so visuals and collision can never drift apart.
import * as THREE from 'three';

const _lo = new THREE.Vector3();
const _ld = new THREE.Vector3();
const _p = new THREE.Vector3();
const _q = new THREE.Vector3();
const _n = new THREE.Vector3();
const _rot = new THREE.Matrix3();

export class Collider {
  /**
   * @param {THREE.Object3D} obj  object whose origin is the box centre (must be unscaled)
   * @param {number} hx,hy,hz     half extents
   */
  constructor(obj, hx, hy, hz, opts = {}) {
    this.obj = obj;
    this.he = new THREE.Vector3(hx, hy, hz);
    this.matrix = new THREE.Matrix4();
    this.prev = new THREE.Matrix4();
    this.inv = new THREE.Matrix4();
    this.center = new THREE.Vector3();
    this.radius = this.he.length();
    this.active = opts.active !== false;
    this.dynamic = !!opts.dynamic;
    this.conveyor = opts.conveyor || null; // local-space velocity applied to standing player
    this.walkable = opts.walkable !== false;
    this.tag = opts.tag || '';
    this.owner = opts.owner || null;
    this.blocksCamera = opts.blocksCamera !== false;
    this.surface = opts.surface || 'metal';
    this.room = -1;
    this.occupied = false; // set by player each step
    this._init = false;
  }

  sync() {
    if (!this._init) {
      this.obj.updateWorldMatrix(true, false);
      this.matrix.copy(this.obj.matrixWorld);
      this.prev.copy(this.matrix);
      this._init = true;
    } else {
      this.prev.copy(this.matrix);
      this.obj.updateWorldMatrix(true, false);
      this.matrix.copy(this.obj.matrixWorld);
    }
    this.inv.copy(this.matrix).invert();
    this.center.setFromMatrixPosition(this.matrix);
  }

  /** Ray (world) vs box. Returns {t, normal} or null. Origin inside -> null. */
  ray(o, d, maxT, out) {
    _lo.copy(o).applyMatrix4(this.inv);
    _ld.copy(d).transformDirection(this.inv);
    let tmin = -Infinity, tmax = Infinity, axis = -1, sgn = 1;
    const he = this.he;
    for (let a = 0; a < 3; a++) {
      const oa = _lo.getComponent(a), da = _ld.getComponent(a), h = he.getComponent(a);
      if (Math.abs(da) < 1e-9) {
        if (oa < -h || oa > h) return null;
      } else {
        let t1 = (-h - oa) / da, t2 = (h - oa) / da;
        let s = -1;
        if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
        if (t1 > tmin) { tmin = t1; axis = a; sgn = s; }
        if (t2 < tmax) tmax = t2;
        if (tmin > tmax) return null;
      }
    }
    if (tmin < 0 || tmin > maxT || axis < 0) return null;
    _n.set(0, 0, 0).setComponent(axis, sgn);
    _rot.setFromMatrix4(this.matrix);
    out.t = tmin;
    out.normal.copy(_n).applyMatrix3(_rot).normalize();
    return out;
  }

  /** Sphere vs box. Writes push normal (world) and depth to out. */
  sphere(c, r, out) {
    if (c.distanceToSquared(this.center) > (r + this.radius) * (r + this.radius)) return false;
    _p.copy(c).applyMatrix4(this.inv);
    const he = this.he;
    _q.set(
      Math.max(-he.x, Math.min(he.x, _p.x)),
      Math.max(-he.y, Math.min(he.y, _p.y)),
      Math.max(-he.z, Math.min(he.z, _p.z)),
    );
    _n.subVectors(_p, _q);
    const dist = _n.length();
    if (dist > r) return false;
    if (dist < 1e-6) {
      // centre inside: push out along least-penetration axis
      let best = Infinity, ax = 0;
      for (let a = 0; a < 3; a++) {
        const pen = he.getComponent(a) - Math.abs(_p.getComponent(a));
        if (pen < best) { best = pen; ax = a; }
      }
      _n.set(0, 0, 0).setComponent(ax, Math.sign(_p.getComponent(ax)) || 1);
      out.depth = best + r;
    } else {
      _n.multiplyScalar(1 / dist);
      out.depth = r - dist;
    }
    _rot.setFromMatrix4(this.matrix);
    out.normal.copy(_n).applyMatrix3(_rot).normalize();
    return true;
  }

  /** World velocity of a world point fixed to this collider (over dt). */
  pointVelocity(worldPoint, dt, out) {
    _p.copy(worldPoint).applyMatrix4(_tmpInvPrev.copy(this.prev).invert());
    _q.copy(_p).applyMatrix4(this.matrix);
    return out.subVectors(_q, worldPoint).multiplyScalar(1 / dt);
  }

  yawOf(m) {
    const e = m.elements;
    return Math.atan2(-e[2], e[0]);
  }
}
const _tmpInvPrev = new THREE.Matrix4();

export class PhysicsWorld {
  constructor() {
    this.all = [];
    this.active = [];
    this._hit = { t: 0, normal: new THREE.Vector3() };
    this._sp = { depth: 0, normal: new THREE.Vector3() };
  }

  add(c, room = -1) {
    c.room = room;
    this.all.push(c);
    c.sync();
    return c;
  }

  setActiveRooms(set) {
    this.active = this.all.filter((c) => c.room === -1 || set.has(c.room));
    for (const c of this.active) c.sync(), c.sync();
  }

  /** Sync dynamic colliders after obstacles move. */
  syncDynamic() {
    for (const c of this.active) if (c.dynamic) c.sync();
  }

  raycast(o, d, maxT, filter = null) {
    let best = null;
    let bestT = maxT;
    const hit = this._hit;
    for (const c of this.active) {
      if (!c.active) continue;
      if (filter && !filter(c)) continue;
      // cheap reject: box entirely out of reach of this ray
      const lim = bestT + c.radius;
      if (c.center.distanceToSquared(o) > lim * lim) continue;
      if (c.ray(o, d, bestT, hit)) {
        if (hit.t <= bestT) {
          bestT = hit.t;
          best = { t: hit.t, normal: hit.normal.clone(), collider: c };
        }
      }
    }
    return best;
  }

  /** Calls cb(collider, normal, depth) for each overlap. */
  sphereOverlaps(center, r, cb, filter = null) {
    const sp = this._sp;
    for (const c of this.active) {
      if (!c.active) continue;
      if (filter && !filter(c)) continue;
      if (c.sphere(center, r, sp)) cb(c, sp.normal, sp.depth);
    }
  }
}
