// Player controller (fixed-step), third-person character model and first-person viewmodel.
import * as THREE from 'three';
import { CONFIG } from './config.js';
import { clamp, damp, angleDiff, lerp, smooth } from './util.js';
import { getMaterials, boxGeo, cylGeo } from './assets.js';

const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _o = new THREE.Vector3();
const _rot = new THREE.Matrix3();
const _c = new THREE.Vector3();

export class Player {
  constructor(game) {
    this.game = game;
    this.cfg = CONFIG.player;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = 0;
    this.facing = 0;
    this.state = 'ground'; // ground | air | water | climb | captured | frozen
    this.grounded = false;
    this.ground = null;
    this.groundLocal = new THREE.Vector3();
    this.groundNormal = new THREE.Vector3(0, 1, 0);
    this.groundVel = new THREE.Vector3();
    this.coyote = 0;
    this.jumpBuf = 0;
    this.jumped = false;
    this.stamina = this.cfg.staminaMax;
    this.sprinting = false;
    this.stepDist = 0;
    this.swimTimer = 0;
    this.sliding = false;
    this.climb = { t: 0, from: new THREE.Vector3(), local: new THREE.Vector3(), col: null };
    this.intent = { x: 0, y: 0, sprint: false };
    this.airTime = 0;
    this.minAirY = 0;
    this.touchedWaterThisRoom = false;

    this.model = buildCharacter();
    game.scene.add(this.model.root);
    this.anim = { phase: 0, throwT: 1, landT: 1, swim: 0, air: 0 };
  }

  reset(pos, yaw) {
    this.pos.copy(pos);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
    this.facing = yaw;
    this.pitch = -0.05;
    this.state = 'ground';
    this.grounded = false;
    this.ground = null;
    this.groundVel.set(0, 0, 0);
    this.coyote = 0;
    this.jumpBuf = 0;
    this.stamina = this.cfg.staminaMax;
    this.sliding = false;
    this.airTime = 0;
    this.model.root.visible = true;
    this.model.root.rotation.set(0, yaw, 0);
    this.model.body.rotation.set(0, 0, 0);
    this.model.body.position.set(0, 0, 0);
  }

  get inWater() { return this.state === 'water'; }
  get controllable() { return this.state !== 'captured' && this.state !== 'frozen'; }

  requestJump() { this.jumpBuf = this.cfg.jumpBuffer; }

