// Procedural canvas textures. No external image files are used.
import * as THREE from 'three';
import { mulberry32 } from './util.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function toTexture(c, { srgb = true, repeat = null } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  return t;
}

function speckle(ctx, w, h, rng, n, color, alphaMax, sizeMax) {
  for (let i = 0; i < n; i++) {
    ctx.globalAlpha = rng() * alphaMax;
    ctx.fillStyle = color;
    const s = 1 + rng() * sizeMax;
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
  ctx.globalAlpha = 1;
}

function streaks(ctx, w, h, rng, n, color, alpha, fromTop = true) {
  for (let i = 0; i < n; i++) {
    const x = rng() * w;
    const len = h * (0.15 + rng() * 0.6);
    const g = fromTop
      ? ctx.createLinearGradient(0, 0, 0, len)
      : ctx.createLinearGradient(0, h, 0, h - len);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha * (0.3 + rng() * 0.7);
    ctx.fillStyle = g;
    const wd = 2 + rng() * 10;
    if (fromTop) ctx.fillRect(x, 0, wd, len);
    else ctx.fillRect(x, h - len, wd, len);
  }
  ctx.globalAlpha = 1;
}

/** Ceramic wall tile (aged), world-scale texture covering 2m x 2m. */
export function tileTexture({ base = [206, 214, 205], grout = '#4f5b57', n = 8, seed = 3, grime = 1 } = {}) {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = grout;
  ctx.fillRect(0, 0, S, S);
  const step = S / n;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const v = (rng() - 0.5) * 18;
      const dirty = rng() < 0.08 ? -40 : 0;
      const r = base[0] + v + dirty, g = base[1] + v + dirty, b = base[2] + v + dirty;
      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
      // glaze highlight
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x * step + 3, y * step + 3, step - 8, 3);
    }
  }
  speckle(ctx, S, S, rng, 900 * grime, '#2a2a22', 0.25, 3);
  streaks(ctx, S, S, rng, 14 * grime, 'rgba(60,50,30,0.9)', 0.35, true);
  streaks(ctx, S, S, rng, 10 * grime, 'rgba(30,45,35,1)', 0.45, false);
  return toTexture(c);
}

export function checkerTexture({ a = '#c9cbc4', b = '#1b1d1d', n = 8, seed = 5 } = {}) {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  const step = S / n;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      ctx.fillStyle = (x + y) % 2 ? a : b;
      ctx.fillRect(x * step, y * step, step, step);
      if (rng() < 0.06) {
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.fillRect(x * step, y * step, step, step);
      }
    }
  speckle(ctx, S, S, rng, 1500, '#000', 0.3, 3);
  streaks(ctx, S, S, rng, 12, 'rgba(50,40,20,1)', 0.3, true);
  return toTexture(c);
}

/** Diamond tread plate: returns {map, bump}. 1 texture = 1m. */
export function diamondPlate({ seed = 7, tint = [74, 78, 80] } = {}) {
  const S = 256;
  const c = makeCanvas(S, S);
  const b = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const bx = b.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = `rgb(${tint[0]},${tint[1]},${tint[2]})`;
  ctx.fillRect(0, 0, S, S);
  bx.fillStyle = '#000';
  bx.fillRect(0, 0, S, S);
  const step = S / 8;
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      const cx = x * step + step / 2;
      const cy = y * step + step / 2;
      const rot = (x + y) % 2 ? Math.PI / 4 : -Math.PI / 4;
      for (const ctx2 of [ctx, bx]) {
        ctx2.save();
        ctx2.translate(cx, cy);
        ctx2.rotate(rot);
        ctx2.fillStyle = ctx2 === ctx ? 'rgba(150,155,160,0.55)' : '#fff';
        ctx2.beginPath();
        ctx2.ellipse(0, 0, step * 0.42, step * 0.11, 0, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.restore();
      }
    }
  speckle(ctx, S, S, rng, 1400, '#1a120a', 0.35, 3);
  speckle(ctx, S, S, rng, 300, '#7a4a22', 0.35, 4);
  return { map: toTexture(c), bump: toTexture(b, { srgb: false }) };
}

