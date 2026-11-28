// First / third person camera with collision avoidance and smooth switching.
import * as THREE from 'three';
import { CONFIG } from './config.js';
import { damp, clamp } from './util.js';

const _eye = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _back = new THREE.Vector3();

export class CameraRig {
  constructor(game, camera) {
    this.game = game;
    this.camera = camera;
    this.mode = 'first';
    this.distance = 0;
    this.camera.rotation.order = 'YXZ';
    this.shake = 0;
    this.override = null; // {pos, look}
  }

  setMode(mode) { this.mode = mode; }
  toggle() { this.mode = this.mode === 'first' ? 'third' : 'first'; return this.mode; }

  update(dt) {
    const g = this.game;
    const p = g.player;
    const cfg = CONFIG.camera;
    if (this.override) {
      this.camera.position.lerp(this.override.pos, 1 - Math.exp(-4 * dt));
      this.camera.lookAt(this.override.look);
      return;
    }
    const target = this.mode === 'third' ? cfg.thirdPersonDistance : 0;
    this.distance = damp(this.distance, target, 1 / cfg.switchTime * 3, dt);
    if (Math.abs(this.distance - target) < 0.01) this.distance = target;
    const eyeH = p.state === 'water' ? CONFIG.player.eyeHeight - 0.05 : CONFIG.player.eyeHeight;
    _eye.set(p.pos.x, p.pos.y + eyeH, p.pos.z);
    const cp = Math.cos(p.pitch);
    _dir.set(-Math.sin(p.yaw) * cp, Math.sin(p.pitch), -Math.cos(p.yaw) * cp);
    if (this.distance > 0.02) {
      _eye.y += cfg.thirdPersonHeight * (this.distance / cfg.thirdPersonDistance);
      _back.copy(_dir).negate();
      let d = this.distance;
      const hit = g.physics.raycast(_eye, _back, d + 0.3, (c) => c.blocksCamera);
      if (hit) d = Math.max(0.2, hit.t - 0.3);
      this.camera.position.copy(_eye).addScaledVector(_back, d);
      const minY = g.water.level + 0.25;
      if (this.camera.position.y < minY) this.camera.position.y = minY;
      this.effectiveDistance = d;
    } else {
      this.camera.position.copy(_eye);
      this.effectiveDistance = 0;
    }
    this.camera.rotation.set(p.pitch, p.yaw, 0, 'YXZ');
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2);
      this.camera.rotation.x += (Math.random() - 0.5) * this.shake * 0.04;
      this.camera.rotation.y += (Math.random() - 0.5) * this.shake * 0.04;
    }
  }

  get firstPerson() { return (this.effectiveDistance ?? 0) < 0.6 && !this.override; }
}
