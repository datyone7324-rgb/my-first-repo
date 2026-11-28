// Shared materials and geometry helpers (world-scale UV boxes, platform kits).
import * as THREE from 'three';
import * as T from './textures.js';

const geoCache = new Map();

/**
 * Box geometry whose UVs are in world units / texScale, so textures keep a
 * consistent scale no matter the box size.
 */
export function boxGeo(w, h, d, texScale = 1) {
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}|${texScale}`;
  let g = geoCache.get(key);
  if (g) return g;
  g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  // faces: +x, -x, +y, -y, +z, -z (4 verts each)
  const dims = [
    [d, h], [d, h], [w, d], [w, d], [w, h], [w, h],
  ];
  for (let f = 0; f < 6; f++) {
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, uv.getX(i) * dims[f][0] / texScale, uv.getY(i) * dims[f][1] / texScale);
    }
  }
  uv.needsUpdate = true;
  geoCache.set(key, g);
  return g;
}

let M = null;

export function getMaterials() {
  if (M) return M;
  const plate = T.diamondPlate();
  const plateRed = T.diamondPlate({ seed: 8, tint: [70, 62, 60] });
  const hazard = T.hazardTexture();
  const rust = T.rustTexture();
  const rustDark = T.rustTexture({ seed: 12, base: [48, 26, 22], dark: 1 });
  const wall = T.tileTexture({ base: [196, 206, 196], seed: 3 });
  const wallTeal = T.tileTexture({ base: [120, 168, 160], grout: '#2c3d3a', seed: 4 });
  const floorTile = T.tileTexture({ base: [150, 176, 170], grout: '#2b3a38', seed: 6, grime: 0.6 });
  const checker = T.checkerTexture();
  const belt = T.beltTexture();
  const concrete = T.concreteTexture();
  const enamel = T.enamelTexture();
  const crateBlue = T.crateTexture({ color: '#2b5d86' });
  const crateGrey = T.crateTexture({ color: '#5a5f63', seed: 24 });
  const cardboard = T.cardboardTexture();
  const canLabel = T.canLabelTexture();
  const flesh = T.fleshTexture();
  const hullRust = T.rustTexture({ seed: 41, base: [104, 30, 22], dark: 0.8 });

  const std = (o) => new THREE.MeshStandardMaterial(o);

  M = {
    tex: { plate, hazard, rust, wall, belt, glow: T.glowTexture(), beam: T.beamTexture() },
    platformTop: std({ map: plate.map, bumpMap: plate.bump, bumpScale: 0.6, color: 0xb0b0b0, metalness: 0.65, roughness: 0.42 }),
    platformTopRed: std({ map: plateRed.map, bumpMap: plateRed.bump, bumpScale: 0.6, color: 0xb59a96, metalness: 0.6, roughness: 0.45 }),
    hazard: std({ map: hazard, metalness: 0.35, roughness: 0.55 }),
    rust: std({ map: rust, metalness: 0.55, roughness: 0.6 }),
    rustDark: std({ map: rustDark, metalness: 0.5, roughness: 0.7 }),
    steel: std({ color: 0x8a9294, metalness: 0.8, roughness: 0.35 }),
    darkSteel: std({ color: 0x2a2e30, metalness: 0.7, roughness: 0.5 }),
    redPaint: std({ color: 0x7c1712, metalness: 0.4, roughness: 0.5, map: rust }),
    yellowPaint: std({ color: 0xc8951c, metalness: 0.3, roughness: 0.55 }),
    wall: std({ map: wall, roughness: 0.35, metalness: 0.05 }),
    wallTeal: std({ map: wallTeal, roughness: 0.3, metalness: 0.05 }),
    floorTile: std({ map: floorTile, roughness: 0.6, color: 0x7d8f8b }),
    ceiling: std({ map: checker, roughness: 0.8, color: 0x6a6a6a }),
    concrete: std({ map: concrete, roughness: 0.9 }),
    belt: std({ map: belt, roughness: 0.85, metalness: 0.1 }),
    counter: std({ color: 0xbfc3bd, roughness: 0.5, metalness: 0.2, map: concrete }),
    counterDark: std({ color: 0x3a3d40, roughness: 0.6, metalness: 0.3 }),
    enamel: std({ map: enamel, roughness: 0.32, metalness: 0.05 }),
    enamelPlain: std({ color: 0xcfd2cd, roughness: 0.35, metalness: 0.1, map: concrete }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x5c7c80, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.45, envMapIntensity: 1 }),
    frostGlass: std({ color: 0x9fb6b8, roughness: 0.25, metalness: 0.2, transparent: true, opacity: 0.7 }),
    crateBlue: std({ map: crateBlue, roughness: 0.55 }),
    crateGrey: std({ map: crateGrey, roughness: 0.55 }),
    cardboard: std({ map: cardboard, roughness: 0.85 }),
    can: std({ map: canLabel, roughness: 0.4, metalness: 0.5 }),
    rubber: std({ color: 0x111111, roughness: 0.9 }),
    tileLit: std({ color: 0xd8e2e0, roughness: 0.25, metalness: 0.1, emissive: 0x000000 }),
    lampRed: std({ color: 0xff3020, emissive: 0xff2010, emissiveIntensity: 3.2 }),
    lampAmber: std({ color: 0xffa030, emissive: 0xff8a10, emissiveIntensity: 3.0 }),
    lampTeal: std({ color: 0xb8fff4, emissive: 0x7ff5e6, emissiveIntensity: 2.6 }),
    lampWhite: std({ color: 0xffffff, emissive: 0xfff1dc, emissiveIntensity: 2.4 }),
    cage: std({ color: 0x3a1a12, metalness: 0.7, roughness: 0.5 }),
    hullRust: std({ map: hullRust, metalness: 0.15, roughness: 0.42, color: 0xd8b8b0, emissive: 0x2a0805, emissiveMap: hullRust, emissiveIntensity: 0.9 }),
    hullDark: std({ map: rustDark, metalness: 0.2, roughness: 0.35, color: 0x8a7470 }),
    legSkin: std({ color: 0x2a201e, roughness: 0.25, metalness: 0.1 }),
    flesh: std({ map: flesh, roughness: 0.3, metalness: 0.05, emissive: 0x6a0a06, emissiveMap: flesh, emissiveIntensity: 1.2 }),
    tooth: std({ color: 0xe6dcc0, roughness: 0.35, metalness: 0.0 }),
    eyeRed: std({ color: 0xff2a1a, emissive: 0xff1a0a, emissiveIntensity: 4 }),
    headlamp: std({ color: 0xfff1c8, emissive: 0xffd890, emissiveIntensity: 6 }),
    pickupGlow: new THREE.SpriteMaterial({ map: null, color: 0x9ff8ec, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }),
    playerJacket: std({ color: 0x4f6650, roughness: 0.75 }),
    playerJeans: std({ color: 0x3a5078, roughness: 0.8 }),
    playerSkin: std({ color: 0xc89878, roughness: 0.7 }),
    playerGlove: std({ color: 0x4a3c32, roughness: 0.75 }),
    playerBoot: std({ color: 0x1b1714, roughness: 0.8 }),
    pebble: std({ color: 0x7a7a74, roughness: 0.9 }),
    flare: std({ color: 0xb1170f, roughness: 0.5, emissive: 0x200000 }),
    flareLit: std({ color: 0xff5030, emissive: 0xff2a10, emissiveIntensity: 5 }),
    flashlight: std({ color: 0x2b2f33, metalness: 0.8, roughness: 0.35 }),
    lens: std({ color: 0xfff6dd, emissive: 0xfff0c0, emissiveIntensity: 0.5 }),
  };
  M.pickupGlow.map = M.tex.glow;
  return M;
}

/** A standard walkable platform: diamond-plate top + hazard-striped sides. */
export function platformMesh(w, h, d, { red = false } = {}) {
  const m = getMaterials();
  const geo = boxGeo(w, h, d, 1);
  const top = red ? m.platformTopRed : m.platformTop;
  const mesh = new THREE.Mesh(geo, [m.hazard, m.hazard, top, m.darkSteel, m.hazard, m.hazard]);
  return mesh;
}

export function mesh(geo, mat) {
  return new THREE.Mesh(geo, mat);
}

const cylCache = new Map();
export function cylGeo(rt, rb, h, seg = 12) {
  const key = `${rt}|${rb}|${h}|${seg}`;
  let g = cylCache.get(key);
  if (!g) {
    g = new THREE.CylinderGeometry(rt, rb, h, seg);
    cylCache.set(key, g);
  }
  return g;
}

/** Red caged emergency lamp on a short post (decorative, emissive). */
export function cagedLamp(color = 'red') {
  const m = getMaterials();
  const g = new THREE.Group();
  const post = new THREE.Mesh(cylGeo(0.035, 0.035, 0.5, 6), m.rust);
  post.position.y = 0.25;
  g.add(post);
  const bulb = new THREE.Mesh(cylGeo(0.09, 0.09, 0.22, 10), color === 'red' ? m.lampRed : m.lampAmber);
  bulb.position.y = 0.6;
  g.add(bulb);
  const cap = new THREE.Mesh(cylGeo(0.11, 0.11, 0.05, 10), m.cage);
  cap.position.y = 0.73;
  g.add(cap);
  const base = cap.clone();
  base.position.y = 0.48;
  g.add(base);
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(boxGeo(0.015, 0.24, 0.015), m.cage);
    const a = (i / 4) * Math.PI * 2;
    bar.position.set(Math.cos(a) * 0.105, 0.6, Math.sin(a) * 0.105);
    g.add(bar);
  }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: m.tex.glow, color: color === 'red' ? 0xff3018 : 0xffa030, transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  glow.scale.set(0.9, 0.9, 0.9);
  glow.position.y = 0.6;
  g.add(glow);
  return g;
}

/** Simple pipe railing segment between two points (local XZ, at given base y). */
export function railing(x1, z1, x2, z2, y, { posts = true } = {}) {
  const m = getMaterials();
  const g = new THREE.Group();
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const ang = Math.atan2(dx, dz);
  for (const hy of [0.55, 1.0]) {
    const bar = new THREE.Mesh(cylGeo(0.035, 0.035, len, 8), m.redPaint);
    bar.rotation.x = Math.PI / 2;
    const holder = new THREE.Group();
    holder.add(bar);
    holder.position.set((x1 + x2) / 2, y + hy, (z1 + z2) / 2);
    holder.rotation.y = ang;
    g.add(holder);
  }
  if (posts) {
    const n = Math.max(2, Math.round(len / 1.5) + 1);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const p = new THREE.Mesh(cylGeo(0.04, 0.04, 1.0, 8), m.redPaint);
      p.position.set(x1 + dx * t, y + 0.5, z1 + dz * t);
      g.add(p);
    }
  }
  return g;
}