export function hazardTexture({ seed = 9 } = {}) {
  const S = 256;
  const c = makeCanvas(S, S / 4);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = '#161514';
  ctx.fillRect(0, 0, S, S / 4);
  ctx.fillStyle = '#d9a514';
  for (let i = -2; i < 10; i++) {
    ctx.beginPath();
    const x = i * 32;
    ctx.moveTo(x, S / 4);
    ctx.lineTo(x + 16, S / 4);
    ctx.lineTo(x + 16 + 64, 0);
    ctx.lineTo(x + 64, 0);
    ctx.closePath();
    ctx.fill();
  }
  speckle(ctx, S, S / 4, rng, 700, '#2b1a0b', 0.5, 3);
  return toTexture(c);
}

export function rustTexture({ seed = 11, base = [92, 40, 28], dark = 0.5 } = {}) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = `rgb(${base.join(',')})`;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) {
    const r = 4 + rng() * 26;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    const tone = rng();
    const col = tone < 0.4 ? '140,70,35' : tone < 0.75 ? '40,20,14' : '110,90,70';
    g.addColorStop(0, `rgba(${col},${0.35 + rng() * 0.3})`);
    g.addColorStop(1, `rgba(${col},0)`);
    ctx.save();
    ctx.translate(rng() * S, rng() * S);
    ctx.fillStyle = g;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }
  speckle(ctx, S, S, rng, 2000, '#120806', 0.4 * dark + 0.1, 2);
  streaks(ctx, S, S, rng, 18, 'rgba(20,8,5,1)', 0.5, true);
  return toTexture(c);
}

export function beltTexture() {
  const W = 128, H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const rng = mulberry32(13);
  ctx.fillStyle = '#17181a';
  ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 8) {
    ctx.fillStyle = y % 16 ? '#1d1f22' : '#121314';
    ctx.fillRect(0, y, W, 4);
  }
  // faint direction chevrons (pointing toward -v)
  ctx.strokeStyle = 'rgba(120,120,110,0.35)';
  ctx.lineWidth = 6;
  for (let y = 40; y < H; y += 128) {
    ctx.beginPath();
    ctx.moveTo(24, y + 26);
    ctx.lineTo(W / 2, y);
    ctx.lineTo(W - 24, y + 26);
    ctx.stroke();
  }
  speckle(ctx, W, H, rng, 400, '#555', 0.25, 2);
  return toTexture(c);
}

export function concreteTexture({ seed = 17, base = 70 } = {}) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = `rgb(${base},${base + 2},${base})`;
  ctx.fillRect(0, 0, S, S);
  speckle(ctx, S, S, rng, 5000, '#000', 0.18, 2);
  speckle(ctx, S, S, rng, 2500, '#fff', 0.06, 2);
  streaks(ctx, S, S, rng, 20, 'rgba(20,30,20,1)', 0.35, false);
  return toTexture(c);
}

export function enamelTexture() {
  // Freezer body: white enamel with a red band and an original snowflake glyph.
  const W = 512, H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const rng = mulberry32(19);
  ctx.fillStyle = '#d9dcd8';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#9b1d1d';
  ctx.fillRect(0, 26, W, 14);
  ctx.strokeStyle = '#9b1d1d';
  ctx.lineWidth = 6;
  const cx = W / 2, cy = 150;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 46, cy + Math.sin(a) * 46);
    ctx.stroke();
    ctx.beginPath();
    const mx = cx + Math.cos(a) * 28, my = cy + Math.sin(a) * 28;
    ctx.moveTo(mx + Math.cos(a + 0.9) * 14, my + Math.sin(a + 0.9) * 14);
    ctx.lineTo(mx, my);
    ctx.lineTo(mx + Math.cos(a - 0.9) * 14, my + Math.sin(a - 0.9) * 14);
    ctx.stroke();
  }
  speckle(ctx, W, H, rng, 1500, '#3a2a1a', 0.35, 3);
  streaks(ctx, W, H, rng, 30, 'rgba(110,60,20,1)', 0.35, true);
  streaks(ctx, W, H, rng, 20, 'rgba(40,50,40,1)', 0.5, false);
  return toTexture(c);
}

