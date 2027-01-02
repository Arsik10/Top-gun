// App shell: renderer, state machine, hangar scene, main loop.
import * as THREE from 'three';
import { save } from './save.js';
import { JET_BY_ID, JETS } from './data.js';
import { buildJet, buildBig, poseJet, burnJet, pairPose, setSweep } from './models.js';
import { Game, beside } from './game.js';
import { HUD } from './hud.js';
import { Input } from './input.js';
import { UI } from './ui.js';
import { sfx } from './audio.js';
import { AIPilot } from './ai.js';
import { canyonCenter } from './world.js';
import { loadModels } from './glb.js';
import { gfx, setGfx, filmExposure } from './gfx.js';
import { Post } from './post.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CAMPAIGN, buildMode, buildSpecial } from './missions.js';
import { ComboReader } from './cheats.js';
import { Together } from './together.js';
import { Session, missionFrom } from './party.js';
import { Coop } from './coop.js';
import { HubLink, RelayLink } from './link.js';

// control check shown in the hangar: one axis at a time, like a pilot before take-off
const CHECK = [['p', 1], ['p', -1], ['r', 1], ['r', -1], ['y', 1], ['y', -1], ['flap', 1], ['brake', 1], ['open', 1], ['open', 1]], CHECK_T = 1.15, CHECK_REST = 4;

