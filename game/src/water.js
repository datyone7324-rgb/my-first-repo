// Water surface shader with gameplay ripples, plus pooled splash particles.
import * as THREE from 'three';
import { CONFIG } from './config.js';

const MAX_LIGHTS = 8;
const MAX_LAMPS = 12;

const vert = /* glsl */ `
varying vec3 vWorld;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const frag = /* glsl */ `
#define RIPPLES ${CONFIG.water.rippleSlots}
#define LIGHTS ${MAX_LIGHTS}
#define LAMPS ${MAX_LAMPS}
uniform float uTime;
uniform vec4 uRipples[RIPPLES];
uniform vec3 uLightPos[LIGHTS];
uniform vec3 uLightCol[LIGHTS];
uniform vec3 uLampPos[LAMPS];
uniform vec3 uLampCol[LAMPS];
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uDetail;
varying vec3 vWorld;

void main(){
  vec2 p = vWorld.xz;
  // calm base motion: a few slow, low sine waves
  vec2 g = vec2(0.0);
  g.x += 0.018 * cos(p.x * 1.7 + uTime * 0.8) + 0.012 * cos((p.x + p.y) * 2.9 - uTime * 1.1);
  g.y += 0.018 * cos(p.y * 1.5 - uTime * 0.7) + 0.012 * cos((p.x - p.y) * 3.3 + uTime * 0.9);
  g += uDetail * 0.008 * vec2(cos(p.y * 9.0 + uTime * 2.0), cos(p.x * 8.0 - uTime * 2.3));
  float foam = 0.0;
  for (int i = 0; i < RIPPLES; i++) {
    vec4 r = uRipples[i];
    if (r.w <= 0.0) continue;
    float age = uTime - r.z;
    if (age < 0.0 || age > 5.0) continue;
    vec2 d = p - r.xy;
    float dist = length(d) + 1e-4;
    float front = age * 2.1 + 0.15;
    float x = dist - front;
    float width = 0.9 + age * 0.35;
    float env = r.w * exp(-age * 0.9) * exp(-(x * x) / (width * width));
    float ph = x * 6.5;
    float slope = env * cos(ph) * 0.55;
    g += (d / dist) * slope;
    foam += env * max(0.0, sin(ph)) * smoothstep(0.0, 0.5, age + 0.1) * 0.9;
    // centre churn right after impact
    float core = r.w * exp(-age * 3.0) * exp(-dist * dist * 2.0);
    foam += core * 1.4;
  }
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 toCam = cameraPosition - vWorld;
  float camDist = length(toCam);
  vec3 v = toCam / camDist;
  float ndv = max(dot(n, v), 0.0);
  float fres = 0.03 + 0.97 * pow(1.0 - ndv, 5.0);

  vec3 col = mix(uDeep, uShallow, 0.35 + 0.25 * (1.0 - ndv));
  vec3 spec = vec3(0.0);
  vec3 glow = vec3(0.0);
  for (int i = 0; i < LIGHTS; i++) {
    vec3 L = uLightPos[i] - vWorld;
    float dl = length(L);
    L /= dl;
    vec3 h = normalize(L + v);
    float nh = max(dot(n, h), 0.0);
    float att = 1.0 / (1.0 + dl * dl * 0.012);
    spec += uLightCol[i] * (pow(nh, 420.0) * 9.0 + pow(nh, 60.0) * 0.12) * att;
    glow += uLightCol[i] * att * 0.02 * max(dot(n, L), 0.0);
  }
  // emissive lamps: reflection-only streaks
  vec3 rv = reflect(-v, n);
  for (int i = 0; i < LAMPS; i++) {
    vec3 L = uLampPos[i] - vWorld;
    float dl = length(L);
    L /= dl;
    float rl = max(dot(rv, L), 0.0);
    float att = 1.0 / (1.0 + dl * dl * 0.03);
    spec += uLampCol[i] * (pow(rl, 900.0) * 14.0 + pow(rl, 90.0) * 0.6) * att;
  }
  vec3 refl = uSky + spec;
  col = mix(col + glow, refl, fres) + spec * 0.55;
  col += foam * vec3(0.55, 0.75, 0.72) * 0.5;
  float alpha = clamp(mix(0.8, 0.97, fres) + foam * 0.2, 0.0, 1.0);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Water {
  constructor(scene, { minX, maxX, minZ, maxZ, level = CONFIG.water.level }) {
    this.level = level;
    this.time = 0;
    const N = CONFIG.water.rippleSlots;
    this.ripples = Array.from({ length: N }, () => new THREE.Vector4(0, 0, -100, 0));
    this.slot = 0;
    const lightPos = Array.from({ length: MAX_LIGHTS }, () => new THREE.Vector3(0, -100, 0));
    const lightCol = Array.from({ length: MAX_LIGHTS }, () => new THREE.Vector3(0, 0, 0));
    this.uniforms = {
      uTime: { value: 0 },
      uRipples: { value: this.ripples },
      uLightPos: { value: lightPos },
      uLightCol: { value: lightCol },
      uLampPos: { value: Array.from({ length: MAX_LAMPS }, () => new THREE.Vector3(0, -100, 0)) },
      uLampCol: { value: Array.from({ length: MAX_LAMPS }, () => new THREE.Vector3()) },
      uDeep: { value: new THREE.Color(0x011112) },
      uShallow: { value: new THREE.Color(0x07302f) },
      uSky: { value: new THREE.Color(0x061414) },
      uFogColor: { value: new THREE.Color(0x050c0d) },
      uFogDensity: { value: 0.035 },
      uDetail: { value: 1 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
    });
    const w = maxX - minX, d = maxZ - minZ;
    const geo = new THREE.PlaneGeometry(w, d, 1, 1);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.position.set((minX + maxX) / 2, level, (minZ + maxZ) / 2);
    this.mesh.renderOrder = 2;
    scene.add(this.mesh);

    this.splashes = new SplashParticles(scene);
  }

  setFog(color, density) {
    this.uniforms.uFogColor.value.copy(color);
    this.uniforms.uFogDensity.value = density;
  }

  setLights(lights) {
    const pos = this.uniforms.uLightPos.value;
    const col = this.uniforms.uLightCol.value;
    for (let i = 0; i < MAX_LIGHTS; i++) {
      const l = lights[i];
      if (l && l.visible && l.intensity > 0) {
        l.getWorldPosition(pos[i]);
        const k = Math.min(l.intensity, 60) / 20;
        col[i].set(l.color.r * k, l.color.g * k, l.color.b * k);
      } else {
        pos[i].set(0, -100, 0);
        col[i].set(0, 0, 0);
      }
    }
  }

  setLamps(lamps) {
    const pos = this.uniforms.uLampPos.value, col = this.uniforms.uLampCol.value;
    for (let i = 0; i < MAX_LAMPS; i++) {
      const l = lamps[i];
      if (l) { pos[i].copy(l.pos); col[i].set(l.color.r, l.color.g, l.color.b); }
      else { pos[i].set(0, -100, 0); col[i].set(0, 0, 0); }
    }
  }

  addRipple(x, z, strength) {
    const r = this.ripples[this.slot];
    r.set(x, z, this.time, Math.min(strength, 2));
    this.slot = (this.slot + 1) % this.ripples.length;
  }

  /** Visual splash at a point; size 0.2 (pebble) .. 1.5 (big fall) */
  splash(pos, size) {
    this.addRipple(pos.x, pos.z, 0.35 + size * 0.55);
    if (size > 0.7) {
      // secondary ring a bit later
      const r = this.ripples[this.slot];
      r.set(pos.x, pos.z, this.time + 0.25, 0.3 + size * 0.3);
      this.slot = (this.slot + 1) % this.ripples.length;
    }
    this.splashes.burst(pos.x, this.level, pos.z, size);
  }

  update(dt) {
    this.time += dt;
    this.uniforms.uTime.value = this.time;
    this.splashes.update(dt);
  }

  isBelow(y) {
    return y < this.level;
  }
}

class SplashParticles {
  constructor(scene) {
    const N = 900;
    this.N = N;
    this.pos = new Float32Array(N * 3);
    this.vel = new Float32Array(N * 3);
    this.life = new Float32Array(N);
    this.maxLife = new Float32Array(N);
    this.size = new Float32Array(N);
    this.alpha = new Float32Array(N);
    this.next = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uScale: { value: 400 } },
      vertexShader: `
        attribute float aSize; attribute float aAlpha; varying float vA; uniform float uScale;
        void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = aSize * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `
        varying float vA;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
          float a = vA * smoothstep(0.25, 0.05, d);
          gl_FragColor = vec4(vec3(0.72, 0.88, 0.86), a); }`,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    scene.add(this.points);
    this.geo = geo;
    this.scaleUniform = mat.uniforms.uScale;
  }

  burst(x, y, z, size) {
    const count = Math.round(8 + size * 46);
    for (let k = 0; k < count; k++) {
      const i = this.next;
      this.next = (this.next + 1) % this.N;
      const a = Math.random() * Math.PI * 2;
      const crown = Math.random() < 0.6;
      const hs = crown ? (0.8 + Math.random() * 1.6) * (0.6 + size * 0.7) : Math.random() * 0.8;
      const vs = crown ? (1.5 + Math.random() * 2.5) * (0.6 + size * 0.8) : (3 + Math.random() * 4) * (0.5 + size * 0.7);
      this.pos[i * 3] = x + Math.cos(a) * 0.1 * size;
      this.pos[i * 3 + 1] = y + 0.02;
      this.pos[i * 3 + 2] = z + Math.sin(a) * 0.1 * size;
      this.vel[i * 3] = Math.cos(a) * hs;
      this.vel[i * 3 + 1] = vs;
      this.vel[i * 3 + 2] = Math.sin(a) * hs;
      const l = 0.5 + Math.random() * 0.7;
      this.life[i] = l;
      this.maxLife[i] = l;
      this.size[i] = 0.025 + Math.random() * 0.05 * (0.6 + size * 0.5);
    }
  }

  update(dt) {
    const p = this.pos, v = this.vel;
    for (let i = 0; i < this.N; i++) {
      if (this.life[i] <= 0) {
        this.alpha[i] = 0;
        continue;
      }
      this.life[i] -= dt;
      v[i * 3 + 1] -= 14 * dt;
      p[i * 3] += v[i * 3] * dt;
      p[i * 3 + 1] += v[i * 3 + 1] * dt;
      p[i * 3 + 2] += v[i * 3 + 2] * dt;
      if (p[i * 3 + 1] < CONFIG.water.level) this.life[i] = 0;
      this.alpha[i] = Math.max(0, this.life[i] / this.maxLife[i]) * 0.85;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }

  setViewportHeight(h) {
    this.scaleUniform.value = h * 0.9;
  }
}