  forward(out) { return out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
  right(out) { return out.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)); }

  fixedUpdate(dt) {
    const c = this.cfg;
    const game = this.game;
    const world = game.physics;
    const wl = game.water.level;
    if (!this.controllable) return;
    this.jumpBuf = Math.max(0, this.jumpBuf - dt);
    this.coyote = Math.max(0, this.coyote - dt);

    if (this.state === 'climb') return this._climbStep(dt);

    // ---- 1. ride the platform we stand on (position, yaw, conveyor)
    if (this.grounded && this.ground && this.ground.active) {
      const g = this.ground;
      _v.copy(this.groundLocal).applyMatrix4(g.matrix);
      this.groundVel.subVectors(_v, this.pos).divideScalar(dt);
      this.pos.copy(_v);
      if (g.matrix.elements[5] > 0.95) {
        const dy = angleDiff(g.yawOf(g.prev), g.yawOf(g.matrix));
        this.yaw += dy;
        this.facing += dy;
      }
      if (g.conveyor) {
        _rot.setFromMatrix4(g.matrix);
        _v2.copy(g.conveyor).applyMatrix3(_rot).multiplyScalar(game.diff.obstacleSpeed);
        this.pos.addScaledVector(_v2, dt);
        this.groundVel.add(_v2);
      }
    }

    // ---- 2. desired horizontal velocity
    const inWater = this.state === 'water';
    const mv = this.intent;
    const moving = Math.abs(mv.x) + Math.abs(mv.y) > 0.05;
    this.sprinting = !inWater && mv.sprint && moving && this.stamina > (this.sprinting ? 0 : c.staminaMinToSprint);
    const speed = inWater ? c.swimSpeed : this.sprinting ? c.sprintSpeed : c.walkSpeed;
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    const wx = (fx * mv.y + rx * mv.x) * speed;
    const wz = (fz * mv.y + rz * mv.x) * speed;
    const accel = inWater ? 9 : this.grounded ? c.accel : c.airAccel;
    let dx = wx - this.vel.x, dz = wz - this.vel.z;
    const dl = Math.hypot(dx, dz);
    const maxStep = accel * dt;
    if (dl > maxStep) { dx *= maxStep / dl; dz *= maxStep / dl; }
    if (!this.grounded && !inWater && !moving) { dx *= 0.5; dz *= 0.5; } // releasing input in the air brakes, but keeps some momentum
    this.vel.x += dx;
    this.vel.z += dz;
    if (moving && !inWater) this.facing = Math.atan2(-wx, -wz);
    else if (moving && inWater) this.facing = Math.atan2(-wx, -wz);

    // stamina
    if (this.sprinting) this.stamina = Math.max(0, this.stamina - dt);
    else this.stamina = Math.min(c.staminaMax, this.stamina + c.staminaRegen * dt);

    // ---- 3. jump
    this.jumped = false;
    if (this.jumpBuf > 0) {
      if (inWater) {
        if (this._tryClimb()) return;
      } else if (this.grounded || this.coyote > 0) {
        this.vel.y = Math.sqrt(2 * c.gravity * c.jumpHeight);
        this._inherit(this.groundVel);
        this.grounded = false;
        this.ground = null;
        this.coyote = 0;
        this.jumpBuf = 0;
        this.jumped = true;
        this.airTime = 0;
        this.minAirY = this.pos.y;
        game.audio.jump(this.pos);
        this.anim.air = 1;
      }
    }

    // ---- 4. gravity / buoyancy
    if (inWater) {
      const target = wl - c.swimDepth;
      this.vel.y = damp(this.vel.y, (target - this.pos.y) * 3.5, 6, dt);
    } else if (!this.grounded) {
      this.vel.y -= c.gravity * dt;
      if (this.vel.y < -30) this.vel.y = -30;
    }

    // ---- 5. integrate
    this.pos.addScaledVector(this.vel, dt);

    // ---- 6. collision push-out (walls, moving gates, ceilings)
    this._pushOut(2);

    // ---- 7. ground detection
    const wasGrounded = this.grounded;
    const prevGround = this.ground;
    this._groundCheck(dt, wasGrounded);
    if (wasGrounded && !this.grounded && !this.jumped && !inWater) {
      this._inherit(this.groundVel);
      this.coyote = c.coyoteTime;
      this.airTime = 0;
      this.minAirY = this.pos.y;
    }
    if (this.grounded && this.ground) {
      this.groundLocal.copy(this.pos).applyMatrix4(this.ground.inv);
      this.ground.occupiedAt = game.simTime;
      if (this.ground !== prevGround) this.ground.landedAt = game.simTime;
    }
    if (!this.grounded && !inWater) {
      this.airTime += dt;
      this.minAirY = Math.min(this.minAirY, this.pos.y);
    }

    // ---- 8. water
    if (!inWater && this.pos.y < wl - CONFIG.water.entryDepth) this._enterWater();
    if (this.state === 'water') this._waterStep(dt, moving);
    else this.state = this.grounded ? 'ground' : 'air';

    // ---- 9. footsteps
    if (this.grounded && moving) {
      const hs = Math.hypot(this.vel.x - this.groundVel.x, this.vel.z - this.groundVel.z);
      this.stepDist += hs * dt;
      const stride = this.sprinting ? 2.1 : 1.6;
      if (this.stepDist > stride) {
        this.stepDist = 0;
        const wet = this.pos.y < wl + 0.06;
        const surf = (this.ground && this.ground.surface) || 'metal';
        // sounds that the creature can hear go through the shared noise event
        if (wet) game.noise({ category: 'wetStep', position: this.pos, inWater: true, source: 'player' });
        else if (this.sprinting) game.noise({ category: 'sprintStep', position: this.pos, inWater: false, source: 'player', surface: surf });
        else game.audio.footstep(this.pos, surf, 0.7);
      }
    }

    if (this.pos.y < c.fallKillY) game.onPlayerLost('fell');
  }

  _inherit(gv) {
    const max = this.cfg.maxInheritSpeed;
    _v2.copy(gv);
    if (_v2.y < 0) _v2.y = 0;
    const l = _v2.length();
    if (l > max) _v2.multiplyScalar(max / l);
    this.vel.x += _v2.x;
    this.vel.z += _v2.z;
    this.vel.y += _v2.y;
    this.groundVel.set(0, 0, 0);
  }

  _pushOut(iters) {
    const r = this.cfg.radius;
    const world = this.game.physics;
    const heights = [0.52, 1.0, this.cfg.height - r];
    for (let it = 0; it < iters; it++) {
      for (let k = 0; k < heights.length; k++) {
        const top = k === heights.length - 1;
        _c.set(this.pos.x, this.pos.y + heights[k], this.pos.z);
        world.sphereOverlaps(_c, r, (col, n, depth) => {
          if (n.y > 0.7) return;
          if (n.y < -0.7) {
            if (!top) return;
            this.pos.y -= depth;
            _c.y -= depth;
            if (this.vel.y > 0) this.vel.y = 0;
            return;
          }
          let hx = n.x, hz = n.z;
          const hl = Math.hypot(hx, hz);
          if (hl < 1e-4) return;
          hx /= hl;
          hz /= hl;
          const push = Math.min(depth / Math.max(hl, 0.5), 0.6);
          this.pos.x += hx * push;
          this.pos.z += hz * push;
          _c.x += hx * push;
          _c.z += hz * push;
          const vn = this.vel.x * hx + this.vel.z * hz;
          if (vn < 0) {
            this.vel.x -= hx * vn;
            this.vel.z -= hz * vn;
          }
        });
      }
    }
  }

  _groundCheck(dt, wasGrounded) {
    const c = this.cfg;
    const world = this.game.physics;
    if (this.vel.y > 0.5 && !wasGrounded) {
      this.grounded = false;
      this.ground = null;
      this.sliding = false;
      return;
    }
    const start = 0.55;
    const extra = wasGrounded ? 0.3 : Math.max(0, -this.vel.y * dt) + 0.03;
    const off = c.radius * 0.72;
    const offsets = [[0, 0], [off, 0], [-off, 0], [0, off], [0, -off]];
    let best = null, bestY = -Infinity, bestNormal = null;
    for (const [ox, oz] of offsets) {
      _o.set(this.pos.x + ox, this.pos.y + start, this.pos.z + oz);
      const hit = world.raycast(_o, DOWN, start + extra, (col) => col.walkable);
      if (hit) {
        const y = _o.y - hit.t;
        if (y > bestY + 0.001) {
          bestY = y;
          best = hit;
        }
      }
    }
    if (!best) {
      this.grounded = false;
      this.ground = null;
      this.sliding = false;
      return;
    }
    const n = best.normal;
    const slopeOk = n.y >= Math.cos(c.maxSlopeDeg * Math.PI / 180);
    if (slopeOk) {
      if (!wasGrounded) this._onLand();
      this.pos.y = bestY;
      if (this.vel.y < 0) this.vel.y = 0;
      this.grounded = true;
      this.ground = best.collider;
      this.groundNormal.copy(n);
      this.sliding = false;
    } else {
      // too steep: slide off
      if (this.pos.y < bestY) this.pos.y = bestY;
      const vn = this.vel.dot(n);
      if (vn < 0) this.vel.addScaledVector(n, -vn);
      _v2.copy(DOWN).addScaledVector(n, -DOWN.dot(n)).multiplyScalar(c.gravity * dt * 1.4);
      this.vel.add(_v2);
      this.grounded = false;
      this.ground = null;
      this.sliding = true;
    }
  }

  _onLand() {
    const impact = Math.max(0, -this.vel.y);
    const game = this.game;
    this.anim.landT = 0;
    this.anim.air = 0;
    if (impact > 3) {
      const surf = this.pos.y < game.water.level + 0.06 ? 'wet' : 'metal';
      if (impact > 11) game.noise({ category: 'hardLanding', position: this.pos, inWater: false, source: 'player', scale: clamp(impact / 14, 0.6, 1.4) });
      else game.audio.land(this.pos, clamp(impact / 14, 0.2, 1), surf);
    }
  }

  _enterWater() {
    const game = this.game;
    const impact = Math.abs(this.vel.y);
    this.state = 'water';
    this.grounded = false;
    this.ground = null;
    this.sliding = false;
    this.vel.y *= 0.25;
    this.vel.x *= 0.4;
    this.vel.z *= 0.4;
    this.swimTimer = 0.9;
    this.touchedWaterThisRoom = true;
    const size = clamp(0.9 + impact * 0.04, 0.9, 1.6);
    _v.set(this.pos.x, game.water.level, this.pos.z);
    game.water.splash(_v, size);
    game.noise({ category: 'playerSplash', position: _v, inWater: true, source: 'player', scale: size });
    game.onPlayerSplash();
  }

  _waterStep(dt, moving) {
    const game = this.game;
    this.swimTimer -= dt;
    if (this.swimTimer <= 0) {
      _v.set(this.pos.x, game.water.level, this.pos.z);
      if (moving) {
        this.swimTimer = 0.8;
        game.water.splash(_v, 0.25);
        game.noise({ category: 'swim', position: _v, inWater: true, source: 'player' });
      } else {
        this.swimTimer = 1.8;
        game.water.addRipple(_v.x, _v.z, 0.25);
        game.noise({ category: 'tread', position: _v, inWater: true, source: 'player' });
      }
    }
    // A platform rising under the player (lift / resurfacing tray) lifts them out.
    _o.set(this.pos.x, this.pos.y + 1.6, this.pos.z);
    const hit = game.physics.raycast(_o, DOWN, 1.6, (col) => col.walkable);
    if (hit) {
      const y = _o.y - hit.t;
      if (y > game.water.level - 0.25 && hit.normal.y > 0.8) {
        this.pos.y = y;
        this.vel.y = 0;
        this.state = 'ground';
        this.grounded = true;
        this.ground = hit.collider;
        this.groundLocal.copy(this.pos).applyMatrix4(this.ground.inv);
      }
    }
  }

  _tryClimb() {
    const game = this.game;
    const c = this.cfg;
    const wl = game.water.level;
    const mv = this.intent;
    let dx, dz;
    if (Math.abs(mv.x) + Math.abs(mv.y) > 0.1) {
      dx = -Math.sin(this.yaw) * mv.y + Math.cos(this.yaw) * mv.x;
      dz = -Math.cos(this.yaw) * mv.y - Math.sin(this.yaw) * mv.x;
      const l = Math.hypot(dx, dz);
      dx /= l;
      dz /= l;
    } else {
      dx = -Math.sin(this.yaw);
      dz = -Math.cos(this.yaw);
    }
    // try the intended direction first, then fan out
    const tries = [0, 0.5, -0.5, 1.0, -1.0];
    for (const a of tries) {
      const ca = Math.cos(a), sa = Math.sin(a);
      const ddx = dx * ca - dz * sa, ddz = dx * sa + dz * ca;
      for (const dist of [0.45, 0.75, 1.05]) {
        _o.set(this.pos.x + ddx * dist, wl + 3.4, this.pos.z + ddz * dist);
        const hit = game.physics.raycast(_o, DOWN, 3.9, (col) => col.walkable);
        if (!hit) continue;
        const y = _o.y - hit.t;
        if (y < wl - 0.3 || y - this.pos.y > c.climbMaxRise) continue;
        if (hit.normal.y < 0.85) continue;
        // head clearance
        let blocked = false;
        _c.set(_o.x + ddx * 0.15, y + 1.0, _o.z + ddz * 0.15);
        game.physics.sphereOverlaps(_c, 0.28, () => { blocked = true; });
        if (blocked) continue;
        this.state = 'climb';
        this.climb.t = 0;
        this.climb.from.copy(this.pos);
        this.climb.col = hit.collider;
        this.climb.local.set(_o.x + ddx * 0.15, y, _o.z + ddz * 0.15).applyMatrix4(hit.collider.inv);
        this.vel.set(0, 0, 0);
        this.jumpBuf = 0;
        this.facing = Math.atan2(-ddx, -ddz);
        _v.set(this.pos.x, wl, this.pos.z);
        game.water.splash(_v, 0.45);
        game.noise({ category: 'swim', position: _v, inWater: true, source: 'player' });
        return true;
      }
    }
    // nothing to grab: a loud kick
    this.jumpBuf = 0;
    _v.set(this.pos.x, wl, this.pos.z);
    game.water.splash(_v, 0.35);
    game.noise({ category: 'swim', position: _v, inWater: true, source: 'player' });
    return false;
  }

  _climbStep(dt) {
    const cl = this.climb;
    cl.t += dt / this.cfg.climbDuration;
    const target = _v.copy(cl.local).applyMatrix4(cl.col.matrix);
    const t = clamp(cl.t, 0, 1);
    const up = smooth(clamp(t / 0.65, 0, 1));
    const fw = smooth(clamp((t - 0.45) / 0.55, 0, 1));
    this.pos.set(
      lerp(cl.from.x, target.x, fw),
      lerp(cl.from.y, target.y + 0.02, up),
      lerp(cl.from.z, target.z, fw),
    );
    if (cl.t >= 1) {
      this.pos.copy(target);
      this.state = 'ground';
      this.grounded = true;
      this.ground = cl.col;
      this.groundLocal.copy(this.pos).applyMatrix4(cl.col.inv);
      this.groundVel.set(0, 0, 0);
      this.vel.set(0, 0, 0);
    }
  }

  // ------------------------------------------------------------ animation (render rate)
  animate(dt, firstPerson) {
    const m = this.model;
    const a = this.anim;
    m.root.position.copy(this.pos);
    m.root.rotation.y = this.state === 'captured' ? m.root.rotation.y : this.facing;
    m.root.visible = !firstPerson;
    const hs = Math.hypot(this.vel.x - this.groundVel.x, this.vel.z - this.groundVel.z);
    a.throwT = Math.min(1, a.throwT + dt / 0.35);
    a.landT = Math.min(1, a.landT + dt / 0.2);
    const st = this.state;
    let legL = 0, legR = 0, armL = 0, armR = 0, armSpread = 0.08, bodyTilt = 0, bodyY = 0;
    if (st === 'ground') {
      a.phase += hs * dt * 2.3;
      const amp = clamp(hs / 5, 0, 1) * 0.75;
      legL = Math.sin(a.phase) * amp;
      legR = -legL;
      armL = -legL * 0.9;
      armR = legL * 0.9;
      bodyTilt = this.sprinting ? 0.15 : 0.03 * amp;
      bodyY = -Math.abs(Math.sin(a.phase)) * 0.04 * amp;
      if (hs < 0.2) {
        const br = Math.sin(performance.now() * 0.002) * 0.02;
        armL = br;
        armR = -br;
      }
    } else if (st === 'air') {
      const up = clamp(this.vel.y / 8, -1, 1);
      legL = 0.5;
      legR = -0.25;
      armL = -1.2 - up * 0.4;
      armR = -1.0 - up * 0.4;
      armSpread = 0.45;
    } else if (st === 'water' || st === 'climb') {
      a.swim += dt * (hs > 0.3 ? 5 : 2.2);
      bodyTilt = st === 'climb' ? 0.2 : 0.55;
      armL = -2.2 + Math.sin(a.swim) * 0.9;
      armR = -2.2 - Math.sin(a.swim) * 0.9;
      armSpread = 0.35;
      legL = Math.sin(a.swim * 1.6) * 0.4;
      legR = -legL;
    } else if (st === 'captured') {
      a.swim += dt * 12;
      armL = -2.6 + Math.sin(a.swim) * 0.5;
      armR = -2.6 - Math.sin(a.swim) * 0.5;
      armSpread = 0.6;
      legL = Math.sin(a.swim * 1.3) * 0.6;
      legR = -legL;
      bodyTilt = -0.4;
    }
    if (a.throwT < 1) {
      const t = a.throwT;
      armR = t < 0.4 ? lerp(armR, -2.8, t / 0.4) : lerp(-2.8, 0.6, (t - 0.4) / 0.6);
    }
    if (a.landT < 1) bodyY -= Math.sin(a.landT * Math.PI) * 0.08;
    const k = 1 - Math.exp(-18 * dt);
    m.legL.rotation.x += (legL - m.legL.rotation.x) * k;
    m.legR.rotation.x += (legR - m.legR.rotation.x) * k;
    m.armL.rotation.x += (armL - m.armL.rotation.x) * k;
    m.armR.rotation.x += (armR - m.armR.rotation.x) * k;
    m.armL.rotation.z += (armSpread - m.armL.rotation.z) * k;
    m.armR.rotation.z += (-armSpread - m.armR.rotation.z) * k;
    m.body.rotation.x += (-bodyTilt - m.body.rotation.x) * k;
    m.body.position.y += (bodyY - m.body.position.y) * k;
  }

  playThrow() { this.anim.throwT = 0; }
}

