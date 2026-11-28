// "The Hull" - an original aquatic predator: a corroded diving-bell body with
// a lamprey-like split maw, a cluster of lamp eyes and long jointed legs.
// It locates prey only through noise events (see Game.noise) plus a very
// short-range vibration sense - it never reads the player's position directly.
import * as THREE from 'three';
import { CONFIG } from './config.js';
import { clamp, damp, angleDiff, lerp } from './util.js';
import { getMaterials, cylGeo, boxGeo } from './assets.js';

const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _q = new THREE.Quaternion();

const STATE_ALERT = {
  idle: 0, patrol: 0, return: 0.1, listen: 0.45, investigate: 0.6, search: 0.6,
  approach: 1, attackPrep: 1, grab: 1, stunned: 0.2, recovery: 0.3, transit: 0,
};

export class Monster {
  constructor(game) {
    this.game = game;
    this.cfg = CONFIG.monster;
    this.pos = new THREE.Vector3(0, -1, -20);
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.bodyY = -1;
    this.state = 'idle';
    this.timer = 0;
    this.target = null; // noise event being investigated
    this.waypoint = new THREE.Vector3();
    this.searchAngle = 0;
    this.searchCenter = new THREE.Vector3();
    this.stunImmuneUntil = -1;
    this.jaw = 0;
    this.room = null;
    this.wakeTimer = 0;
    this.time = 0;
    this.lastHeard = null;
    this.build();
    this.legs = this._buildLegs();
    this.rumble = null;
  }

  get alert() { return STATE_ALERT[this.state] ?? 0; }