export function crateTexture({ color = '#2b5d86', seed = 23 } = {}) {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let y = 16; y < S; y += 22) ctx.fillRect(10, y, S - 20, 8);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, S - 8, S - 8);
  speckle(ctx, S, S, rng, 500, '#000', 0.3, 2);
  return toTexture(c);
}

export function cardboardTexture() {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(29);
  ctx.fillStyle = '#8a6a43';
  ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = '#c9b58a';
  ctx.fillRect(0, S / 2 - 6, S, 12);
  speckle(ctx, S, S, rng, 600, '#3a2a14', 0.3, 3);
  return toTexture(c);
}

export function canLabelTexture() {
  const W = 256, H = 64;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const cols = ['#8b2a1f', '#2f5a3a', '#b1832c', '#3a4f7a', '#a4441f', '#6d6d62'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = cols[i];
    ctx.fillRect((i * W) / 4, 0, W / 4, H);
    ctx.fillStyle = 'rgba(255,240,210,0.55)';
    ctx.fillRect((i * W) / 4 + 10, H / 2 - 9, W / 4 - 20, 18);
  }
  speckle(ctx, W, H, mulberry32(31), 600, '#2a1a0a', 0.4, 3);
  return toTexture(c);
}

/** Signs / labels. Returns a CanvasTexture. */
export function signTexture(text, {
  w = 512, h = 128, bg = '#1a0c0c', fg = '#e9e2d6', border = '#8a1c1c', font = '700 72px Oswald, "Arial Narrow", Arial, sans-serif',
  icon = null, align = 'center', grime = true, glow = null,
} = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rng = mulberry32(text.length * 97 + 5);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  }
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = 18;
  }
  ctx.fillStyle = fg;
  let x = align === 'center' ? w / 2 : 40;
  if (icon === 'arrowUp') {
    drawArrow(ctx, 70, h / 2, fg, -Math.PI / 2);
    drawArrow(ctx, w - 70, h / 2, fg, -Math.PI / 2);
  } else if (icon === 'arrowRight') {
    drawArrow(ctx, w - 60, h / 2, fg, 0);
    x -= 30;
  }
  ctx.fillText(text, x, h / 2 + 4);
  ctx.shadowBlur = 0;
  if (grime) {
    speckle(ctx, w, h, rng, 900, '#000', 0.5, 3);
    streaks(ctx, w, h, rng, 10, 'rgba(60,30,10,1)', 0.4, true);
  }
  return toTexture(c);
}

function drawArrow(ctx, x, y, col, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(28, 0);
  ctx.lineTo(4, -22);
  ctx.lineTo(4, -9);
  ctx.lineTo(-26, -9);
  ctx.lineTo(-26, 9);
  ctx.lineTo(4, 9);
  ctx.lineTo(4, 22);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, inner.replace(/[\d.]+\)$/, '0.45)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return toTexture(c);
}

export function beamTexture() {
  const W = 64, H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const g2 = ctx.createLinearGradient(0, 0, W, 0);
  g2.addColorStop(0, 'rgba(0,0,0,1)');
  g2.addColorStop(0.5, 'rgba(0,0,0,0)');
  g2.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);
  return toTexture(c);
}

export function fleshTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(37);
  ctx.fillStyle = '#5e1612';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 160; i++) {
    ctx.strokeStyle = `rgba(${150 + rng() * 60},${30 + rng() * 30},${30},${0.25 + rng() * 0.3})`;
    ctx.lineWidth = 1 + rng() * 3;
    ctx.beginPath();
    let x = rng() * S, y = rng() * S;
    ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      x += (rng() - 0.5) * 50;
      y += (rng() - 0.5) * 50;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  speckle(ctx, S, S, rng, 1500, '#200505', 0.5, 3);
  return toTexture(c);
}