class Hangar {
  constructor(renderer) {
    const s = (this.scene = new THREE.Scene());
    const pm = new THREE.PMREMGenerator(renderer);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.7;
    pm.dispose();
    s.background = new THREE.Color(0x0a1017);
    s.fog = new THREE.Fog(0x0a1017, 45, 150);
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.5, 400);
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const g = cv.getContext('2d');
    g.fillStyle = '#1a222b'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#263240'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256);
    g.strokeStyle = '#3a4a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 60); g.moveTo(128, 196); g.lineTo(128, 256); g.stroke();
    const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(24, 24);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(360, 360).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tex, color: 0x8d97a3, roughness: 0.5, metalness: 0.3, envMapIntensity: 0.35, transparent: true, opacity: 0.74 }));
    floor.receiveShadow = true; s.add(floor);
    const gl = document.createElement('canvas'); gl.width = gl.height = 128;
    const g2 = gl.getContext('2d'); const gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(120,170,220,0.30)'); gr.addColorStop(1, 'rgba(120,170,220,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gl), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.y = 0.05; s.add(glow);
    const sh = document.createElement('canvas'); sh.width = sh.height = 128;
    const g3 = sh.getContext('2d'); const sg = g3.createRadialGradient(64, 64, 0, 64, 64, 64);
    sg.addColorStop(0, 'rgba(0,0,0,0.6)'); sg.addColorStop(0.6, 'rgba(0,0,0,0.3)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); g3.fillStyle = sg; g3.fillRect(0, 0, 128, 128);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
    this.shadow.position.y = 0.08;
    const wallM = new THREE.MeshPhongMaterial({ color: 0x141c25, flatShading: true });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(260, 60, 2), wallM); wall.position.set(0, 30, -70); s.add(wall);
    for (let i = -5; i <= 5; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(2.5, 60, 4), wallM); rib.position.set(i * 24, 30, -68); s.add(rib);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(10, 0.8, 1), new THREE.MeshBasicMaterial({ color: 0xbfe3ff })); lamp.position.set(i * 24 + 12, 36, -68.5); s.add(lamp);
    }
    s.add(new THREE.HemisphereLight(0xcfe4ff, 0x1a222c, 0.75));
    const d1 = new THREE.DirectionalLight(0xffffff, 1.7); d1.position.set(10, 22, 12); s.add(d1);
    d1.castShadow = true; d1.shadow.mapSize.setScalar(1024); d1.shadow.bias = -0.0004; d1.shadow.normalBias = 0.04; d1.shadow.radius = 4;
    Object.assign(d1.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
    const d2 = new THREE.DirectionalLight(0xffb070, 0.9); d2.position.set(-14, 6, -10); s.add(d2);
    this.pivot = new THREE.Group(); s.add(this.pivot);
    this.pivot.add(this.shadow);
    this.rot = -0.7; this.drag = false; this.shift = 0; this.shiftT = 0; this.key = '';
    this.W = 1; this.H = 1;
  }
  refresh() { if (this.cur) this.setJet(...this.cur); }
  setJet(jet, look) {
    look = { ...look, hi: true };
    this.cur = [jet, look];
    const key = jet.id + JSON.stringify(look);
    if (key === this.key) return;
    this.key = key;
    if (this.mirror) { this.pivot.remove(this.mirror); this.mirror = this.sync = null; }
    if (this.mesh) { this.pivot.remove(this.mesh); if (!this.mesh.userData.real) this.mesh.traverse((o) => o.geometry && o.geometry.dispose()); }
    this.mesh = buildJet(jet, look);
    this.mesh.position.y = 2.6 + jet.shape.R;
    this.shadow.scale.set(jet.shape.wing.span * 2.6, 1, jet.shape.L * 1.25);
    this.t = this.cur && this.jetId === jet.id ? this.t : -1.2; this.jetId = jet.id; // changing paint does not restart the check
    setSweep(this.mesh, 12); this.flex(0.001);
    this.pivot.add(this.mesh);
    if (gfx.q >= 1) { // floor reflection: a mirrored copy under the semi-glossy floor
      this.mirror = this.mesh.clone(true); this.mirror.scale.y = -1; this.mirror.position.y = -this.mesh.position.y;
      this.mirror.traverse((o) => { o.castShadow = o.receiveShadow = false; }); this.pivot.add(this.mirror);
      this.sync = pairPose(this.mesh, this.mirror);
    }
    this.L = jet.shape.L;
  }
  flex(dt) {
    const c = { p: 0, r: 0, y: 0, flap: 0, brake: 0, open: 0.1 }, n = CHECK.length * CHECK_T;
    this.t += dt; if (this.t > n + CHECK_REST) this.t = 0;
    const st = this.t >= 0 && CHECK[Math.floor(this.t / CHECK_T)]; if (st) c[st[0]] = st[1];
    poseJet(this.mesh, c, dt * 0.45); burnJet(this.mesh, 0.15 + 0.85 * Math.max(0, this.mesh.rig.open - 0.15), false);
    if (this.sync) this.sync();
  }
  update(dt) {
    if (this.mesh) this.flex(dt);
    if (!this.drag) this.rot += dt * 0.22;
    this.pivot.rotation.y = this.rot;
    this.shift += (this.shiftT - this.shift) * Math.min(1, dt * 5);
    const d = (this.L || 15) * 1.55 + 9;
    this.camera.position.set(0, d * 0.26, d);
    this.camera.lookAt(0, 2.8, 0);
    this.camera.setViewOffset(this.W, this.H, -this.shift * this.W, -this.H * 0.03, this.W, this.H);
  }
  resize(w, h) { this.W = w; this.H = h; this.camera.aspect = w / h; this.camera.fov = w / h < 1.5 ? 46 : 38; this.camera.updateProjectionMatrix(); }
}

