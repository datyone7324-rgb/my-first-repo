// Keyboard / mouse / touch input. Produces a per-frame snapshot.
export class Input {
  constructor(canvas, touchRoot) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set(); // edge-triggered this frame
    this.lookDX = 0;
    this.lookDY = 0;
    this.mouseDown = false;
    this.fire = false;
    this.locked = false;
    this.touchMode = false;
    this.joy = { x: 0, y: 0, id: null, ox: 0, oy: 0 };
    this.lookTouch = { id: null, x: 0, y: 0 };
    this.touchSprint = false;
    this.enabled = true;
    this.onPauseRequest = null;

    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      this.pressed.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());

    canvas.addEventListener('mousedown', (e) => {
      if (this.touchMode) return;
      if (!this.locked && this.enabled) {
        this.requestLock();
        return;
      }
      if (e.button === 0) this.fire = true;
      if (e.button === 2) this.pressed.add('Mouse2');
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.lookDX += e.movementX || 0;
      this.lookDY += e.movementY || 0;
    });
    document.addEventListener('pointerlockchange', () => {
      const was = this.locked;
      this.locked = document.pointerLockElement === this.canvas;
      if (was && !this.locked && this.enabled && this.onPauseRequest) this.onPauseRequest();
    });
    window.addEventListener('wheel', (e) => {
      if (!this.locked) return;
      this.pressed.add(e.deltaY > 0 ? 'WheelDown' : 'WheelUp');
    }, { passive: true });

    this._setupTouch(touchRoot);
  }

  requestLock() {
    if (this.touchMode) return;
    try {
      const p = this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* ignore */ }
  }

  exitLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  _setupTouch(root) {
    if (!root) return;
    const joyBase = root.querySelector('#joy');
    const joyKnob = root.querySelector('#joy-knob');
    const lookZone = root.querySelector('#look-zone');
    this.joyEls = { joyBase, joyKnob };

    const enableTouch = () => {
      if (!this.touchMode) {
        this.touchMode = true;
        document.body.classList.add('touch');
      }
    };
    window.addEventListener('touchstart', enableTouch, { passive: true });

    const R = 56;
    joyBase.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const t = e.changedTouches[0];
      const r = joyBase.getBoundingClientRect();
      this.joy.id = t.identifier;
      this.joy.ox = r.left + r.width / 2;
      this.joy.oy = r.top + r.height / 2;
      this._joyMove(t, R);
    }, { passive: false });
    const joyEnd = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.joy.id) {
          this.joy.id = null;
          this.joy.x = this.joy.y = 0;
          joyKnob.style.transform = 'translate(-50%,-50%)';
        }
        if (t.identifier === this.lookTouch.id) this.lookTouch.id = null;
      }
    };
    window.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.joy.id) this._joyMove(t, R);
        if (t.identifier === this.lookTouch.id) {
          this.lookDX += (t.clientX - this.lookTouch.x) * 1.6;
          this.lookDY += (t.clientY - this.lookTouch.y) * 1.6;
          this.lookTouch.x = t.clientX;
          this.lookTouch.y = t.clientY;
        }
      }
    }, { passive: true });
    window.addEventListener('touchend', joyEnd);
    window.addEventListener('touchcancel', joyEnd);

    lookZone.addEventListener('touchstart', (e) => {
      const t = e.changedTouches[0];
      if (this.lookTouch.id === null) {
        this.lookTouch.id = t.identifier;
        this.lookTouch.x = t.clientX;
        this.lookTouch.y = t.clientY;
      }
    }, { passive: true });

    const bindBtn = (sel, code) => {
      const el = root.querySelector(sel);
      if (!el) return;
      el.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.classList.add('down');
        if (code === 'Fire') this.fire = true;
        else if (code === 'SprintToggle') {
          this.touchSprint = !this.touchSprint;
          el.classList.toggle('on', this.touchSprint);
        } else {
          this.keys.add(code);
          this.pressed.add(code);
        }
      }, { passive: false });
      el.addEventListener('touchend', (e) => {
        e.preventDefault();
        el.classList.remove('down');
        if (code !== 'Fire' && code !== 'SprintToggle') this.keys.delete(code);
      });
    };
    bindBtn('#t-jump', 'Space');
    bindBtn('#t-use', 'Fire');
    bindBtn('#t-interact', 'KeyF');
    bindBtn('#t-cam', 'KeyV');
    bindBtn('#t-sprint', 'SprintToggle');
  }

  _joyMove(t, R) {
    let dx = t.clientX - this.joy.ox;
    let dy = t.clientY - this.joy.oy;
    const len = Math.hypot(dx, dy);
    if (len > R) {
      dx = (dx / len) * R;
      dy = (dy / len) * R;
    }
    this.joy.x = dx / R;
    this.joy.y = dy / R;
    this.joyEls.joyKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  }

  /** {x: strafe, y: forward} each -1..1 */
  move() {
    let x = 0, y = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.joy.id !== null) {
      x += this.joy.x;
      y -= this.joy.y;
    }
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return { x, y };
  }

  held(code) { return this.keys.has(code); }
  was(code) { return this.pressed.has(code); }
  sprint() { return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchSprint; }

  endFrame() {
    this.pressed.clear();
    this.lookDX = 0;
    this.lookDY = 0;
    this.fire = false;
  }
}