function buildCharacter() {
  const mt = getMaterials();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const mk = (w, h, d, mat, x, y, z, parent) => {
    const m = new THREE.Mesh(boxGeo(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  // legs (pivot at hip)
  const legL = new THREE.Group();
  legL.position.set(-0.13, 0.9, 0);
  const legR = new THREE.Group();
  legR.position.set(0.13, 0.9, 0);
  body.add(legL, legR);
  for (const leg of [legL, legR]) {
    mk(0.22, 0.78, 0.24, mt.playerJeans, 0, -0.4, 0, leg);
    mk(0.24, 0.14, 0.32, mt.playerBoot, 0, -0.84, -0.04, leg);
  }
  mk(0.5, 0.52, 0.28, mt.playerJacket, 0, 1.16, 0, body);
  mk(0.52, 0.12, 0.3, mt.playerJeans, 0, 0.92, 0, body);
  mk(0.14, 0.06, 0.14, mt.playerSkin, 0, 1.44, 0, body);
  const head = mk(0.32, 0.32, 0.32, mt.playerSkin, 0, 1.6, 0, body);
  mk(0.34, 0.12, 0.34, mt.playerJacket, 0, 1.73, 0.02, body); // knit cap
  const armL = new THREE.Group();
  armL.position.set(-0.33, 1.36, 0);
  const armR = new THREE.Group();
  armR.position.set(0.33, 1.36, 0);
  body.add(armL, armR);
  for (const arm of [armL, armR]) {
    mk(0.17, 0.5, 0.19, mt.playerJacket, 0, -0.24, 0, arm);
    mk(0.15, 0.15, 0.17, mt.playerGlove, 0, -0.56, 0, arm);
  }
  root.traverse((o) => { o.castShadow = true; });
  return { root, body, legL, legR, armL, armR, head };
}

/** First-person hands + held item, parented to the camera. */
export class ViewModel {
  constructor(camera) {
    const mt = getMaterials();
    this.root = new THREE.Group();
    camera.add(this.root);
    this.hand = new THREE.Group();
    this.hand.scale.setScalar(0.62);
    this.root.add(this.hand);
    this.hand.position.set(0.3, -0.3, -0.5);
    const sleeve = new THREE.Mesh(boxGeo(0.12, 0.12, 0.42), mt.playerJacket);
    sleeve.position.set(0.04, -0.06, 0.24);
    sleeve.rotation.x = 0.15;
    this.hand.add(sleeve);
    const glove = new THREE.Mesh(boxGeo(0.11, 0.08, 0.13), mt.playerGlove);
    this.hand.add(glove);
    const thumb = new THREE.Mesh(boxGeo(0.035, 0.035, 0.08), mt.playerGlove);
    thumb.position.set(-0.06, 0.02, -0.03);
    thumb.rotation.y = 0.5;
    this.hand.add(thumb);
    this.items = {
      pebble: this._pebbles(mt),
      flashlight: this._flashlight(mt),
      flare: this._flare(mt),
      can: this._can(mt),
    };
    for (const k in this.items) {
      this.items[k].visible = false;
      this.hand.add(this.items[k]);
    }
    this.current = null;
    this.switchT = 1;
    this.throwT = 1;
    this.bob = 0;
    this.root.traverse((o) => {
      if (o.material) o.renderOrder = 10;
    });
  }

  _pebbles(mt) {
    const g = new THREE.Group();
    const geo = new THREE.DodecahedronGeometry(0.03, 0);
    for (let i = 0; i < 3; i++) {
      const p = new THREE.Mesh(geo, mt.pebble);
      p.position.set((i - 1) * 0.035, 0.05, -0.04 + (i % 2) * 0.02);
      p.rotation.set(i, i * 2, i * 3);
      g.add(p);
    }
    return g;
  }
  _flashlight(mt) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(cylGeo(0.025, 0.025, 0.2, 12), mt.flashlight);
    body.rotation.x = Math.PI / 2;
    body.position.set(0, 0.03, -0.08);
    const head = new THREE.Mesh(cylGeo(0.04, 0.03, 0.06, 12), mt.flashlight);
    head.rotation.x = Math.PI / 2;
    head.position.set(0, 0.03, -0.2);
    const lens = new THREE.Mesh(cylGeo(0.035, 0.035, 0.005, 12), mt.lens);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.03, -0.233);
    g.add(body, head, lens);
    g.userData.lens = lens;
    return g;
  }
  _flare(mt) {
    const g = new THREE.Group();
    const s = new THREE.Mesh(cylGeo(0.02, 0.02, 0.24, 10), mt.flare);
    s.rotation.x = Math.PI / 2 - 0.4;
    s.position.set(0, 0.05, -0.08);
    const cap = new THREE.Mesh(cylGeo(0.022, 0.022, 0.03, 10), mt.darkSteel);
    cap.rotation.x = Math.PI / 2 - 0.4;
    cap.position.set(0, 0.095, -0.19);
    g.add(s, cap);
    return g;
  }
  _can(mt) {
    const g = new THREE.Group();
    const c = new THREE.Mesh(cylGeo(0.045, 0.045, 0.12, 14), mt.can);
    c.position.set(0, 0.06, -0.03);
    g.add(c);
    return g;
  }

  show(id) {
    if (this.current === id) return;
    this.current = id;
    this.switchT = 0;
  }

  playThrow() { this.throwT = 0; }

  update(dt, player, visible) {
    this.root.visible = visible;
    if (!visible) return;
    this.switchT = Math.min(1, this.switchT + dt / 0.25);
    this.throwT = Math.min(1, this.throwT + dt / 0.35);
    for (const k in this.items) this.items[k].visible = k === this.current && this.switchT > 0.5;
    const hs = Math.hypot(player.vel.x - player.groundVel.x, player.vel.z - player.groundVel.z);
    if (player.grounded) this.bob += hs * dt * 2.2;
    const amp = player.grounded ? clamp(hs / 6, 0, 1) * 0.012 : 0;
    let y = -0.24 + Math.abs(Math.sin(this.bob)) * amp;
    let x = 0.24 + Math.sin(this.bob) * amp * 0.7;
    let z = -0.42;
    let rx = 0;
    const sw = this.switchT < 0.5 ? this.switchT * 2 : 2 - this.switchT * 2;
    y -= (1 - sw) * 0 + (this.switchT < 1 ? Math.sin(this.switchT * Math.PI) * 0.25 : 0);
    if (this.throwT < 1) {
      const t = this.throwT;
      const k = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
      y += k * 0.12;
      z -= k * 0.18;
      rx = -k * 0.9;
    }
    if (player.state === 'water') {
      y -= 0.06;
      rx += Math.sin(performance.now() * 0.004) * 0.1;
    }
    this.hand.position.set(x, y, z);
    this.hand.rotation.set(rx, 0.12, 0);
  }
}