class App {
  constructor() {
    save.load();
    this.canvas = document.getElementById('gl');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: ('ontouchstart' in window) ? 'default' : 'high-performance' });
    this.renderer.toneMapping = THREE.CustomToneMapping; // film look defined in gfx.js
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.post = null; this.resScale = 1; this.slow = 0; this.quick = 0;
    setGfx(save.s.settings);
    this.hud = new HUD(document.getElementById('hud'));
    this.input = new Input();
    this.input.bind(this.canvas, document.body);
    this.hangar = new Hangar(this.renderer);
    this.party = new Together(this);
    this.ui = new UI(this);
    this.state = 'menu'; this.game = null; this.lastMission = null;
    this.touchEl = document.getElementById('touch'); this.pauseBtn = document.getElementById('pauseBtn'); this.viewBtn = document.getElementById('viewBtn');

    // drag to rotate the hangar jet
    let lx = 0;
    this.canvas.addEventListener('pointerdown', (e) => { if (this.state === 'menu') { this.hangar.drag = true; lx = e.clientX; } });
    window.addEventListener('pointermove', (e) => { if (this.hangar.drag) { this.hangar.rot += (e.clientX - lx) * 0.01; lx = e.clientX; } });
    window.addEventListener('pointerup', () => { this.hangar.drag = false; });
    window.addEventListener('pointerdown', () => sfx.unlock(), { passive: true });
    window.addEventListener('keydown', () => sfx.unlock());
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.state === 'play') this.pause(); });
    this.listenForCheats();
    // Android hardware back button (called from the native wrapper)
    window.onAndroidBack = () => {
      if (this.state === 'play') { this.pause(); return 'handled'; }
      if (this.state === 'pause') { this.resume(); return 'handled'; }
      if (this.state === 'result') { this.ui.on_quit(); return 'handled'; }
      return this.ui.back() ? 'handled' : 'exit';
    };

    this.applySettings();
    this.resize();
    this.ui.go('main');
    this.last = performance.now();
    this.fpsT = 0; this.frames = 0; this.fps = 60;
    const loop = (t) => { requestAnimationFrame(loop); this.frame(t); };
    requestAnimationFrame(loop);
  }

  // Secret combinations: arrow keys or swipes, on the main menu and the pause screen only.
  listenForCheats() {
    const R = new ComboReader(), open = () => this.state === 'pause' || (this.state === 'menu' && this.ui.screen === 'main'), hit = (code) => { if (code) this.cheat(code); };
    const KEYS = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' };
    window.addEventListener('keydown', (e) => {
      if (!open() || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      if (KEYS[e.code]) { e.preventDefault(); hit(R.push(KEYS[e.code], performance.now())); } else if (e.key.length === 1) hit(R.type(e.key, performance.now()));
    });
    let s = null, eat = false; const opt = { capture: true, passive: true };
    window.addEventListener('pointerdown', (e) => { eat = false; s = open() && e.isPrimary !== false ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null; }, opt);
    const end = (e) => {
      if (!s || e.pointerId !== s.id) return; const dx = e.clientX - s.x, dy = e.clientY - s.y, a = Math.abs(dx), b = Math.abs(dy); s = null;
      if (Math.max(a, b) < 34 || Math.max(a, b) < 1.5 * Math.min(a, b) || !open()) return;
      eat = true; hit(R.push(a > b ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U', performance.now()));
    };
    window.addEventListener('pointerup', end, opt); window.addEventListener('pointercancel', () => { s = null; }, opt);
    window.addEventListener('click', (e) => { if (eat) { eat = false; e.stopPropagation(); e.preventDefault(); } }, true); // a swipe across a button is not a tap
  }
  cheat(code) {
    const g = this.state === 'pause' ? this.game : null;
    if (code === 'REPAIR' && !g) { sfx.deny(); return this.ui.cheatBox('NOT HERE', 'Pause a mission, then enter it', true); }
    const r = save.redeem(code); if (code === 'REPAIR') g.repair();
    r.ok ? sfx.cheat() : sfx.deny();
    this.ui.cheatBox(!r.ok ? 'NO EFFECT' : r.on ? 'CHEAT ACTIVATED' : 'CHEAT DEACTIVATED', r.msg, !r.ok);
    if (this.state === 'menu') this.ui.render();
  }

  applySettings() {
    const s = save.s.settings;
    sfx.setEnabled(s.sound);
    // phones render at a reduced internal resolution: the biggest single saving in GPU load and heat
    const cap = this.input.isTouch ? (s.quality >= 2 ? 1.4 : s.quality >= 1 ? 1.2 : 1) : (s.quality >= 1 ? 2 : 1.25);
    this.baseRatio = Math.min(window.devicePixelRatio || 1, cap); this.resScale = 1;
    this.renderer.setPixelRatio(this.baseRatio);
    setGfx(s);
    this.renderer.shadowMap.enabled = !!gfx.shadow;
    this.frameGap = 1000 / (s.fps || 30) - 2;
    if (gfx.post && !this.post) this.post = new Post(this.renderer);
    else if (!gfx.post && this.post) { this.post.free(); this.post = null; }
    this.hangar.key = ''; // rebuild the displayed jet with the current material options
    this.hangar.refresh();
    this.resize();
    this.updateControlsVisibility();
  }
  updateControlsVisibility() {
    document.body.classList.toggle('easy', (save.s.settings.speed || 'boost') === 'boost');
    const s = save.s.settings;
    const flying = this.state === 'play';
    const touch = s.touch === 'on' || (s.touch === 'auto' && this.input.isTouch);
    this.touchOn = touch;
    this.touchEl.style.display = flying && touch ? 'block' : 'none';
    this.pauseBtn.style.display = this.viewBtn.style.display = flying ? 'block' : 'none';
    this.input.active = flying;
  }
  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    if (this.post) this.post.setSize(w * this.renderer.getPixelRatio(), h * this.renderer.getPixelRatio());
    this.hud.resize(w, h); this.viewBtn.style.right = Math.round(170 * Math.min(1.5, Math.max(0.62, Math.min(w / 1100, h / 620)))) + 'px';
    this.hangar.resize(w, h);
    if (this.game) this.game.resize(w, h);
  }
  showJet(id, shift) {
    const jet = JET_BY_ID[id] || JETS[0];
    const st = save.jetState(id);
    this.hangar.setJet(jet, { paint: st.paint, emblem: st.emblem });
    this.hangar.shiftT = shift;
  }

  startMission(def, net = null) { // net: the co-op connection (coop.js), null when flying alone
    if (!def) return;
    this.leaveBattle();
    this.lastMission = def;
    this.ui.hide();
    this.input.reset();
    save.s.stats.sorties++; save.store();
    this.ui.toast(''); this.game = new Game(def, save, (r) => this.finish(r), this.renderer, net);
    this.game.resize(window.innerWidth, window.innerHeight);
    this.state = 'play';
    this.updateControlsVisibility();
  }
  leaveBattle() {
    if (this.game) { if (this.game.net) this.game.net.detach(this.game); this.game.dispose(); this.game = null; }
    this.state = 'menu';
    this.hud.clear();
    this.updateControlsVisibility();
  }
  pause(byMate = false) { if (this.state !== 'play' || this.game.ended) return; this.state = 'pause'; if (!byMate) this.party.tell('pause'); sfx.engineSet(0, false, 0); this.updateControlsVisibility(); this.ui.showPause(byMate); } // in co-op both stop
  resume(byMate = false) { if (this.state !== 'pause') return; if (!byMate) this.party.tell('resume'); this.state = 'play'; this.ui.hide(); this.input.reset(); this.input.throttle = this.game.player.throttle; this.updateControlsVisibility(); }

  finish(r) {
    const m = this.game.mission, tier = m.tier || 1, mult = m.mult || 1;
    const killC = (r.kills * 350 + r.ground * 180) * tier, killX = r.kills * 60 + r.ground * 30;
    let credits = 0, xp = 0;
    if (m.free) { credits = killC * 0.2; xp = killX * 0.2; r.win = true; }
    else if (m.survival) {
      const w = Math.max(0, r.wave - 1);
      credits = w * 1400 * mult * (0.7 + 0.3 * tier) + killC; xp = w * 140 * mult + killX;
      r.win = w > 0;
      if (w > save.s.stats.bestWave) save.s.stats.bestWave = w;
    } else if (r.win) {
      const k = m.campaign && save.stars(m.id) ? 0.5 : 1;
      credits = m.reward.credits * k + killC; xp = m.reward.xp * k + killX;
      if (m.campaign) save.setStars(m.id, r.stars);
      if (m.special) save.s.special[m.special] = (save.s.special[m.special] || 0) + 1;
      save.s.stats.wins++;
    } else { credits = killC * 0.4; xp = killX * 0.4; }
    save.s.stats.kills += r.kills; save.s.stats.ground += r.ground;
    credits = Math.round(credits); xp = Math.round(xp);
    const lv = save.earn(credits, xp);
    Object.assign(r, { mission: m, credits, xp }, lv);
    this.state = 'result';
    this.updateControlsVisibility();
    sfx.engineStop();
    r.win ? sfx.win() : sfx.lose();
    this.ui.showResult(r);
  }

  draw(scene, camera, game, dt) {
    if (game) { game.world.deck.render(this.renderer, camera); game.world.renderReflection(this.renderer, scene, camera); }
    if (this.post) this.post.render(scene, camera, game, dt);
    else { this.renderer.toneMappingExposure = filmExposure(game && game.world.todId); this.renderer.render(scene, camera); }
  }
  // Lowers the internal resolution when the device cannot hold the target frame rate, raises it again when it can.
  adapt(gap) {
    if (this.lockRes) return;
    const target = this.frameGap + 2;
    this.slow = gap > target * 1.45 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    this.quick = gap < target * 1.15 ? this.quick + 1 : 0;
    let n = this.resScale;
    if (this.slow > 24) n = Math.max(0.6, n - 0.13); else if (this.quick > 420 && n < 1) n = Math.min(1, n + 0.13);
    if (n !== this.resScale) { this.resScale = n; this.slow = this.quick = 0; this.renderer.setPixelRatio(this.baseRatio * n); this.resize(); }
  }

  frame(t) {
    if (t - this.last < this.frameGap) return; // frame-rate cap (battery / heat)
    if (this.state === 'play') this.adapt(t - this.last);
    const dt = Math.min(0.06, (t - this.last) / 1000) || 0.016;
    this.last = t;
    this.frames++; this.fpsT += dt;
    if (this.fpsT >= 1) { this.fps = this.frames / this.fpsT; this.frames = 0; this.fpsT = 0; }
    if (this.state === 'menu') {
      this.hangar.update(dt);
      this.draw(this.hangar.scene, this.hangar.camera, null, dt);
      return;
    }
    const g = this.game;
    if (this.state === 'play') {
      const ctl = this.input.read(dt, save.s.settings);
      if (ctl.pause) { this.pause(); }
      else g.update(dt, ctl);
    }
    this.draw(g.scene, g.camera, g, this.state === 'play' ? dt : 0);
    if (this.state === 'result') this.hud.clear(); else this.hud.draw(g, this.state === 'play' ? dt : 0, this.touchOn);
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  const boot = document.getElementById('boot'), wait = (ms) => new Promise((r) => setTimeout(r, ms)); // start screen: let the logo appear before the heavy set-up keeps the page busy
  await Promise.race([boot.firstElementChild.decode().catch(() => {}), wait(800)]); await Promise.race([new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), wait(200)]);
  try { await loadModels((id) => (JET_BY_ID[id] ? JET_BY_ID[id].shape.L : 0)); } catch (e) { /* procedural models only */ }
  try { window.app = new App(); window.__dbg = { gfx, poseJet, burnJet, JET_BY_ID, buildBig, AIPilot, CAMPAIGN, buildMode, buildSpecial, save, canyonCenter, Session, Coop, HubLink, RelayLink, missionFrom, beside };
    requestAnimationFrame(() => requestAnimationFrame(() => { boot.className = 'off'; setTimeout(() => boot.remove(), 700); })); }
  catch (e) {
    boot.remove(); document.body.insertAdjacentHTML('beforeend', `<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:16px sans-serif;padding:24px;text-align:center;background:#0a1017">This device could not start the 3D renderer (WebGL).<br>${String(e && e.message || e)}</div>`);
    throw e;
  }
});
