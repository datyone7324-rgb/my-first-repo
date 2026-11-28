// Procedural WebAudio sound design. Every sound is synthesised at runtime
// (no external recordings), positioned in 3D, and routed through buses.
import * as THREE from 'three';

const _fwd = new THREE.Vector3();
const _up = new THREE.Vector3();

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.volumes = { master: 0.8, sfx: 1, ambience: 0.8, music: 0.6 };
    this.loops = new Set();
    this.listenerPos = new THREE.Vector3();
    this.underwater = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain();
    this.muffle = ctx.createBiquadFilter();
    this.muffle.type = 'lowpass';
    this.muffle.frequency.value = 20000;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 4;
    this.master.connect(this.muffle).connect(comp).connect(ctx.destination);

    this.sfx = ctx.createGain();
    this.amb = ctx.createGain();
    this.music = ctx.createGain();
    this.ui = ctx.createGain();
    this.sfx.connect(this.master);
    this.amb.connect(this.master);
    this.music.connect(this.master);
    this.ui.connect(this.master);

    // shared room reverb send
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._impulse(2.8, 2.6);
    this.reverbIn = ctx.createGain();
    this.reverbIn.gain.value = 0.55;
    this.reverbIn.connect(this.reverb).connect(this.sfx);

    this.noiseBuf = this._noise(2, 'white');
    this.brownBuf = this._noise(4, 'brown');
    this.applyVolumes();
    this.enabled = true;
    this._startAmbience();
    this._startMusic();
  }

  _noise(sec, type) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'brown') {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      } else d[i] = w;
    }
    return buf;
  }

  _impulse(sec, decay) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  setVolumes(v) {
    Object.assign(this.volumes, v);
    this.applyVolumes();
  }

  applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.volumes.master, t, 0.05);
    this.sfx.gain.setTargetAtTime(this.volumes.sfx, t, 0.05);
    this.ui.gain.setTargetAtTime(this.volumes.sfx * 0.8, t, 0.05);
    this.amb.gain.setTargetAtTime(this.volumes.ambience, t, 0.05);
    this.music.gain.setTargetAtTime(this.volumes.music, t, 0.05);
  }

  setPaused(p) {
    if (!this.ctx) return;
    if (p) this.ctx.suspend();
    else this.ctx.resume();
  }

  updateListener(camera, underwater = 0) {
    if (!this.ctx) return;
    const l = this.ctx.listener;
    camera.getWorldPosition(this.listenerPos);
    camera.getWorldDirection(_fwd);
    _up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const t = this.ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(this.listenerPos.x, t, 0.02);
      l.positionY.setTargetAtTime(this.listenerPos.y, t, 0.02);
      l.positionZ.setTargetAtTime(this.listenerPos.z, t, 0.02);
      l.forwardX.setTargetAtTime(_fwd.x, t, 0.02);
      l.forwardY.setTargetAtTime(_fwd.y, t, 0.02);
      l.forwardZ.setTargetAtTime(_fwd.z, t, 0.02);
      l.upX.setTargetAtTime(_up.x, t, 0.02);
      l.upY.setTargetAtTime(_up.y, t, 0.02);
      l.upZ.setTargetAtTime(_up.z, t, 0.02);
    } else {
      l.setPosition(this.listenerPos.x, this.listenerPos.y, this.listenerPos.z);
      l.setOrientation(_fwd.x, _fwd.y, _fwd.z, _up.x, _up.y, _up.z);
    }
    if (underwater !== this.underwater) {
      this.underwater = underwater;
      this.muffle.frequency.setTargetAtTime(underwater > 0.5 ? 500 : underwater > 0 ? 2600 : 20000, t, 0.08);
    }
  }

  /** Create a spatial input node at pos. Returns the node to connect sources into. */
  _spatial(pos, { ref = 3, roll = 1.15, reverb = 0.35, bus = null } = {}) {
    const ctx = this.ctx;
    const p = ctx.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = ref;
    p.maxDistance = 120;
    p.rolloffFactor = roll;
    if (p.positionX) {
      p.positionX.value = pos.x;
      p.positionY.value = pos.y;
      p.positionZ.value = pos.z;
    } else p.setPosition(pos.x, pos.y, pos.z);
    p.connect(bus || this.sfx);
    if (reverb > 0) {
      const s = ctx.createGain();
      s.gain.value = reverb;
      p.connect(s).connect(this.reverbIn);
    }
    return p;
  }

  _env(gainNode, t, a, peak, d, sustain = 0) {
    const g = gainNode.gain;
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.exponentialRampToValueAtTime(Math.max(sustain, 0.0001), t + a + d);
  }

  _noiseSrc(buf = this.noiseBuf, rate = 1) {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.playbackRate.value = rate;
    s.loopStart = Math.random() * 1.5;
    return s;
  }

  _osc(type, freq) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    return o;
  }

  _ok() {
    return this.enabled && this.ctx && this.ctx.state === 'running';
  }

  // ------------------------------------------------------------ water
  splash(pos, size = 1) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 2 + size * 3, reverb: 0.4 + size * 0.2 });
    const n = this._noiseSrc();
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(1800 + size * 300, t);
    bp.frequency.exponentialRampToValueAtTime(260 + 100 / (size + 0.2), t + 0.25 + size * 0.4);
    const g = ctx.createGain();
    const dur = 0.18 + size * 0.55;
    this._env(g, t, 0.008, 0.55 + size * 0.5, dur);
    n.connect(bp).connect(g).connect(out);
    n.start(t);
    n.stop(t + dur + 0.1);
    if (size > 0.6) {
      const o = this._osc('sine', 110);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.3);
      const og = ctx.createGain();
      this._env(og, t, 0.01, 0.6 * size, 0.35);
      o.connect(og).connect(out);
      o.start(t);
      o.stop(t + 0.5);
    }
    const drops = Math.round(3 + size * 7);
    for (let i = 0; i < drops; i++) this._drop(out, t + 0.05 + Math.random() * (0.3 + size * 0.6), 0.12 + Math.random() * 0.15);
  }

  _drop(out, t, vol) {
    const ctx = this.ctx;
    const o = this._osc('sine', 900 + Math.random() * 1800);
    o.frequency.exponentialRampToValueAtTime(o.frequency.value * 1.8, t + 0.04);
    const g = ctx.createGain();
    this._env(g, t, 0.003, vol, 0.05);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.08);
  }

  waterMove(pos, vol = 0.4) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 2, reverb: 0.3 });
    const n = this._noiseSrc(this.noiseBuf, 0.6);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(500, t + 0.4);
    const g = ctx.createGain();
    this._env(g, t, 0.06, vol, 0.45);
    n.connect(f).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.6);
    for (let i = 0; i < 2; i++) this._drop(out, t + 0.1 + Math.random() * 0.3, 0.06);
  }

  bubbles(pos, count = 4) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    const out = this._spatial(pos, { ref: 1.5, reverb: 0.2 });
    for (let i = 0; i < count; i++) {
      const tt = t + Math.random() * 0.6;
      const o = this._osc('sine', 300 + Math.random() * 400);
      o.frequency.exponentialRampToValueAtTime(o.frequency.value * 2.2, tt + 0.06);
      const g = this.ctx.createGain();
      this._env(g, tt, 0.004, 0.12, 0.07);
      o.connect(g).connect(out);
      o.start(tt);
      o.stop(tt + 0.1);
    }
  }

  // ------------------------------------------------------------ player
  footstep(pos, surface = 'metal', vol = 1) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (surface === 'wet') return this.waterMove(pos, 0.25 * vol);
    const out = this._spatial(pos, { ref: 1.5, reverb: 0.25 });
    const n = this._noiseSrc();
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = surface === 'metal' ? 2400 : surface === 'plastic' ? 1500 : 800;
    f.Q.value = surface === 'metal' ? 3 : 1;
    const g = ctx.createGain();
    this._env(g, t, 0.003, 0.22 * vol, 0.07);
    n.connect(f).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.12);
    if (surface === 'metal') {
      const o = this._osc('triangle', 380 + Math.random() * 120);
      const og = ctx.createGain();
      this._env(og, t, 0.002, 0.05 * vol, 0.12);
      o.connect(og).connect(out);
      o.start(t);
      o.stop(t + 0.16);
    }
  }

  land(pos, strength = 0.5, surface = 'metal') {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 2, reverb: 0.35 });
    const o = this._osc('sine', 120);
    o.frequency.exponentialRampToValueAtTime(50, t + 0.12);
    const g = ctx.createGain();
    this._env(g, t, 0.004, 0.35 * strength + 0.1, 0.16);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.25);
    this.footstep(pos, surface, 1.4 * strength + 0.4);
  }

  jump(pos) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 1, reverb: 0.1 });
    const n = this._noiseSrc();
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 1500;
    const g = ctx.createGain();
    this._env(g, t, 0.01, 0.05, 0.1);
    n.connect(f).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.15);
  }

  throwWhoosh(pos) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 1, reverb: 0.1 });
    const n = this._noiseSrc();
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 2;
    f.frequency.setValueAtTime(600, t);
    f.frequency.exponentialRampToValueAtTime(2500, t + 0.18);
    const g = ctx.createGain();
    this._env(g, t, 0.04, 0.18, 0.18);
    n.connect(f).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.3);
  }

  clatter(pos, vol = 0.6) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 2.5, reverb: 0.45 });
    for (let i = 0; i < 4; i++) {
      const tt = t + i * (0.07 + Math.random() * 0.06);
      const o = this._osc('square', 900 + Math.random() * 900);
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 2200 + Math.random() * 1500;
      f.Q.value = 6;
      const g = ctx.createGain();
      this._env(g, tt, 0.002, vol * 0.25 * (1 - i * 0.2), 0.08);
      o.connect(f).connect(g).connect(out);
      o.start(tt);
      o.stop(tt + 0.12);
    }
  }

  // ------------------------------------------------------------ machines
  clunk(pos, vol = 0.6, pitch = 1) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 3, reverb: 0.5 });
    const o = this._osc('triangle', 90 * pitch);
    o.frequency.exponentialRampToValueAtTime(45 * pitch, t + 0.2);
    const g = ctx.createGain();
    this._env(g, t, 0.003, vol * 0.6, 0.25);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.3);
    const n = this._noiseSrc();
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1200 * pitch;
    f.Q.value = 2;
    const ng = ctx.createGain();
    this._env(ng, t, 0.002, vol * 0.3, 0.09);
    n.connect(f).connect(ng).connect(out);
    n.start(t);
    n.stop(t + 0.12);
  }

  whir(pos, dur = 0.6, vol = 0.3, pitch = 1) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 3, reverb: 0.35 });
    const o = this._osc('sawtooth', 70 * pitch);
    o.frequency.linearRampToValueAtTime(110 * pitch, t + dur * 0.5);
    o.frequency.linearRampToValueAtTime(65 * pitch, t + dur);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.08);
    g.gain.setValueAtTime(vol, t + dur - 0.1);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  slide(pos, dur = 0.5, vol = 0.35) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 3, reverb: 0.4 });
    const n = this._noiseSrc(this.noiseBuf, 0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 4;
    f.frequency.setValueAtTime(500, t);
    f.frequency.linearRampToValueAtTime(900, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.05);
    g.gain.setValueAtTime(vol, t + dur - 0.05);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(out);
    n.start(t);
    n.stop(t + dur + 0.05);
    this.clunk(pos, vol * 0.8, 1.3);
  }

  rattle(pos, dur = 1, vol = 0.35) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 3, reverb: 0.4 });
    const hits = Math.round(dur * 22);
    for (let i = 0; i < hits; i++) {
      const tt = t + (i / hits) * dur + Math.random() * 0.01;
      const n = this._noiseSrc();
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1400 + Math.random() * 1600;
      f.Q.value = 5;
      const g = ctx.createGain();
      this._env(g, tt, 0.001, vol * (0.5 + 0.5 * (i / hits)), 0.03);
      n.connect(f).connect(g).connect(out);
      n.start(tt);
      n.stop(tt + 0.05);
    }
  }

  creak(pos, dur = 0.8, vol = 0.25) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 3, reverb: 0.45 });
    const o = this._osc('sawtooth', 160 + Math.random() * 60);
    o.frequency.linearRampToValueAtTime(110 + Math.random() * 50, t + dur);
    const lfo = this._osc('square', 28 + Math.random() * 12);
    const lg = ctx.createGain();
    lg.gain.value = 0.5;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 900;
    f.Q.value = 6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + dur * 0.3);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    const am = ctx.createGain();
    am.gain.value = 0.5;
    lfo.connect(lg).connect(am.gain);
    o.connect(f).connect(am).connect(g).connect(out);
    o.start(t);
    lfo.start(t);
    o.stop(t + dur + 0.05);
    lfo.stop(t + dur + 0.05);
  }

  buzzer(pos, dur = 0.4, vol = 0.25) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 4, reverb: 0.5 });
    const o = this._osc('square', 220);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.setValueAtTime(vol, t + dur - 0.02);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(out);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  beep(pos, freq = 880, dur = 0.12, vol = 0.18) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = pos ? this._spatial(pos, { ref: 4, reverb: 0.4 }) : this.ui;
    const o = this._osc('sine', freq);
    const g = ctx.createGain();
    this._env(g, t, 0.005, vol, dur);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // ------------------------------------------------------------ creature
  growl(pos, vol = 0.6, dur = 1.4) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 6, roll: 0.9, reverb: 0.6 });
    const base = 48 + Math.random() * 10;
    for (const det of [1, 1.51, 2.02]) {
      const o = this._osc('sawtooth', base * det);
      o.frequency.linearRampToValueAtTime(base * det * 0.8, t + dur);
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 380 * det;
      f.Q.value = 3;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol / det, t + 0.25);
      g.gain.linearRampToValueAtTime(vol * 0.6 / det, t + dur * 0.6);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      const lfo = this._osc('sine', 11 + Math.random() * 6);
      const lg = ctx.createGain();
      lg.gain.value = vol * 0.4 / det;
      lfo.connect(lg).connect(g.gain);
      o.connect(f).connect(g).connect(out);
      o.start(t);
      lfo.start(t);
      o.stop(t + dur + 0.05);
      lfo.stop(t + dur + 0.05);
    }
  }

  screech(pos, vol = 0.6) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 6, roll: 0.8, reverb: 0.7 });
    const o = this._osc('sawtooth', 420);
    o.frequency.exponentialRampToValueAtTime(1300, t + 0.35);
    o.frequency.exponentialRampToValueAtTime(700, t + 0.9);
    const o2 = this._osc('square', 433);
    o2.frequency.exponentialRampToValueAtTime(1180, t + 0.35);
    o2.frequency.exponentialRampToValueAtTime(640, t + 0.9);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    f.Q.value = 2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * 0.5, t + 0.08);
    g.gain.linearRampToValueAtTime(0.0001, t + 0.95);
    o.connect(f);
    o2.connect(f);
    f.connect(g).connect(out);
    o.start(t);
    o2.start(t);
    o.stop(t + 1);
    o2.stop(t + 1);
    this.growl(pos, vol * 0.6, 1.0);
  }

  shriek(pos) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 6, reverb: 0.7 });
    for (let i = 0; i < 3; i++) {
      const tt = t + i * 0.22;
      const o = this._osc('sawtooth', 900 - i * 120);
      o.frequency.exponentialRampToValueAtTime(300, tt + 0.5);
      const g = ctx.createGain();
      this._env(g, tt, 0.01, 0.22, 0.5);
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1400;
      o.connect(f).connect(g).connect(out);
      o.start(tt);
      o.stop(tt + 0.6);
    }
  }

  crunch(pos) {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const out = this._spatial(pos, { ref: 2, reverb: 0.4 });
    for (let i = 0; i < 6; i++) {
      const tt = t + i * 0.05;
      const n = this._noiseSrc();
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1800 - i * 200;
      const g = ctx.createGain();
      this._env(g, tt, 0.002, 0.5, 0.06);
      n.connect(f).connect(g).connect(out);
      n.start(tt);
      n.stop(tt + 0.09);
    }
    this.splash(pos, 1.4);
  }

  // ------------------------------------------------------------ ui
  ui_click() { this.beep(null, 620, 0.06, 0.12); }
  ui_select() { this.beep(null, 880, 0.05, 0.1); }
  ui_room() {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    for (const [f, d] of [[196, 0], [293.7, 0.12]]) {
      const o = this._osc('sine', f);
      const g = ctx.createGain();
      this._env(g, t + d, 0.01, 0.18, 1.4);
      o.connect(g).connect(this.ui);
      o.start(t + d);
      o.stop(t + d + 1.5);
    }
  }
  ui_pickup() { this.beep(null, 1040, 0.08, 0.12); setTimeout(() => this.beep(null, 1560, 0.1, 0.1), 70); }
  ui_fail() {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    for (const f of [55, 58.3, 82.4]) {
      const o = this._osc('sawtooth', f);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 400;
      const g = ctx.createGain();
      this._env(g, t, 0.05, 0.25, 2.5);
      o.connect(lp).connect(g).connect(this.ui);
      o.start(t);
      o.stop(t + 2.6);
    }
  }
  ui_escape() {
    if (!this._ok()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [220, 277.2, 329.6, 440].forEach((f, i) => {
      const o = this._osc('triangle', f);
      const g = ctx.createGain();
      this._env(g, t + i * 0.18, 0.02, 0.14, 2.4);
      o.connect(g).connect(this.ui);
      o.start(t + i * 0.18);
      o.stop(t + i * 0.18 + 2.5);
    });
  }

  // ------------------------------------------------------------ loops
  /** Continuous positional loop. kind: 'motor' | 'rumble' | 'sizzle' | 'hum' */
  loop(kind, pos, vol = 0.2) {
    if (!this.ctx) return null;
    const ctx = this.ctx;
    const out = this._spatial(pos, { ref: kind === 'rumble' ? 5 : 2.5, reverb: 0.3 });
    const g = ctx.createGain();
    g.gain.value = 0;
    g.connect(out);
    const nodes = [];
    if (kind === 'motor') {
      const o = this._osc('sawtooth', 55);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 320;
      o.connect(f).connect(g);
      const n = this._noiseSrc(this.brownBuf, 1);
      const nf = ctx.createBiquadFilter();
      nf.type = 'bandpass';
      nf.frequency.value = 700;
      const ng = ctx.createGain();
      ng.gain.value = 0.6;
      n.connect(nf).connect(ng).connect(g);
      nodes.push(o, n);
    } else if (kind === 'rumble') {
      const n = this._noiseSrc(this.brownBuf, 0.7);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 260;
      n.connect(f).connect(g);
      const o = this._osc('sine', 38);
      const og = ctx.createGain();
      og.gain.value = 0.5;
      o.connect(og).connect(g);
      nodes.push(n, o);
    } else if (kind === 'sizzle') {
      const n = this._noiseSrc();
      const f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.value = 3000;
      n.connect(f).connect(g);
      nodes.push(n);
    } else if (kind === 'hum') {
      for (const fr of [60, 120, 180]) {
        const o = this._osc('sine', fr);
        const og = ctx.createGain();
        og.gain.value = 1 / (fr / 60);
        o.connect(og).connect(g);
        nodes.push(o);
      }
    }
    for (const n of nodes) n.start();
    const handle = {
      kind,
      set: (v) => g.gain.setTargetAtTime(v * vol, ctx.currentTime, 0.1),
      pos: (p) => {
        if (out.positionX) {
          out.positionX.setTargetAtTime(p.x, ctx.currentTime, 0.05);
          out.positionY.setTargetAtTime(p.y, ctx.currentTime, 0.05);
          out.positionZ.setTargetAtTime(p.z, ctx.currentTime, 0.05);
        } else out.setPosition(p.x, p.y, p.z);
      },
      stop: () => {
        g.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
        setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch (e) { /* noop */ } }), 500);
        this.loops.delete(handle);
      },
    };
    this.loops.add(handle);
    handle.set(1);
    return handle;
  }

  stopAllLoops(kindFilter = null) {
    for (const l of [...this.loops]) if (!kindFilter || kindFilter(l)) l.stop();
  }

  // ------------------------------------------------------------ ambience + music
  _startAmbience() {
    const ctx = this.ctx;
    // room tone
    const n = this._noiseSrc(this.brownBuf, 0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 180;
    const g = ctx.createGain();
    g.gain.value = 0.35;
    n.connect(f).connect(g).connect(this.amb);
    n.start();
    // ventilation hiss
    const v = this._noiseSrc(this.noiseBuf, 0.3);
    const vf = ctx.createBiquadFilter();
    vf.type = 'bandpass';
    vf.frequency.value = 500;
    vf.Q.value = 0.6;
    const vg = ctx.createGain();
    vg.gain.value = 0.03;
    v.connect(vf).connect(vg).connect(this.amb);
    v.start();
    // fluorescent hum
    for (const fr of [120, 240]) {
      const o = this._osc('sine', fr);
      const og = ctx.createGain();
      og.gain.value = fr === 120 ? 0.012 : 0.005;
      o.connect(og).connect(this.amb);
      o.start();
    }
    // random drips in the distance
    const drip = () => {
      if (!this.ctx) return;
      if (this.ctx.state === 'running') {
        const a = Math.random() * Math.PI * 2;
        const p = this.listenerPos.clone().add(new THREE.Vector3(Math.cos(a) * 8, 1, Math.sin(a) * 8));
        const out = this._spatial(p, { ref: 3, reverb: 0.9, bus: this.amb });
        this._drop(out, this.ctx.currentTime, 0.2 + Math.random() * 0.2);
        if (Math.random() < 0.06) this.creak(p, 1.6, 0.06);
      }
      setTimeout(drip, 700 + Math.random() * 2600);
    };
    drip();
  }

  _startMusic() {
    const ctx = this.ctx;
    this.tensionGain = ctx.createGain();
    this.tensionGain.gain.value = 0.0;
    this.tensionGain.connect(this.music);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 300;
    this.tensionFilter = lp;
    lp.connect(this.tensionGain);
    for (const [f, d] of [[36.7, 0], [36.7, 0.4], [55, -0.3], [77.8, 0.2]]) {
      const o = this._osc('sawtooth', f);
      o.detune.value = d * 10;
      const g = ctx.createGain();
      g.gain.value = 0.06;
      o.connect(g).connect(lp);
      o.start();
    }
    // base drone always faintly present
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.05;
    this.droneGain.connect(this.music);
    const o = this._osc('sine', 41.2);
    o.connect(this.droneGain);
    o.start();
    const pulse = this._osc('sine', 0.25);
    const pg = ctx.createGain();
    pg.gain.value = 0.03;
    pulse.connect(pg).connect(this.droneGain.gain);
    pulse.start();
  }

  /** 0 = calm, 1 = creature closing in */
  setTension(v) {
    if (!this.ctx || !this.tensionGain) return;
    const t = this.ctx.currentTime;
    this.tensionGain.gain.setTargetAtTime(v * 0.9, t, 0.6);
    this.tensionFilter.frequency.setTargetAtTime(250 + v * 900, t, 0.6);
  }
}
