// DOM user interface: menus, HUD, pause, failure and results screens.
import { SLOTS } from './items.js';
import { fmtTime } from './util.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const ICONS = {
  pebble: '<svg viewBox="0 0 48 48"><path d="M10 30c0-6 6-10 12-10s9 3 9 8-5 9-11 9-10-2-10-7z"/><path d="M28 22c1-4 5-6 8-5s5 4 4 7-4 5-7 4"/><path d="M33 33c2-1 5 0 5 2s-2 4-4 4-3-1-3-3"/></svg>',
  flashlight: '<svg viewBox="0 0 48 48"><path d="M8 30l14-14 10 10-14 14z"/><path d="M22 16l4-8 14 14-8 4"/><path d="M38 8l4-4M42 14l4-1M34 4l1-4"/><path d="M13 31l4 4"/></svg>',
  flare: '<svg viewBox="0 0 48 48"><path d="M14 38L32 14"/><path d="M11 41l6-6 3 3-6 6z"/><path d="M32 14l4-4"/><path d="M38 4c2 3 4 4 2 7s-5 2-6 0 1-4 4-7z"/></svg>',
  can: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="12" rx="11" ry="4"/><path d="M13 12v24c0 2 5 4 11 4s11-2 11-4V12"/><path d="M13 20c0 2 5 4 11 4s11-2 11-4"/><path d="M13 30c0 2 5 4 11 4s11-2 11-4"/></svg>',
};

export class UI {
  constructor(game) {
    this.game = game;
    this.toastTimer = null;
    this.bannerTimer = null;
    this._bind();
    this._buildInventory();
  }

  _bind() {
    const g = this.game;
    const click = (sel, fn) => $(sel).addEventListener('click', (e) => {
      e.preventDefault();
      g.audio.init();
      g.audio.ui_click();
      fn(e);
    });
    click('#btn-play', () => this.show('party'));
    click('#btn-settings', () => this.openSettings('menu'));
    click('#btn-controls', () => this.show('controls'));
    click('#controls-back', () => this.show('menu'));
    click('#party-back', () => this.show('menu'));
    click('#party-start', () => g.startRun(this.selectedDifficulty()));
    click('#pause-resume', () => g.resume());
    click('#pause-retry', () => g.retryRoom());
    click('#pause-restart', () => g.restartRun());
    click('#pause-settings', () => this.openSettings('pause'));
    click('#pause-lobby', () => g.toLobby());
    click('#fail-retry', () => g.retryRoom());
    click('#fail-restart', () => g.restartRun());
    click('#fail-lobby', () => g.toLobby());
    click('#res-replay', () => g.restartRun());
    click('#res-lobby', () => g.toLobby());
    click('#settings-back', () => this.closeSettings());
    click('#hud-gear', () => g.pause());
    click('#t-pause', () => g.pause());

    $$('.opt-group').forEach((grp) => {
      grp.addEventListener('click', (e) => {
        const b = e.target.closest('.opt');
        if (!b || b.disabled) return;
        g.audio.init();
        g.audio.ui_select();
        grp.querySelectorAll('.opt').forEach((o) => o.classList.toggle('sel', o === b));
      });
    });

    // settings inputs
    const s = g.settings;
    const bindRange = (id, key, fmt) => {
      const el = $(id);
      const out = el.parentElement.querySelector('output');
      el.value = s[key];
      out.textContent = fmt(s[key]);
      el.addEventListener('input', () => {
        g.applySetting(key, parseFloat(el.value));
        out.textContent = fmt(parseFloat(el.value));
      });
    };
    const pct = (v) => `${Math.round(v * 100)}%`;
    bindRange('#set-sens', 'sensitivity', (v) => v.toFixed(2));
    bindRange('#set-fov', 'fov', (v) => `${Math.round(v)}°`);
    bindRange('#set-master', 'master', pct);
    bindRange('#set-sfx', 'sfx', pct);
    bindRange('#set-amb', 'ambience', pct);
    bindRange('#set-music', 'music', pct);
    const inv = $('#set-invert');
    inv.checked = s.invertY;
    inv.addEventListener('change', () => g.applySetting('invertY', inv.checked));
    const segBind = (sel, key) => {
      const grp = $(sel);
      grp.querySelectorAll('.opt').forEach((o) => o.classList.toggle('sel', o.dataset.v === s[key]));
      grp.addEventListener('click', (e) => {
        const b = e.target.closest('.opt');
        if (!b) return;
        g.applySetting(key, b.dataset.v);
      });
    };
    segBind('#set-quality', 'quality');
    segBind('#set-camera', 'cameraMode');
  }

  selectedDifficulty() {
    const b = $('#opt-diff .opt.sel');
    return b ? b.dataset.v : 'normal';
  }

  show(id) {
    $$('.screen').forEach((el) => el.classList.toggle('on', el.id === id));
    document.body.dataset.screen = id;
    if (id === 'party') this._refreshBest();
  }

  showHUD(on) { $('#hud').classList.toggle('on', on); document.body.classList.toggle('playing', on); }

