// Game manager: session flow, fixed-step simulation, noise events, rooms, rewards, saves.
import * as THREE from 'three';
import { CONFIG, DEFAULT_SETTINGS } from './config.js';
import { clamp, store } from './util.js';
import { PhysicsWorld } from './physics.js';
import { Water } from './water.js';
import { AudioManager } from './audio.js';
import { Input } from './input.js';
import { Player, ViewModel } from './player.js';
import { CameraRig } from './camera.js';
import { Monster } from './monster.js';
import { Items, SLOTS } from './items.js';
import { buildFacility, W } from './rooms.js';
import { UI } from './ui.js';
import { Mist } from './mist.js';

const LIGHT_POOL = 6;
const _v = new THREE.Vector3();

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.settings = { ...DEFAULT_SETTINGS, ...(store('lc.settings') || {}) };
    this.save = store('lc.save') || { coins: 0, best: {} };
    this.state = 'menu';
    this.diffKey = 'normal';
    this.diff = CONFIG.difficulty.normal;
    this.simTime = 0;
    this.acc = 0;
    this.runTime = 0;
    this.rooms = [];
    this.checkpoint = 0;
    this.playerRoom = 0;
    this.stats = { splashes: 0, earned: 0 };

    // renderer / scene
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.settings.quality !== 'low', powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1a1b);
    this.scene.fog = new THREE.FogExp2(0x0f2223, 0.03);
    this.camera = new THREE.PerspectiveCamera(this.settings.fov, 16 / 9, 0.05, 140);
    this.scene.add(this.camera);
    this.scene.add(new THREE.HemisphereLight(0x3d6660, 0x2a0c08, 0.9));
    this.lights = [];
    for (let i = 0; i < LIGHT_POOL; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 20, 1.6);
      l.userData = { base: 0, flicker: Math.random() };
      this.scene.add(l);
      this.lights.push(l);
    }

    this.physics = new PhysicsWorld();
    this.audio = new AudioManager();
    this.input = new Input(canvas, document.getElementById('touch'));
    this.input.onPauseRequest = () => { if (this.state === 'playing') this.pause(); };
    this.cameraRig = new CameraRig(this, this.camera);
    this.cameraRig.setMode(this.settings.cameraMode);
    this.items = new Items(this);
    this.ui = new UI(this);
    this.player = new Player(this);
    this.viewModel = new ViewModel(this.camera);
    this.monster = new Monster(this);
    this.monsterLight = new THREE.SpotLight(0xffc080, 0, 30, 0.55, 0.6, 1.3);
    this.monster.lamp.add(this.monsterLight);
    this.monsterLight.position.set(0, 0, 0.3);
    this.monsterLight.target.position.set(0, -2.5, 8);
    this.monster.lamp.add(this.monsterLight.target);

    this.mist = new Mist(this.scene);
    this.buildWorld('normal');
    this.applyAllSettings();
    window.addEventListener('resize', () => this.resize());
    this.resize();

    // menu backdrop
    this.enterMenu();
    this.last = performance.now();
    this.fpsAcc = 0;
    this.fpsFrames = 0;
    this.fps = 60;
    requestAnimationFrame((t) => this.loop(t));
  }

  // ------------------------------------------------------------ world
  buildWorld(diffKey) {
    // tear down previous facility
    for (const r of this.rooms) {
      r.stopSounds();
      this.scene.remove(r.group);
      for (const p of r.pickups) this.scene.remove(p.group);
    }
    this.physics.all = [];
    this.physics.active = [];
    this.diffKey = diffKey;
    this.diff = CONFIG.difficulty[diffKey];
    const { rooms, totalLength } = buildFacility(this);
    this.rooms = rooms;
    if (!this.water) {
      this.water = new Water(this.scene, { minX: -W / 2 - 0.5, maxX: W / 2 + 0.5, minZ: -totalLength - 8, maxZ: 1 });
    }
  }

  setActiveRoom(i) {
    const set = new Set([i - 1, i, i + 1].filter((k) => k >= 0 && k < this.rooms.length));
    this.physics.setActiveRooms(set);
    this.activeRooms = [...set].sort((a, b) => a - b).map((k) => this.rooms[k]);
    this.rooms.forEach((r, k) => {
      const vis = set.has(k);
      r.setVisible(vis);
      for (const p of r.pickups) p.group.visible = vis && !p.collected;
    });
    for (const r of this.rooms) if (!set.has(r.index)) r.stopSounds();
    this.rooms[i].startSounds();
    this.assignLights(i);
  }

  /** Give the fixed light pool to the anchors nearest to the viewer (rooms are long). */
  assignLights(i, around = null) {
    const p = around || this.rooms[i].spawn;
    this._lightCenter = p.clone();
    const pool = [];
    for (const k of [i - 1, i, i + 1]) if (this.rooms[k]) pool.push(...this.rooms[k].lightAnchors);
    const anchors = pool.sort((a, b) => a.pos.distanceToSquared(p) - b.pos.distanceToSquared(p)).slice(0, this.lights.length);
    const lamps = [];
    for (const k of [i - 1, i, i + 1]) if (this.rooms[k]) lamps.push(...this.rooms[k].lampPoints);
    lamps.sort((a, b) => a.pos.distanceToSquared(p) - b.pos.distanceToSquared(p));
    this.water.setLamps(lamps.slice(0, 12));
    for (let k = 0; k < this.lights.length; k++) {
      const l = this.lights[k];
      const a = anchors[k];
      if (a) {
        l.position.copy(a.pos);
        l.color.copy(a.color);
        l.distance = a.distance;
        l.userData.base = a.intensity;
        l.visible = true;
      } else {
        l.userData.base = 0;
        l.intensity = 0;
      }
    }
  }

  // ------------------------------------------------------------ flow
  enterMenu() {
    this.state = 'menu';
    this.ui.show('menu');
    this.ui.showHUD(false);
    this.input.enabled = false;
    this.input.exitLock();
    for (const r of this.rooms) r.reset();
    this.setActiveRoom(0);
    this.monster.reset(this.rooms[0]);
    this.player.reset(new THREE.Vector3(0, -20, 5), 0);
    this.player.state = 'frozen';
    this.player.model.root.visible = false;
    this.menuT = 0;
    this.cameraRig.override = { pos: new THREE.Vector3(0, 2.4, -1.5), look: new THREE.Vector3(0, 0.6, -18) };
    this.camera.position.copy(this.cameraRig.override.pos);
  }

  startRun(diffKey) {
    this.audio.init();
    if (diffKey !== this.diffKey) this.buildWorld(diffKey);
    else for (const r of this.rooms) r.reset();
    this.items.resetInventory();
    this.stats = { splashes: 0, earned: 0, roomSplashes: 0 };
    this.runTime = 0;
    this.checkpoint = 0;
    this.subCheckpoint = 0;
    this.playerRoom = 0;
    this.cameraRig.override = null;
    const r0 = this.rooms[0];
    this.player.reset(r0.spawn, r0.spawnYaw);
    this.player.touchedWaterThisRoom = false;
    this.monster.reset(r0);
    if (!this.monster.rumble && this.audio.ctx) this.monster.rumble = this.audio.loop('rumble', this.monster.pos, 0.5);
    this.setActiveRoom(0);
    this.roomSnapshot = this.items.snapshot();
    this.ui.show('none');
    this.ui.showHUD(true);
    this.ui.updateInventory();
    this.ui.setRoom(0, this.rooms.length, r0.name, r0.instruction, true);
    this.audio.ui_room();
    this.state = 'playing';
    this.input.enabled = true;
    this.input.requestLock();
    this.acc = 0;
  }

  restartRun() { this.startRun(this.diffKey); }

  retryRoom() {
    const room = this.rooms[this.checkpoint];
    room.reset();
    if (this.rooms[this.checkpoint - 1]) this.rooms[this.checkpoint - 1].reset();
    this.items.restore(this.roomSnapshot);
    this.cameraRig.override = null;
    const cp = room.checkpoints[this.subCheckpoint || 0] || room.spawn;
    this.player.reset(cp, room.spawnYaw);
    this.player.touchedWaterThisRoom = false;
    this.monster.reset(room);
    this.playerRoom = this.checkpoint;
    this.setActiveRoom(this.checkpoint);
    this.assignLights(this.checkpoint, cp);
    this.ui.show('none');
    this.ui.showHUD(true);
    this.ui.updateInventory();
    this.ui.setRoom(this.checkpoint, this.rooms.length, room.name, room.instruction, true);
    this.state = 'playing';
    this.input.enabled = true;
    this.input.requestLock();
    this.acc = 0;
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.input.enabled = false;
    this.input.exitLock();
    this.ui.show('pause');
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.ui.show('none');
    this.input.enabled = true;
    this.input.requestLock();
    this.last = performance.now();
  }

  toLobby() {
    this.audio.stopAllLoops((l) => l.kind === 'sizzle');
    this.items.clearWorld();
    this.enterMenu();
  }

  // ------------------------------------------------------------ events
  /** Central gameplay noise event: drives both the audible sound and creature hearing. */
  noise(e) {
    const cfg = CONFIG.noise;
    const evt = {
      position: e.position.clone(),
      category: e.category,
      intensity: (cfg[e.category] ?? 0.3) * (e.scale ?? 1),
      priority: cfg.priority[e.category] ?? 1,
      source: e.source || 'world',
      inWater: !!e.inWater,
      time: this.simTime,
    };
    // audible playback
    const a = this.audio;
    const p = evt.position;
    switch (evt.category) {
      case 'playerSplash': a.splash(p, e.scale ?? 1.1); break;
      case 'swim': a.waterMove(p, 0.5); break;
      case 'tread': a.waterMove(p, 0.15); break;
      case 'wetStep': a.footstep(p, 'wet', 1); break;
      case 'sprintStep': a.footstep(p, (e.surface || 'metal'), 1.2); break;
      case 'hardLanding': a.land(p, clamp(e.scale ?? 1, 0.4, 1), 'metal'); break;
      case 'pebble': a.splash(p, 0.2); break;
      case 'can': a.splash(p, 0.7); break;
      case 'canClatter': a.clatter(p, 0.7); break;
      case 'flareSplash': a.splash(p, 0.35); break;
      default: break;
    }
    // creature hearing (independent of audio volume)
    const heard = this.monster.hear(evt);
    if (evt.source === 'player' && this.state === 'playing') this.ui.noisePulse(evt.intensity, heard);
    return heard;
  }

  onPlayerSplash() {
    this.stats.splashes++;
    if (this.state === 'playing') {
      this.ui.toast('Splash! It heard that.');
      this.ui.flashDamage();
    }
  }

  onCaptured(monster) {
    if (this.state !== 'playing') return;
    this.state = 'captured';
    this.player.state = 'captured';
    this.input.enabled = false;
    this.audio.ui_fail();
    this.captureT = 0;
    this.ui.flashDamage();
    this.cameraRig.shake = 1.5;
  }

  onPlayerLost() {
    if (this.state !== 'playing') return;
    this.retryRoom();
  }

  enterRoom(i) {
    const prev = this.checkpoint;
    // reward the room just cleared
    const rw = CONFIG.rewards;
    const mult = this.diff.rewardMult;
    let earned = rw.perRoom;
    if (!this.player.touchedWaterThisRoom) earned += rw.dryRoomBonus;
    this.stats.earned += Math.round(earned * mult);
    this.checkpoint = i;
    this.subCheckpoint = 0;
    this.player.touchedWaterThisRoom = false;
    this.roomSnapshot = this.items.snapshot();
    const r = this.rooms[i];
    this.ui.setRoom(i, this.rooms.length, r.name, r.instruction, true);
    this.audio.ui_room();
    this.monster.setRoom(r, false);
    this.setActiveRoom(i);
    if (prev >= 0) this.ui.toast(this.player.touchedWaterThisRoom ? 'Room cleared' : 'Room cleared');
  }

  escape() {
    if (this.state !== 'playing') return;
    this.state = 'escaped';
    this.input.enabled = false;
    this.input.exitLock();
    const rw = CONFIG.rewards;
    const mult = this.diff.rewardMult;
    let earned = rw.perRoom + (this.player.touchedWaterThisRoom ? 0 : rw.dryRoomBonus);
    earned = this.stats.earned + Math.round(earned * mult);
    earned += Math.round(rw.escapeBonus * mult);
    earned += Math.round(Math.max(0, rw.parTimeSec - this.runTime) * rw.timeBonusPerSec * mult);
    const prevBest = this.save.best[this.diffKey];
    const newBest = !prevBest || this.runTime < prevBest;
    if (newBest) this.save.best[this.diffKey] = this.runTime;
    this.save.coins = (this.save.coins || 0) + earned;
    store('lc.save', this.save);
    this.audio.ui_escape();
    this.ui.showHUD(false);
    this.ui.showResults({
      difficulty: this.diff.label, time: this.runTime, rooms: this.rooms.length, total: this.rooms.length,
      splashes: this.stats.splashes, earned, totalCoins: this.save.coins, best: this.save.best[this.diffKey], newBest,
    });
  }

  // ------------------------------------------------------------ settings
  applySetting(key, value) {
    this.settings[key] = value;
    store('lc.settings', this.settings);
    this.applyAllSettings();
  }

  applyAllSettings() {
    const s = this.settings;
    this.camera.fov = s.fov;
    this.camera.updateProjectionMatrix();
    this.audio.setVolumes({ master: s.master, sfx: s.sfx, ambience: s.ambience, music: s.music });
    this.cameraRig.setMode(s.cameraMode);
    const q = s.quality;
    const dpr = window.devicePixelRatio || 1;
    this.renderer.setPixelRatio(q === 'high' ? Math.min(dpr, 2) : q === 'medium' ? Math.min(dpr, 1.25) : 0.75);
    this.scene.fog.density = q === 'low' ? 0.036 : 0.03;
    this.camera.far = q === 'low' ? 75 : 95;
    if (this.mist) this.mist.setCount(q === 'low' ? 20 : q === 'medium' ? 45 : 70);
    this.camera.updateProjectionMatrix();
    if (this.water) {
      this.water.setFog(this.scene.fog.color, this.scene.fog.density);
      this.water.uniforms.uDetail.value = q === 'low' ? 0 : 1;
    }
    this.resize();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.water) this.water.splashes.setViewportHeight(h * this.renderer.getPixelRatio());
  }

  // ------------------------------------------------------------ main loop
  loop(now) {
    requestAnimationFrame((t) => this.loop(t));
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!(dt > 0)) dt = 0;
    dt = Math.min(dt, 0.1);
    this.fpsAcc += dt;
    this.fpsFrames++;
    if (this.fpsAcc > 1) {
      this.fps = this.fpsFrames / this.fpsAcc;
      this.fpsAcc = 0;
      this.fpsFrames = 0;
    }
    this.frame(dt);
  }

  frame(dt) {
    const st = this.state;
    const input = this.input;
    const simulate = st === 'playing' || st === 'captured' || st === 'menu';

    if (st === 'playing') this.handleInput(dt);
    if (input.was('Escape') || input.was('KeyP')) {
      if (st === 'playing') this.pause();
      else if (st === 'paused') this.resume();
    }

    if (simulate) {
      const fdt = CONFIG.sim.fixedDt;
      this.acc += dt;
      let steps = 0;
      while (this.acc >= fdt && steps < CONFIG.sim.maxSubSteps) {
        this.fixedStep(fdt);
        this.acc -= fdt;
        steps++;
      }
      if (steps >= CONFIG.sim.maxSubSteps) this.acc = 0;
      if (st === 'playing') this.runTime += dt;
    }

    // captured sequence
    if (st === 'captured') {
      this.captureT += dt;
      const head = this.monster._headPos(_v.clone());
      this.cameraRig.override = {
        pos: new THREE.Vector3(this.player.pos.x, Math.max(this.player.pos.y + 1.2, 0.3), this.player.pos.z),
        look: head,
      };
      this.audio.underwater = 0;
      if (this.captureT > 2.4) {
        this.state = 'failed';
        this.input.exitLock();
        this.ui.showHUD(false);
        const r = this.rooms[this.checkpoint];
        this.ui.showFail({ room: this.checkpoint, name: r.name, reason: 'The Hull dragged you under.', splashes: this.stats.splashes });
      }
    }

    // menu camera drift
    if (st === 'menu') {
      this.menuT += dt;
      const t = this.menuT;
      this.cameraRig.override.pos.set(Math.sin(t * 0.07) * 2.2, 2.2 + Math.sin(t * 0.11) * 0.3, -1.2);
      this.cameraRig.override.look.set(Math.sin(t * 0.05) * 3, 0.4, -16);
    }

    // render-rate updates
    const showAim = st === 'playing' && !this.input.touchMode ? true : st === 'playing';
    this.items.update(simulate ? dt : 0, showAim && this.player.controllable);
    this.cameraRig.update(dt);
    const fp = this.cameraRig.firstPerson && st !== 'menu';
    this.player.animate(dt, fp || st === 'menu');
    this.viewModel.show(this.items.current);
    this.viewModel.update(dt, this.player, fp && st !== 'captured' && st !== 'failed');
    this.monster.animate(simulate ? dt : 0, st === 'captured' ? this.player : null);
    this.monsterLight.intensity = 55 * (this.monster.lampIntensity ?? 1);
    this.water.update(simulate ? dt : 0);
    this.updateLights(dt);
    this.items.animatePickups(this.activeRooms || [], performance.now() / 1000);
    const underwater = st === 'captured' && this.captureT > 1.2 ? 1 : this.player.state === 'water' ? 0.4 : 0;
    this.audio.updateListener(this.camera, underwater);
    this.audio.setTension(st === 'playing' || st === 'captured' ? this.monster.alert : 0.1);

    if (st === 'playing') this.updateHUD();
    this.renderer.render(this.scene, this.camera);
    input.endFrame();
  }

  handleInput(dt) {
    const input = this.input;
    const p = this.player;
    const s = this.settings;
    // look
    const sens = 0.0022 * s.sensitivity;
    p.yaw -= input.lookDX * sens;
    p.pitch -= input.lookDY * sens * (s.invertY ? -1 : 1);
    const lim = (CONFIG.camera.pitchLimitDeg * Math.PI) / 180;
    p.pitch = clamp(p.pitch, -lim, lim);
    // movement intent
    const mv = input.move();
    p.intent.x = mv.x;
    p.intent.y = mv.y;
    p.intent.sprint = input.sprint();
    if (input.was('Space')) p.requestJump();
    // inventory
    for (let i = 0; i < SLOTS.length; i++) if (input.was(`Digit${i + 1}`)) this.items.select(i);
    if (input.was('WheelDown')) this.items.cycleSelect(1);
    if (input.was('WheelUp')) this.items.cycleSelect(-1);
    if (input.fire && p.controllable && p.state !== 'climb') this.items.use();
    if (input.was('KeyV') || input.was('KeyC')) {
      const mode = this.cameraRig.toggle();
      this.settings.cameraMode = mode;
      store('lc.settings', this.settings);
      this.ui.syncCameraSetting(mode);
    }
    // interact
    const pk = this.items.nearestPickup(p.pos, this.activeRooms || []);
    this.nearPickup = pk;
    if (pk && (input.was('KeyF') || input.was('KeyE'))) this.items.collect(pk);
  }

  fixedStep(dt) {
    this.simTime += dt;
    for (const r of this.activeRooms || []) r.update(dt);
    this.physics.syncDynamic();
    if (this.state === 'playing') this.player.fixedUpdate(dt);
    this.monster.fixedUpdate(dt);
    if (this.state === 'playing') this.trackRooms();
  }

  trackRooms() {
    const z = this.player.pos.z;
    let idx = this.playerRoom;
    for (let i = 0; i < this.rooms.length; i++) {
      const r = this.rooms[i];
      if (z <= r.z0 && z > r.z0 - r.L - 1) { idx = i; break; }
    }
    this.playerRoom = idx;
    if (idx > this.checkpoint) {
      // enter when the player is fully through the door
      const r = this.rooms[idx];
      if (z < r.z0 - 0.6) this.enterRoom(idx);
    }
    // mid-room checkpoints: the walkway at the start of each copy of the course
    const cr = this.rooms[this.checkpoint];
    if (this.player.grounded && idx === this.checkpoint) {
      for (let k = (this.subCheckpoint || 0) + 1; k < cr.checkpoints.length; k++) {
        const c = cr.checkpoints[k];
        if (Math.abs(z - c.z) < 1.8 && Math.abs(this.player.pos.y - c.y) < 0.2 && Math.abs(this.player.pos.x) < 3) {
          this.subCheckpoint = k;
          this.roomSnapshot = this.items.snapshot();
          this.ui.toast('Checkpoint');
          this.audio.ui_pickup();
        }
      }
    }
    const last = this.rooms[this.rooms.length - 1];
    if (this.checkpoint === this.rooms.length - 1 && z < last.z0 - last.L - 1.2) this.escape();
  }

  updateLights(dt) {
    const t = performance.now() / 1000;
    const focus = this.state === 'menu' ? this.camera.position : this.player.pos;
    if (this.activeRooms && this._lightCenter && focus.distanceTo(this._lightCenter) > 4) this.assignLights(this.playerRoom ?? this.checkpoint, focus);
    this.mist.update(dt, this.camera.position);
    for (const l of this.lights) {
      const u = l.userData;
      let k = 1;
      // occasional fluorescent stutter
      const ph = Math.sin(t * 0.7 + u.flicker * 40);
      if (ph > 0.985) k = Math.random() < 0.5 ? 0.25 : 1;
      l.intensity = u.base * k;
    }
    this.water.setLights([...this.lights, this.items.flareLight, this.monsterLight]);
  }

  updateHUD() {
    const p = this.player;
    this.ui.setTimer(this.runTime);
    this.ui.setStamina(p.stamina / CONFIG.player.staminaMax, p.sprinting);
    this.ui.setInteract(this.nearPickup ? `Pick up ${this.nearPickup.type === 'pebble' ? 'pebbles' : this.nearPickup.type === 'can' ? 'tin can' : 'flare'}` : '');
    this.ui.setAlert(this.monster.room === this.rooms[this.checkpoint] ? this.monster.alert : 0);
  }
}