  // ------------------------------------------------------------ model
  build() {
    const m = getMaterials();
    const root = (this.root = new THREE.Group());
    const body = (this.body = new THREE.Group());
    root.add(body);
    // Bell-shaped corroded hull
    const prof = [
      [0.0, -1.25], [0.7, -1.18], [1.15, -0.85], [1.38, -0.3], [1.4, 0.15], [1.28, 0.62],
      [1.0, 1.0], [0.6, 1.24], [0.0, 1.32],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const hull = new THREE.Mesh(new THREE.LatheGeometry(prof, 22), m.hullRust);
    body.add(hull);
    // riveted bands
    for (const [y, r] of [[-0.62, 1.29], [0.15, 1.42], [0.82, 1.15]]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.06, 6, 28), m.hullDark);
      band.rotation.x = Math.PI / 2;
      band.position.y = y;
      body.add(band);
    }
    // patch plates
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * 0.6 + i * 0.45;
      const p = new THREE.Mesh(boxGeo(0.5, 0.42, 0.06), m.hullDark);
      p.position.set(Math.sin(a) * 1.36, -0.25 + (i % 2) * 0.5, Math.cos(a) * 1.36);
      p.rotation.y = a;
      body.add(p);
    }
    // front hatch ring
    const front = (this.front = new THREE.Group());
    front.position.set(0, -0.05, 1.18);
    body.add(front);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.13, 10, 28), m.hullDark);
    front.add(ring);
    // inner maw: flesh disc with concentric inward teeth
    const maw = new THREE.Mesh(new THREE.CircleGeometry(0.82, 24), m.flesh);
    maw.position.z = -0.12;
    front.add(maw);
    const throat = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), new THREE.MeshBasicMaterial({ color: 0x050000 }));
    throat.position.z = -0.1;
    front.add(throat);
    const toothGeo = new THREE.ConeGeometry(0.05, 0.22, 6);
    for (const [rad, n, len] of [[0.72, 18, 1], [0.5, 12, 0.8]]) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rad;
        const t = new THREE.Mesh(toothGeo, m.tooth);
        t.position.set(Math.cos(a) * rad, Math.sin(a) * rad, -0.06);
        t.rotation.z = a + Math.PI / 2; // cone points toward the centre
        t.scale.setScalar(len * (0.8 + ((i * 7) % 5) * 0.08));
        front.add(t);
      }
    }
    // split jaw plates (open sideways)
    this.jawL = this._jawHalf(m, -1);
    this.jawR = this._jawHalf(m, 1);
    front.add(this.jawL, this.jawR);
    // lamp eyes cluster
    this.eyes = [];
    for (const [x, y, s] of [[-0.32, 0.95, 0.09], [0.32, 0.95, 0.09], [-0.15, 1.08, 0.06], [0.15, 1.08, 0.06], [-0.55, 0.78, 0.05], [0.55, 0.78, 0.05]]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(s, 10, 8), m.eyeRed);
      const z = Math.sqrt(Math.max(0, 1.2 * 1.2 - x * x)) * 0.9;
      e.position.set(x, y, z);
      body.add(e);
      this.eyes.push(e);
    }
    // headlamp
    const lamp = (this.lamp = new THREE.Group());
    lamp.position.set(0, 1.28, 0.55);
    lamp.rotation.x = 0.25;
    body.add(lamp);
    const housing = new THREE.Mesh(cylGeo(0.26, 0.3, 0.32, 14), m.hullDark);
    housing.rotation.x = Math.PI / 2;
    lamp.add(housing);
    this.lens = new THREE.Mesh(new THREE.CircleGeometry(0.22, 16), m.headlamp.clone());
    this.lens.position.z = 0.17;
    lamp.add(this.lens);
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: m.tex.glow, color: 0xffc070, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.glow.scale.set(3.2, 3.2, 1);
    this.glow.position.z = 0.3;
    lamp.add(this.glow);
    // trailing hoses
    for (const s of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.5, 1.05, -0.7),
        new THREE.Vector3(s * 0.9, 1.3, -1.4),
        new THREE.Vector3(s * 1.1, 0.4, -2.1),
        new THREE.Vector3(s * 1.0, -0.9, -2.4),
      ]);
      const hose = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.08, 6), m.legSkin);
      body.add(hose);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
    this.game.scene.add(root);
  }

  _jawHalf(m, side) {
    // side -1 = left half (hinged at x = -0.84), +1 = right half
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.84, 0, 0.04);
    const holder = new THREE.Group();
    holder.position.x = -side * 0.84;
    pivot.add(holder);
    const geo = new THREE.CircleGeometry(0.84, 20, side < 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI);
    const mat = m.hullRust.clone();
    mat.side = THREE.DoubleSide;
    const plate = new THREE.Mesh(geo, mat);
    holder.add(plate);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.05, 6, 16, Math.PI), m.hullDark);
    rim.rotation.z = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    holder.add(rim);
    // jagged teeth along the inner (straight) edge, pointing at the other half
    const tg = new THREE.ConeGeometry(0.06, 0.26, 6);
    for (let i = 0; i < 7; i++) {
      const t = new THREE.Mesh(tg, m.tooth);
      t.position.set(side * 0.06, -0.66 + i * 0.22, 0.03);
      t.rotation.z = side < 0 ? -Math.PI / 2 : Math.PI / 2;
      t.scale.setScalar(0.8 + (i % 3) * 0.2);
      holder.add(t);
    }
    return pivot;
  }

  _buildLegs() {
    const m = getMaterials();
    const legs = [];
    const angles = [0.75, 1.55, 2.4, -0.75, -1.55, -2.4];
    const segGeo = new THREE.CylinderGeometry(0.11, 0.16, 1, 8, 1);
    segGeo.translate(0, 0.5, 0);
    const tibGeo = new THREE.CylinderGeometry(0.05, 0.12, 1, 8, 1);
    tibGeo.translate(0, 0.5, 0);
    const jointGeo = new THREE.SphereGeometry(0.17, 10, 8);
    const clawGeo = new THREE.ConeGeometry(0.07, 0.5, 6);
    angles.forEach((a, i) => {
      const femur = new THREE.Mesh(segGeo, m.legSkin);
      const tibia = new THREE.Mesh(tibGeo, m.legSkin);
      const knee = new THREE.Mesh(jointGeo, m.hullDark);
      const spike = new THREE.Mesh(clawGeo, m.hullDark);
      for (const o of [femur, tibia, knee, spike]) {
        o.frustumCulled = false;
        this.game.scene.add(o);
      }
      legs.push({
        angle: a, femur, tibia, knee, spike,
        foot: new THREE.Vector3(), from: new THREE.Vector3(), to: new THREE.Vector3(),
        stepT: 1, group: i % 2 === 0 ? (i < 3 ? 0 : 1) : (i < 3 ? 1 : 0),
        hip: new THREE.Vector3(),
      });
    });
    return legs;
  }

  // ------------------------------------------------------------ room / reset
  setRoom(room, instant = false) {
    this.room = room;
    this.target = null;
    const spawn = this._spawnPoint(room);
    if (instant) {
      this.pos.copy(spawn);
      this.bodyY = -1.2;
      this.state = 'idle';
      this.timer = this.cfg.idleTime;
      this._plantFeet();
    } else {
      this.state = 'transit';
      this.timer = 1.6;
      this.transitTo = spawn;
    }
  }

  _spawnPoint(room) {
    const b = room.bounds;
    const side = Math.random() < 0.5 ? -1 : 1;
    return new THREE.Vector3(side * (b.maxX - 3.5), -1.2, b.maxZ - Math.min((b.maxZ - b.minZ) * 0.72, 24));
  }

  reset(room) {
    this.stunImmuneUntil = -1;
    this.jaw = 0;
    this.setRoom(room, true);
  }

  _plantFeet() {
    for (const l of this.legs) {
      this._restFoot(l, l.foot);
      l.from.copy(l.foot);
      l.to.copy(l.foot);
      l.stepT = 1;
    }
  }

  _restFoot(l, out, lead = 0) {
    const a = this.yaw + l.angle;
    const r = 3.3;
    out.set(this.pos.x + Math.sin(a) * r + this.vel.x * lead, -2.7, this.pos.z + Math.cos(a) * r + this.vel.z * lead);
    return out;
  }

  // ------------------------------------------------------------ perception
  hear(e) {
    const s = this.state;
    if (s === 'grab' || s === 'stunned' || s === 'transit' || s === 'recovery' || s === 'attackPrep') return false;
    if (!this.room || !this.room.containsXZ(e.position, 1.5)) return false;
    const diff = this.game.diff;
    const range = this.cfg.hearingRadius * diff.hearingMult * e.intensity * (e.inWater ? 1 : CONFIG.noise.dryFactor);
    const d = Math.hypot(e.position.x - this.pos.x, e.position.z - this.pos.z);
    if (d > range) return false;
    const now = this.game.simTime;
    const decay = CONFIG.noise.priorityDecayPerSec;
    const curEff = this.target ? this.target.priority - (now - this.target.time) * decay : -Infinity;
    const calm = s === 'idle' || s === 'patrol' || s === 'return';
    if (!calm && e.priority < curEff) return false;
    this.target = { ...e, position: e.position.clone() };
    this.lastHeard = this.target;
    if (calm) {
      this.state = 'listen';
      this.timer = this.cfg.reactionDelay;
      this.game.audio.growl(this._headPos(_a), 0.25, 0.8);
    } else if (s === 'search' || s === 'listen') {
      this.state = 'listen';
      this.timer = this.cfg.reactionDelay * 0.5;
    }
    return true;
  }

  stun() {
    const now = this.game.simTime;
    if (now < this.stunImmuneUntil) return false;
    if (this.state === 'transit' || this.state === 'grab' || this.state === 'stunned') return false;
    this.state = 'stunned';
    this.timer = this.cfg.stunDuration;
    this.stunImmuneUntil = now + this.cfg.stunDuration + this.cfg.stunImmunity;
    this.target = null;
    this.game.audio.shriek(this._headPos(_a));
    this.game.water.splash(_a.set(this.pos.x, 0, this.pos.z), 1.2);
    return true;
  }

  _headPos(out) {
    return out.set(this.pos.x + Math.sin(this.yaw) * 1.2, this.bodyY + 0.6, this.pos.z + Math.cos(this.yaw) * 1.2);
  }

  // ------------------------------------------------------------ AI (fixed step)
  fixedUpdate(dt) {
    const c = this.cfg;
    const game = this.game;
    const diff = game.diff;
    const player = game.player;
    this.time += dt;
    this.timer -= dt;
    const spdMul = diff.monsterSpeedMult;
    let moveTo = null;
    let speed = 0;
    let targetY = -0.35;
    const pdx = player.pos.x - this.pos.x, pdz = player.pos.z - this.pos.z;
    const pDist = Math.hypot(pdx, pdz);
    const playerLow = player.pos.y < game.water.level + c.grabMaxHeightAboveWater && player.controllable;
    const playerInRoom = this.room && this.room.containsXZ(player.pos, 0.5);

    switch (this.state) {
      case 'idle':
        targetY = -1.2;
        if (this.timer <= 0) this._newWaypoint();
        break;
      case 'patrol':
      case 'return':
        targetY = -0.35;
        moveTo = this.waypoint;
        speed = c.patrolSpeed;
        if (this._dist2(this.waypoint) < 1.2) {
          if (Math.random() < 0.3) {
            this.state = 'idle';
            this.timer = c.idleTime * (0.5 + Math.random());
          } else this._newWaypoint();
        }
        break;
      case 'listen':
        targetY = -0.1;
        if (this.target) this._faceTo(this.target.position, dt, 2);
        if (this.timer <= 0) {
          const loud = this.target && this.target.priority >= 3;
          this.state = loud ? 'approach' : 'investigate';
          if (loud) game.audio.growl(this._headPos(_a), 0.55, 1.2);
        }
        break;
      case 'investigate':
      case 'approach': {
        const ap = this.state === 'approach';
        targetY = ap ? 0.15 : -0.1;
        speed = ap ? c.approachSpeed : c.investigateSpeed;
        moveTo = this.target ? this.target.position : this.waypoint;
        if (!this.target || this._dist2(moveTo) < 1.4) {
          this.state = 'search';
          this.timer = c.searchDuration;
          this.searchCenter.copy(this.target ? this.target.position : this.pos);
          this.searchAngle = Math.atan2(this.pos.x - this.searchCenter.x, this.pos.z - this.searchCenter.z);
        }
        break;
      }
      case 'search': {
        targetY = -0.05;
        this.searchAngle += dt * 1.1;
        _b.set(
          this.searchCenter.x + Math.sin(this.searchAngle) * c.searchRadius,
          0,
          this.searchCenter.z + Math.cos(this.searchAngle) * c.searchRadius,
        );
        moveTo = _b;
        speed = c.investigateSpeed * 0.6;
        if (this.timer <= 0) {
          this.target = null;
          this.state = 'return';
          this._newWaypoint();
          this.state = 'return';
        }
        break;
      }
      case 'attackPrep': {
        targetY = 1.4;
        this._faceTo(player.pos, dt, 6);
        this.jaw = Math.min(1, this.jaw + dt * 2.2);
        if (this.timer < 0.25) {
          // lunge
          moveTo = player.pos;
          speed = 7;
        }
        if (this.timer <= 0) {
          const reach = c.attackRange + 0.6;
          if (pDist < reach && playerLow && player.controllable) {
            this.state = 'grab';
            this.timer = 2.4;
            game.onCaptured(this);
            game.audio.crunch(this._headPos(_a));
          } else {
            game.water.splash(this._headPos(_a).setY(0), 1.3);
            game.audio.splash(_a, 1.2);
            this.state = 'search';
            this.timer = c.searchDuration * 0.6;
            this.searchCenter.copy(this.pos);
          }
        }
        break;
      }
      case 'grab':
        targetY = this.timer > 1.6 ? 1.0 : -2.5;
        this.jaw = this.timer > 1.0 ? 0.3 : Math.max(0, this.jaw - dt * 2);
        break;
      case 'stunned':
        targetY = -0.9;
        this.jaw = Math.max(0, this.jaw - dt * 3);
        if (this.timer <= 0) {
          this.state = 'recovery';
          this.timer = c.recoveryTime;
          game.audio.growl(this._headPos(_a), 0.35, 1.4);
        }
        break;
      case 'recovery':
        targetY = -0.6;
        if (this.timer <= 0) {
          this.state = 'return';
          this._newWaypoint();
          this.state = 'return';
        }
        break;
      case 'transit':
        targetY = -4.5;
        if (this.timer <= 0 && this.transitTo) {
          this.pos.copy(this.transitTo);
          this.bodyY = -4.5;
          this.transitTo = null;
          this._plantFeet();
          this.state = 'idle';
          this.timer = c.idleTime;
        }
        break;
    }

    // close-range vibration sense
    if (playerInRoom && playerLow && this.state !== 'attackPrep' && this.state !== 'grab' && this.state !== 'stunned' &&
      this.state !== 'recovery' && this.state !== 'transit') {
      const alerted = this.state !== 'idle' && this.state !== 'patrol' && this.state !== 'return';
      const sense = c.senseRadius * diff.senseMult * (alerted ? 1 : 0.7) + (player.inWater ? 1.5 : 0);
      if (pDist < sense) {
        this.state = 'attackPrep';
        this.timer = c.attackPrepTime;
        game.audio.screech(this._headPos(_a), 0.6);
        game.water.splash(_a.setY(0), 0.9);
      }
    }
    if (this.state !== 'attackPrep' && this.state !== 'grab') this.jaw = Math.max(0, this.jaw - dt * 1.5);

    // movement
    if (moveTo && speed > 0) {
      const dx = moveTo.x - this.pos.x, dz = moveTo.z - this.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.05) {
        const desiredYaw = Math.atan2(dx, dz);
        this.yaw += clamp(angleDiff(this.yaw, desiredYaw), -c.turnRate * dt, c.turnRate * dt);
        const align = Math.max(0.2, Math.cos(angleDiff(this.yaw, desiredYaw)));
        const s = Math.min(speed * spdMul * align, d / dt);
        this.vel.x = damp(this.vel.x, Math.sin(this.yaw) * s, 4, dt);
        this.vel.z = damp(this.vel.z, Math.cos(this.yaw) * s, 4, dt);
      }
    } else {
      this.vel.x = damp(this.vel.x, 0, 3, dt);
      this.vel.z = damp(this.vel.z, 0, 3, dt);
    }
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    if (this.room && this.state !== 'transit') this.room.clampXZ(this.pos, c.roomMargin);
    this.bodyY = damp(this.bodyY, targetY, this.state === 'attackPrep' ? 5 : 1.6, dt);

    // wake ripples (water displacement)
    const spd = Math.hypot(this.vel.x, this.vel.z);
    this.wakeTimer -= dt;
    if (this.wakeTimer <= 0 && this.bodyY > -2.4) {
      this.wakeTimer = 0.32;
      const depthK = clamp(1 + (this.bodyY + 1.2) * 0.5, 0.2, 1.4);
      if (spd > 0.3) game.water.addRipple(this.pos.x + Math.sin(this.yaw) * 1.3, this.pos.z + Math.cos(this.yaw) * 1.3, (0.12 + spd * 0.06) * depthK);
      else if (Math.random() < 0.25) game.water.addRipple(this.pos.x, this.pos.z, 0.12 * depthK);
    }
  }

  _faceTo(p, dt, rate) {
    const desired = Math.atan2(p.x - this.pos.x, p.z - this.pos.z);
    this.yaw += clamp(angleDiff(this.yaw, desired), -rate * dt, rate * dt);
  }

  _dist2(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z); }

  _newWaypoint() {
    const b = this.room.bounds;
    const m = this.cfg.roomMargin + 1;
    const side = Math.random() < 0.65;
    let x;
    if (side) x = (Math.random() < 0.5 ? -1 : 1) * lerp(4.5, b.maxX - m, Math.random());
    else x = lerp(b.minX + m, b.maxX - m, Math.random());
    // rooms are long: patrol the stretch of water around its current position, drifting forward
    const zmin = Math.max(b.minZ + m + 2, this.pos.z - 26), zmax = Math.min(b.maxZ - m - 4, this.pos.z + 18);
    const z = zmax > zmin ? lerp(zmin, zmax, Math.random()) : lerp(b.minZ + m + 2, b.maxZ - m - 4, Math.random());
    this.waypoint.set(x, 0, z);
    if (this.state === 'idle' || this.state === 'patrol') this.state = 'patrol';
  }

  // ------------------------------------------------------------ visuals (render rate)
  animate(dt, grabbedPlayer) {
    const t = this.time;
    const st = this.state;
    const shake = st === 'stunned' ? 0.08 : st === 'attackPrep' ? 0.03 : 0;
    this.root.position.set(
      this.pos.x + (Math.random() - 0.5) * shake,
      this.bodyY + Math.sin(t * 1.3) * 0.06,
      this.pos.z + (Math.random() - 0.5) * shake,
    );
    this.root.rotation.set(
      st === 'attackPrep' ? -0.25 : st === 'stunned' ? Math.sin(t * 9) * 0.15 : Math.sin(t * 0.9) * 0.04,
      this.yaw,
      st === 'stunned' ? Math.sin(t * 7) * 0.2 : Math.sin(t * 0.7) * 0.03,
    );
    // jaw
    const open = this.jaw * 1.25 + (st === 'listen' ? 0.1 + Math.sin(t * 6) * 0.05 : 0) + (st === 'approach' ? 0.15 : 0);
    this.jawL.rotation.y = -open;
    this.jawR.rotation.y = open;
    // lamp: amber when calm, red when hunting, flicker when stunned
    const alert = this.alert;
    const lc = this.lens.material.emissive;
    lc.setRGB(1, lerp(0.85, 0.18, alert), lerp(0.55, 0.1, alert));
    this.glow.material.color.setRGB(1, lerp(0.75, 0.22, alert), lerp(0.45, 0.12, alert));
    let li = 1;
    if (st === 'stunned') li = Math.random() < 0.5 ? 0.1 : 0.7;
    if (st === 'transit') li = 0;
    this.lens.material.emissiveIntensity = 6 * li;
    this.glow.material.opacity = 0.85 * li;
    this.lampIntensity = li;
    for (const e of this.eyes) e.material.emissiveIntensity = st === 'stunned' ? 0.5 : 3 + alert * 3;

    // legs: tripod gait toward rest positions
    const spd = Math.hypot(this.vel.x, this.vel.z);
    const stepping = [false, false];
    for (const l of this.legs) if (l.stepT < 1) stepping[l.group] = true;
    const stepDur = clamp(0.42 - spd * 0.035, 0.18, 0.42);
    for (const l of this.legs) {
      if (l.stepT < 1) {
        l.stepT = Math.min(1, l.stepT + dt / stepDur);
        const k = l.stepT;
        l.foot.lerpVectors(l.from, l.to, k);
        l.foot.y += Math.sin(k * Math.PI) * (1.2 + spd * 0.2);
        if (l.stepT >= 1 && this.bodyY > -2) {
          if (Math.random() < 0.5) this.game.water.addRipple(l.foot.x, l.foot.z, 0.08 + spd * 0.03);
        }
      } else {
        this._restFoot(l, _a, 0.25);
        const far = _a.distanceTo(l.foot);
        if (far > 1.3 && !stepping[1 - l.group]) {
          l.from.copy(l.foot);
          l.to.copy(_a);
          l.stepT = 0;
          stepping[l.group] = true;
        }
      }
      // hip in world space
      const ha = this.yaw + l.angle;
      l.hip.set(this.root.position.x + Math.sin(ha) * 1.05, this.root.position.y + 0.55, this.root.position.z + Math.cos(ha) * 1.05);
      this._solveLeg(l, st === 'grab' || st === 'attackPrep' ? 1.15 : 1);
    }

    // rumble loop follows the creature
    if (this.rumble) {
      this.rumble.pos(this.root.position);
      this.rumble.set(clamp(spd / 5, 0.08, 1) * (this.bodyY > -3 ? 1 : 0));
    }

    if (grabbedPlayer && st === 'grab') {
      this._headPos(_a);
      grabbedPlayer.pos.lerp(_a.setY(this.bodyY + 0.2), 1 - Math.exp(-8 * dt));
    }
  }

  _solveLeg(l, reachMul) {
    const A = 3.7 * reachMul, B = 4.5 * reachMul;
    const H = l.hip, F = l.foot;
    _a.subVectors(F, H);
    let d = _a.length();
    d = clamp(d, Math.abs(A - B) + 0.05, A + B - 0.05);
    const along = _a.normalize();
    const cosA = clamp((A * A + d * d - B * B) / (2 * A * d), -1, 1);
    const sinA = Math.sqrt(1 - cosA * cosA);
    _b.copy(UP).addScaledVector(along, -UP.dot(along));
    if (_b.lengthSq() < 1e-6) _b.set(1, 0, 0);
    _b.normalize();
    const knee = _c.copy(H).addScaledVector(along, A * cosA).addScaledVector(_b, A * sinA);
    const footPos = _b.copy(H).addScaledVector(along, d);
    this._placeSeg(l.femur, H, knee);
    this._placeSeg(l.tibia, knee, footPos);
    l.knee.position.copy(knee);
    l.spike.position.copy(knee).add(_a.set(0, 0.25, 0));
  }

  _placeSeg(mesh, from, to) {
    _a.subVectors(to, from);
    const len = _a.length();
    mesh.position.copy(from);
    _q.setFromUnitVectors(UP, _a.multiplyScalar(1 / len));
    mesh.quaternion.copy(_q);
    mesh.scale.set(1, len, 1);
  }
}