  openSettings(from) {
    this.settingsFrom = from;
    this.show('settings');
  }

  closeSettings() {
    this.show(this.settingsFrom === 'pause' ? 'pause' : 'menu');
  }

  syncCameraSetting(mode) {
    $$('#set-camera .opt').forEach((o) => o.classList.toggle('sel', o.dataset.v === mode));
  }

  _refreshBest() {
    const best = this.game.save.best || {};
    const el = $('#party-best');
    const parts = ['easy', 'normal'].filter((d) => best[d]).map((d) => `${d === 'easy' ? 'Easy' : 'Normal'} best: ${fmtTime(best[d])}`);
    el.textContent = parts.length ? parts.join('   ·   ') : 'No escapes recorded yet.';
    $('#party-coins').textContent = this.game.save.coins || 0;
  }

  // ------------------------------------------------------------ HUD
  _buildInventory() {
    const inv = $('#inventory');
    inv.innerHTML = '';
    SLOTS.forEach((s, i) => {
      const d = document.createElement('button');
      d.className = 'slot';
      d.dataset.i = i;
      d.innerHTML = `<span class="ico">${ICONS[s.id]}</span><span class="cnt"></span><span class="key">${s.key}</span>`;
      d.title = s.label;
      d.addEventListener('click', (e) => {
        e.preventDefault();
        this.game.items.select(i);
      });
      d.addEventListener('touchstart', (e) => {
        e.preventDefault();
        if (this.game.items.selected === i) this.game.items.use();
        else this.game.items.select(i);
      }, { passive: false });
      inv.appendChild(d);
    });
  }

  updateInventory() {
    const it = this.game.items;
    $$('#inventory .slot').forEach((el, i) => {
      const id = SLOTS[i].id;
      el.classList.toggle('sel', i === it.selected);
      const cnt = el.querySelector('.cnt');
      if (id === 'flashlight') {
        cnt.textContent = it.flashlightOn ? 'ON' : '';
        el.classList.toggle('empty', false);
      } else {
        cnt.textContent = it.counts[id];
        el.classList.toggle('empty', it.counts[id] <= 0);
      }
    });
    const cur = SLOTS[it.selected];
    $('#t-use').textContent = cur.id === 'flashlight' ? 'Light' : 'Throw';
  }

  setRoom(index, total, name, instruction, announce = true) {
    $('#room-title').textContent = `Room ${index + 1}: ${name}`;
    $('#room-instr').textContent = instruction;
    $('#room-count').textContent = `${index + 1} / ${total}`;
    if (announce) {
      const b = $('#room-banner');
      b.querySelector('.n').textContent = `Room ${index + 1} of ${total}`;
      b.querySelector('.t').textContent = name;
      b.classList.remove('on');
      void b.offsetWidth;
      b.classList.add('on');
      clearTimeout(this.bannerTimer);
      this.bannerTimer = setTimeout(() => b.classList.remove('on'), 2600);
    }
  }

  setTimer(sec) { $('#run-timer').textContent = fmtTime(sec); }

  setStamina(frac, sprinting) {
    const segs = $$('#stamina i');
    const n = segs.length;
    segs.forEach((s, i) => s.classList.toggle('on', frac * n > i + 0.05));
    $('#stamina').classList.toggle('active', sprinting);
  }

  setInteract(text) {
    const el = $('#interact');
    if (text) {
      el.querySelector('.lbl').textContent = text;
      el.classList.add('on');
    } else el.classList.remove('on');
    $('#t-interact').classList.toggle('on', !!text);
  }

  setAlert(level) {
    const logo = $('#hud-eye');
    logo.style.setProperty('--alert', level.toFixed(2));
    logo.classList.toggle('hunting', level > 0.55);
    $('#vignette').style.opacity = (level * 0.55).toFixed(2);
  }

  noisePulse(intensity, heard) {
    const el = $('#noise-ring');
    el.classList.remove('pulse', 'heard');
    void el.offsetWidth;
    el.style.setProperty('--s', Math.min(1.4, 0.4 + intensity).toFixed(2));
    el.classList.add('pulse');
    if (heard) el.classList.add('heard');
  }

  toast(text) {
    const el = $('#toast');
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove('on'), 1800);
  }

  flashDamage() {
    const el = $('#damage');
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
  }

  showFail(info) {
    $('#fail-room').textContent = `Room ${info.room + 1}: ${info.name}`;
    $('#fail-reason').textContent = info.reason;
    $('#fail-splashes').textContent = info.splashes;
    this.show('fail');
  }

  showResults(r) {
    $('#res-diff').textContent = r.difficulty;
    $('#res-time').textContent = fmtTime(r.time);
    $('#res-rooms').textContent = `${r.rooms} / ${r.total}`;
    $('#res-splashes').textContent = r.splashes;
    $('#res-earned').textContent = `+${r.earned}`;
    $('#res-total').textContent = r.totalCoins;
    $('#res-best').textContent = r.best ? fmtTime(r.best) : '—';
    $('#res-newbest').classList.toggle('on', !!r.newBest);
    this.show('results');
  }
}
