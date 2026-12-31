// Unified input: keyboard, mouse, touch (virtual stick + buttons), gamepad.
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const curve = (v) => Math.sign(v) * Math.pow(Math.abs(v), 1.15);

export class Input {
  constructor() {
    this.keys = {}; this.edge = {};
    this.throttle = 0.8; this.ab = false;
    this.stick = { x: 0, y: 0, id: null, ox: 0, oy: 0 };
    this.mouse = { x: 0, y: 0, l: false, r: false, rEdge: false };
    this.held = {}; this.tap = {};
    this.thrId = null;
    this.look = { id: null, x: 0, y: 0, dx: 0, dy: 0, mid: false }; // free look
    this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    this.active = false; // only read gameplay input while flying

    window.addEventListener('keydown', (e) => {
      if (e.target && e.target.tagName === 'INPUT') return;
      if (this.active && ['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!this.keys[e.code]) this.edge[e.code] = true;
      this.keys[e.code] = true;
    });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.keys = {}; this.held = {}; this.mouse.l = this.mouse.r = this.look.mid = false; });
  }

  bind(canvas, root) {
    // mouse on the game canvas
    canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { if (this.look.mid || this.keys.KeyV) this.swing(e.clientX - this.look.x, e.clientY - this.look.y); this.look.x = e.clientX; this.look.y = e.clientY; if (!this.look.mid && !this.keys.KeyV) { this.mouse.x = e.clientX; this.mouse.y = e.clientY; } } });
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (e.button === 0) this.mouse.l = true;
      if (e.button === 1) { this.look.mid = true; e.preventDefault(); }
      if (e.button === 2) { this.mouse.r = true; this.mouse.rEdge = true; }
    });
    window.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') { if (e.button === 0) this.mouse.l = false; if (e.button === 1) this.look.mid = false; if (e.button === 2) this.mouse.r = false; } });
    window.addEventListener('contextmenu', (e) => e.preventDefault());

    // virtual stick
    const zone = root.querySelector('#stickZone'), base = root.querySelector('#stickBase'), knob = root.querySelector('#stickKnob');
    const R = () => Math.max(46, Math.min(window.innerHeight * 0.17, 90));
    const setKnob = () => {
      const r = R();
      base.style.width = base.style.height = r * 2 + 'px';
      base.style.left = this.stick.ox - r + 'px'; base.style.top = this.stick.oy - r + 'px';
      knob.style.left = this.stick.ox + this.stick.x * r - 26 + 'px'; knob.style.top = this.stick.oy + this.stick.y * r - 26 + 'px';
    };
    zone.addEventListener('pointerdown', (e) => {
      if (this.stick.id !== null) return;
      this.stick.id = e.pointerId; this.stick.ox = e.clientX; this.stick.oy = e.clientY; this.stick.x = this.stick.y = 0;
      zone.setPointerCapture(e.pointerId);
      base.style.display = knob.style.display = 'block'; setKnob();
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stick.id) return;
      const r = R();
      let dx = (e.clientX - this.stick.ox) / r, dy = (e.clientY - this.stick.oy) / r;
      const m = Math.hypot(dx, dy);
      if (m > 1) { dx /= m; dy /= m; }
      this.stick.x = dx; this.stick.y = dy; setKnob();
    });
    const end = (e) => {
      if (e.pointerId !== this.stick.id) return;
      this.stick.id = null; this.stick.x = this.stick.y = 0;
      base.style.display = knob.style.display = 'none';
    };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);

    // free look: swipe anywhere on the right side that is not a button
    const eye = root.querySelector('#lookZone'), L = this.look;
    eye.addEventListener('pointerdown', (e) => { if (L.id !== null) return; L.id = e.pointerId; L.x = e.clientX; L.y = e.clientY; eye.setPointerCapture(e.pointerId); e.preventDefault(); });
    eye.addEventListener('pointermove', (e) => { if (e.pointerId !== L.id) return; this.swing(e.clientX - L.x, e.clientY - L.y); L.x = e.clientX; L.y = e.clientY; });
    const drop = (e) => { if (e.pointerId === L.id) L.id = null; };
    eye.addEventListener('pointerup', drop); eye.addEventListener('pointercancel', drop);

    // buttons
    root.querySelectorAll('[data-btn]').forEach((el) => {
      const name = el.dataset.btn;
      el.addEventListener('pointerdown', (e) => { this.held[name] = true; this.tap[name] = true; el.classList.add('on'); try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ } e.preventDefault(); });
      const up = () => { this.held[name] = false; el.classList.remove('on'); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });

    // throttle slider
    const thr = root.querySelector('#thr');
    this.thrFill = root.querySelector('#thrFill');
    const setThr = (e) => {
      const r = thr.getBoundingClientRect();
      const v = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
      this.ab = v > 0.9;
      this.throttle = clamp(v / 0.9, 0, 1);
    };
    thr.addEventListener('pointerdown', (e) => { this.thrId = e.pointerId; thr.setPointerCapture(e.pointerId); setThr(e); e.preventDefault(); });
    thr.addEventListener('pointermove', (e) => { if (e.pointerId === this.thrId) setThr(e); });
    const thrEnd = (e) => { if (e.pointerId === this.thrId) this.thrId = null; };
    thr.addEventListener('pointerup', thrEnd); thr.addEventListener('pointercancel', thrEnd);
  }

  swing(dx, dy) { const k = 3.4 / Math.max(280, Math.min(window.innerWidth, window.innerHeight)); this.look.dx += dx * k; this.look.dy -= dy * k * 0.8; } // a swipe across the short side of the screen turns the view right round
  reset() { this.look.id = null; this.look.dx = this.look.dy = 0; this.look.mid = false; this.throttle = 0.8; this.ab = false; this.edge = {}; this.tap = {}; this.held = {}; this.mouse.l = this.mouse.r = false; }

  read(dt, st) {
    const k = this.keys, e = this.edge, t = this.tap, h = this.held;
    let pitch = 0, roll = 0, yaw = 0, padLook = null;
    if (k.KeyS || k.ArrowDown) pitch += 1;
    if (k.KeyW || k.ArrowUp) pitch -= 1;
    if (k.KeyD || k.ArrowRight) roll += 1;
    if (k.KeyA || k.ArrowLeft) roll -= 1;
    if (k.KeyE) yaw += 1;
    if (k.KeyQ) yaw -= 1;
    const sens = st.sens || 1;
    if (this.stick.id !== null) { roll += curve(this.stick.x) * sens; pitch += curve(this.stick.y) * sens; }
    else if (st.mouse && !this.isTouch && !this.look.mid && !k.KeyV) {
      const s = Math.min(window.innerWidth, window.innerHeight) * 0.36;
      roll += curve(clamp((this.mouse.x - window.innerWidth / 2) / s, -1, 1)) * sens;
      pitch += curve(clamp((this.mouse.y - window.innerHeight / 2) / s, -1, 1)) * sens;
    }
    let gun = k.Space || this.mouse.l || h.gun, fireHeld = k.KeyF || this.mouse.r || h.fire, firePressed = e.KeyF || this.mouse.rEdge || t.fire;
    let flare = e.KeyG || t.flare, nextTarget = e.Tab || e.KeyT || t.tgt, nextWeapon = e.KeyR || t.wpn, cam = e.KeyC || t.cam;
    let brake = k.KeyB || h.brake, pause = e.Escape || e.KeyP || t.pause;

    // keyboard throttle
    const up = k.ShiftLeft || k.ShiftRight, down = k.ControlLeft || k.ControlRight || k.KeyZ;
    if (up) { if (this.throttle >= 1) this.ab = true; this.throttle = Math.min(1, this.throttle + dt * 0.9); }
    else if (this.thrId === null && !this.isTouchAB) { if (this.kbAB) this.ab = false; }
    this.kbAB = !!up;
    if (down) { this.throttle = Math.max(0, this.throttle - dt * 0.9); this.ab = false; }

    // gamepad
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads && pads[0];
    if (gp && gp.connected) {
      const dz = (v) => (Math.abs(v) < 0.12 ? 0 : v);
      roll += dz(gp.axes[0] || 0); pitch += dz(gp.axes[1] || 0);
      const b = (i) => gp.buttons[i] && gp.buttons[i].pressed;
      const lx = dz(gp.axes[2] || 0), ly = dz(gp.axes[3] || 0); if (lx || ly) padLook = [lx * 2.9, -ly * 1.1];
      yaw += (b(15) ? 1 : 0) - (b(14) ? 1 : 0);
      const pe = (i, n) => { const v = b(i); const was = this['gp' + n]; this['gp' + n] = v; return v && !was; };
      gun = gun || b(7); fireHeld = fireHeld || b(0);
      firePressed = pe(0, 'f') || firePressed; flare = pe(1, 'c') || flare; nextTarget = pe(2, 't') || nextTarget; nextWeapon = pe(3, 'w') || nextWeapon;
      pause = pe(9, 'p') || pause; brake = brake || b(4);
      if (b(6)) { this.throttle = Math.max(0, this.throttle - dt * 0.9); this.ab = false; }
      if (b(5)) { if (this.throttle >= 1) this.ab = true; this.throttle = Math.min(1, this.throttle + dt * 0.9); }
    }
    if (st.invertY) pitch = -pitch;
    if (this.thrFill) { this.thrFill.style.height = (this.ab ? 100 : this.throttle * 90) + '%'; this.thrFill.classList.toggle('ab', this.ab); }
    const L = this.look, lookX = L.dx, lookY = L.dy, looking = L.id !== null || L.mid || !!k.KeyV; L.dx = L.dy = 0;
    this.edge = {}; this.tap = {}; this.mouse.rEdge = false;
    return {
      pitch: clamp(pitch, -1, 1), roll: clamp(roll, -1, 1), yaw: clamp(yaw, -1, 1), throttle: this.throttle, ab: this.ab,
      boost: !!(up || h.boost || (gp && gp.connected && gp.buttons[5] && gp.buttons[5].pressed)), brake: !!brake, gun: !!gun, fireHeld: !!fireHeld, firePressed: !!firePressed, flare: !!flare, nextTarget: !!nextTarget, nextWeapon: !!nextWeapon, cam: !!cam, pause: !!pause,
      looking, lookX, lookY, padLook, // free look: view angles added this frame, or a stick position
    };
  }
}
