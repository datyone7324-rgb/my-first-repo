export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export function mulberry32(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function angleDiff(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  return d;
}

/**
 * Piecewise phase cycle. segs: [{name, d, a, b, ease}] (ease defaults to smooth).
 * Returns {v, name, u (0..1 inside segment), i}.
 */
export function cycle(t, segs) {
  let total = 0;
  for (const s of segs) total += s.d;
  let u = ((t % total) + total) % total;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (u < s.d || i === segs.length - 1) {
      const f = clamp(u / s.d, 0, 1);
      const e = s.ease === 'linear' ? f : s.ease === 'in' ? f * f : s.ease === 'out' ? 1 - (1 - f) * (1 - f) : smooth(f);
      return { v: lerp(s.a, s.b, e), name: s.name, u: f, i };
    }
    u -= s.d;
  }
  return { v: segs[0].a, name: segs[0].name, u: 0, i: 0 };
}

export function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const cs = Math.floor((sec * 100) % 100);
  return `${m}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export function store(key, value) {
  try {
    if (value === undefined) return JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    return null;
  }
  return value;
}
