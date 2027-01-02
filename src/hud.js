// In-flight HUD drawn on a 2D canvas overlay.
import * as THREE from 'three';
import { sfx } from './audio.js';
import { EXPOSED } from './entities.js';

const _p = new THREE.Vector3(), _l = new THREE.Vector3();
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const RED = '#ff5a4a', GRN = '#7dffb0', BLU = '#6fc3ff', YEL = '#ffd24a', HUDC = '#9dffc8';

export class HUD {
  constructor(canvas) { this.cv = canvas; this.ctx = canvas.getContext('2d'); this.W = 1; this.H = 1; this.dpr = 1; this.t = 0; }
  resize(w, h) {
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.W = w; this.H = h;
    this.cv.width = Math.round(w * this.dpr); this.cv.height = Math.round(h * this.dpr);
  }
  clear() { this.ctx.setTransform(1, 0, 0, 1, 0, 0); this.ctx.clearRect(0, 0, this.cv.width, this.cv.height); }

  proj(cam, v) {
    _p.copy(v).applyMatrix4(cam.matrixWorldInverse);
    const behind = _p.z > -0.5;
    _p.applyMatrix4(cam.projectionMatrix);
    let x = _p.x, y = _p.y;
    if (behind) { x = -x; y = -y; }
    return { x: (x * 0.5 + 0.5) * this.W, y: (-y * 0.5 + 0.5) * this.H, behind, on: !behind && Math.abs(x) < 1 && Math.abs(y) < 1 };
  }

  draw(g, dt, touch) {
    const c = this.ctx, W = this.W, H = this.H;
    this.t += dt;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const u = clamp(Math.min(W / 1100, H / 620), 0.62, 1.5);
    const p = g.player, cam = g.camera;
    cam.updateMatrixWorld();
    const focal = H / 2 / Math.tan((cam.fov * Math.PI) / 360);
    const font = (px, bold) => { c.font = `${bold ? '700 ' : '500 '}${Math.round(px * u)}px "Segoe UI", Roboto, Arial, sans-serif`; };
    const blink = Math.floor(this.t * 5) % 2 === 0;
    c.lineJoin = 'round'; c.textBaseline = 'middle';

    // ---- damage vignette
    const hpF = p.hp / p.maxHp;
    const vig = (col, a) => {
      if (a <= 0.01) return;
      const gr = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.28, W / 2, H / 2, Math.max(W, H) * 0.72);
      gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(1, `rgba(${col},${a})`);
      c.fillStyle = gr; c.fillRect(0, 0, W, H);
    };
    vig('255,40,20', Math.max(g.flash * 1.6, hpF < 0.3 && p.alive ? 0.22 + 0.1 * Math.sin(this.t * 6) : 0));

    if (p.alive && !g.finished) {
      const sl = p.curSlot(), kind = sl ? sl.def.kind : null, guided = kind === 'ir' || kind === 'radar' || kind === 'agm';
      const tgt = p.target && p.target.alive ? p.target : null;

      // ---- world markers
      c.lineWidth = 1.6 * u;
      for (const list of [g.aircraft, g.grounds]) {
        for (const e of list) {
          if (!e.alive || e === p) continue;
          const d = e.aim.distanceTo(p.pos);
          const s = this.proj(cam, e.aim);
          const enemy = e.team === 1, isT = e === tgt;
          if (!s.on) { if (e.isMate) this.edgeArrow(c, s, '#7dffb0', u, `${e.name} ${(d / 1000).toFixed(1)}`); continue; }
          if (!enemy && !e.isAircraft) continue;
          const sz = clamp((e.radius * 1.5 * focal) / d, 13 * u, 70 * u);
          if (enemy) {
            c.strokeStyle = isT ? RED : e.objective ? YEL : 'rgba(255,90,74,0.75)';
            c.lineWidth = (isT ? 2.4 : 1.5) * u;
            if (e.isAircraft) this.bracket(c, s.x, s.y, sz);
            else { c.strokeRect(s.x - sz, s.y - sz, sz * 2, sz * 2); if (e.objective) { c.beginPath(); c.moveTo(s.x - sz, s.y - sz); c.lineTo(s.x + sz, s.y + sz); c.moveTo(s.x + sz, s.y - sz); c.lineTo(s.x - sz, s.y + sz); c.globalAlpha = 0.5; c.stroke(); c.globalAlpha = 1; } }
            font(11); c.fillStyle = c.strokeStyle; c.textAlign = 'center';
            if (isT) {
              font(12, true);
              c.fillText(`${e.name}${e.ace ? ' ★' : ''}`, s.x, s.y - sz - 20 * u);
              c.fillText(`${(d / 1000).toFixed(1)} km`, s.x, s.y + sz + 11 * u);
              const bw = 54 * u; c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(s.x - bw / 2, s.y - sz - 11 * u, bw, 4 * u);
              c.fillStyle = RED; c.fillRect(s.x - bw / 2, s.y - sz - 11 * u, bw * clamp(e.hp / e.maxHp, 0, 1), 4 * u);
            } else if (d < 9000) c.fillText(`${(d / 1000).toFixed(1)}`, s.x, s.y + sz + 9 * u);
          } else {
            c.strokeStyle = e.isMate ? '#7dffb0' : e.kind !== 'fighter' ? '#8fe8ff' : BLU; c.lineWidth = 1.5 * u;
            const q = Math.max(6 * u, sz * 0.6);
            c.beginPath(); c.moveTo(s.x - q, s.y + q * 0.7); c.lineTo(s.x, s.y - q); c.lineTo(s.x + q, s.y + q * 0.7); c.stroke();
            if (e.kind !== 'fighter' || e.isMate || d < 1500) {
              font(11, e.kind !== 'fighter' || e.isMate); c.fillStyle = c.strokeStyle; c.textAlign = 'center';
              c.fillText(e.kind !== 'fighter' || e.isMate ? `${e.name}  ${Math.round((e.hp / e.maxHp) * 100)}%` : e.name, s.x, s.y - q - 9 * u);
            }
          }
        }
      }
      // essential friendly ground
      for (const e of g.grounds) {
        if (!e.alive || e.team !== 0 || !e.essential) continue;
        const s = this.proj(cam, e.aim);
        if (!s.on) continue;
        c.strokeStyle = '#8fe8ff'; c.lineWidth = 2 * u; c.strokeRect(s.x - 12 * u, s.y - 12 * u, 24 * u, 24 * u);
        font(11, true); c.fillStyle = '#8fe8ff'; c.textAlign = 'center'; c.fillText(`${e.name} ${Math.round((e.hp / e.maxHp) * 100)}%`, s.x, s.y - 22 * u);
      }
      // incoming missiles
      for (const m of g.missiles) {
        if (m.target !== p) continue;
        const s = this.proj(cam, m.pos);
        if (s.on && blink) { c.strokeStyle = YEL; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(s.x, s.y - 9 * u); c.lineTo(s.x + 8 * u, s.y + 7 * u); c.lineTo(s.x - 8 * u, s.y + 7 * u); c.closePath(); c.stroke(); }
        else if (!s.on) this.edgeArrow(c, s, YEL, u, 'MSL');
      }
      // nav point
      if (g.navPoint) {
        const s = this.proj(cam, g.navPoint);
        const d = Math.hypot(g.navPoint.x - p.pos.x, g.navPoint.y - p.pos.y, g.navPoint.z - p.pos.z);
        if (s.on) {
          c.strokeStyle = YEL; c.lineWidth = 2 * u; const q = 13 * u;
          c.beginPath(); c.moveTo(s.x, s.y - q); c.lineTo(s.x + q, s.y); c.lineTo(s.x, s.y + q); c.lineTo(s.x - q, s.y); c.closePath(); c.stroke();
          font(11, true); c.fillStyle = YEL; c.textAlign = 'center'; c.fillText(`${g.navLabel || 'NAV'} ${(d / 1000).toFixed(1)} km`, s.x, s.y - q - 9 * u);
        } else this.edgeArrow(c, s, YEL, u, g.navLabel || 'NAV');
      }

      // ---- gun circle (close-up gunnery view): anything inside it is hit
      _l.copy(p.pos).addScaledVector(p.fwd, 1200);
      const b = this.proj(cam, _l);
      if (g.zoom > 0.05 && !b.behind) {
        const gc = b, gr = Math.tan(g.aimCone) * focal;
        const hot = p.input.gun && g.inCircle;
        c.globalAlpha = Math.min(1, g.zoom * 1.4);
        c.strokeStyle = hot ? RED : HUDC; c.lineWidth = (hot ? 3 : 2) * u;
        c.beginPath(); c.arc(gc.x, gc.y, gr, 0, Math.PI * 2); c.stroke();
        c.beginPath();
        for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; c.moveTo(gc.x + Math.cos(a) * gr, gc.y + Math.sin(a) * gr); c.lineTo(gc.x + Math.cos(a) * (gr + 12 * u), gc.y + Math.sin(a) * (gr + 12 * u)); }
        c.stroke();
        c.globalAlpha = 1;
        if (!p.input.gun) g.inCircle = false;
      }
      // ---- boresight
      if (!b.behind) {
      c.strokeStyle = g.hitMarker > 0 ? '#ffffff' : HUDC; c.lineWidth = 1.8 * u;
      const r = 9 * u;
      c.beginPath(); c.arc(b.x, b.y, r, 0, Math.PI * 2);
      c.moveTo(b.x - r * 2.4, b.y); c.lineTo(b.x - r, b.y); c.moveTo(b.x + r, b.y); c.lineTo(b.x + r * 2.4, b.y); c.moveTo(b.x, b.y - r); c.lineTo(b.x, b.y - r * 2); c.stroke();
      c.fillStyle = c.strokeStyle; c.fillRect(b.x - 1, b.y - 1, 2, 2);
      if (g.hitMarker > 0) { c.strokeStyle = RED; c.lineWidth = 2.5 * u; const q = 15 * u, i = 7 * u; c.beginPath(); for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { c.moveTo(b.x + sx * i, b.y + sy * i); c.lineTo(b.x + sx * q, b.y + sy * q); } c.stroke(); }
      }

      // ---- target extras: lead, lock, off-screen arrow
      if (tgt) {
        const d = tgt.aim.distanceTo(p.pos);
        const s = this.proj(cam, tgt.aim);
        if (!s.on) this.edgeArrow(c, s, RED, u, `${(d / 1000).toFixed(1)}`);
        if (tgt.isAircraft && d < 1500) {
          g.leadPoint(p, tgt, _l);
          const l = this.proj(cam, _l);
          if (!l.behind) {
            c.strokeStyle = YEL; c.lineWidth = 2 * u;
            c.beginPath(); c.arc(l.x, l.y, 8 * u, 0, Math.PI * 2); c.stroke();
            if (s.on) { c.globalAlpha = 0.45; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(l.x, l.y); c.stroke(); c.globalAlpha = 1; }
          }
        }
        if (guided && sl.count > 0 && (kind === 'agm') === !tgt.isAircraft) {
          const cr = Math.min(Math.tan(sl.def.cone) * focal, H * 0.46);
          c.strokeStyle = 'rgba(157,255,200,0.28)'; c.lineWidth = 1.2 * u; c.setLineDash([6 * u, 8 * u]);
          if (!b.behind) { c.beginPath(); c.arc(b.x, b.y, cr, 0, Math.PI * 2); c.stroke(); } c.setLineDash([]);
          if (s.on && p.lockT > 0) {
            const q = 26 * u + (1 - p.lockT) * 30 * u;
            c.strokeStyle = p.locked ? RED : YEL; c.lineWidth = (p.locked ? 3 : 2) * u;
            c.beginPath();
            if (p.locked) { c.moveTo(s.x, s.y - q); c.lineTo(s.x + q, s.y); c.lineTo(s.x, s.y + q); c.lineTo(s.x - q, s.y); c.closePath(); }
            else c.arc(s.x, s.y, q, -Math.PI / 2, -Math.PI / 2 + p.lockT * Math.PI * 2);
            c.stroke();
            if (p.locked) { font(13, true); c.fillStyle = RED; c.textAlign = 'center'; if (blink) c.fillText('LOCK — FIRE', s.x, s.y + q + 26 * u); sfx.lockTone(); }
            else sfx.lockBeep();
          }
        }
      }
      // ---- bomb impact marker
      if (kind === 'bomb' && sl.count > 0 && g.bombImpact(_l)) {
        const s = this.proj(cam, _l);
        if (s.on) {
          c.strokeStyle = YEL; c.lineWidth = 2 * u; const q = 14 * u;
          c.beginPath(); c.arc(s.x, s.y, q, 0, Math.PI * 2); c.moveTo(s.x - q * 1.6, s.y); c.lineTo(s.x + q * 1.6, s.y); c.moveTo(s.x, s.y - q * 1.6); c.lineTo(s.x, s.y + q * 1.6); c.stroke();
          font(10, true); c.fillStyle = YEL; c.textAlign = 'center'; c.fillText('IMPACT', s.x, s.y + q + 14 * u);
        }
      }

      // ---- flight data (left/right of centre)
      const agl = p.pos.y - g.world.surfaceAt(p.pos.x, p.pos.z);
      const box = (x, label, val, mid, sub, align, col) => {
        c.fillStyle = 'rgba(6,14,20,0.45)'; c.strokeStyle = 'rgba(157,255,200,0.55)'; c.lineWidth = 1.2 * u;
        const w = 108 * u, h = 64 * u, y = H * 0.44;
        const x0 = align < 0 ? x - w : x;
        c.fillRect(x0, y - h / 2, w, h); c.strokeRect(x0, y - h / 2, w, h);
        c.textAlign = 'center'; c.fillStyle = 'rgba(157,255,200,0.75)'; font(10); c.fillText(label, x0 + w / 2, y - h / 2 + 9 * u);
        c.fillStyle = HUDC; font(21, true); c.fillText(val, x0 + w / 2, y - 7 * u);
        font(12, true); c.fillText(mid, x0 + w / 2, y + 11 * u);
        font(10, !!col); c.fillStyle = col || 'rgba(157,255,200,0.75)'; c.fillText(sub, x0 + w / 2, y + h / 2 - 8 * u);
      };
      const cxw = Math.min(W * 0.27, 330 * u);
      this.gs = (this.gs || 1) + (clamp(p.gload, -3, p.stats.gmax) - (this.gs || 1)) * Math.min(1, dt * 6); // steady enough to read
      const mode = p.ab ? ['AFTERBURNER', '#ffb229'] : p.input.brake ? ['BRAKING'] : p.superCruising ? ['SUPERCRUISE', '#8fe8ff'] : [g.boostMode ? 'CRUISE' : `THROTTLE ${Math.round(p.throttle * 100)}%`];
      box(W / 2 - cxw, 'SPEED km/h', Math.round(p.speed * 3.6), `M ${p.mach.toFixed(2)}   ${this.gs.toFixed(1)} G`, mode[0], -1, mode[1]);
      box(W / 2 + cxw, 'ALTITUDE m', Math.round(p.pos.y), `${Math.round(agl)} m`, 'ABOVE GROUND', 1);
      // radar roof
      const roof = g.roof ? g.roof(p.pos.x, p.pos.z) : null, over = roof !== null && p.pos.y > roof;
      if (roof !== null) { font(13, true); c.textAlign = 'center'; c.fillStyle = over ? RED : p.pos.y > roof - 130 ? YEL : HUDC; c.fillText(`MAX ${Math.round(roof / 10) * 10} m`, W / 2 + cxw + 54 * u, H * 0.44 + 44 * u); }
      // heading
      const hd = ((Math.atan2(p.fwd.x, -p.fwd.z) * 180) / Math.PI + 360) % 360;
      font(12, true); c.fillStyle = HUDC; c.textAlign = 'center';
      if (!g.inside) c.fillText(`HDG ${String(Math.round(hd) % 360).padStart(3, '0')}°`, W - 86 * u, 184 * u);

      // ---- warnings
      const warns = [];
      if (p.incoming > 0) { warns.push(['MISSILE — FLARES!', RED]); sfx.warning(); }
      if (over) { warns.push(['DIVE! DIVE!', RED]); warns.push(p.exposed < EXPOSED ? [`MISSILE LAUNCH IN ${Math.ceil(EXPOSED - p.exposed)}`, YEL] : ['THEY SEE YOU — GET BELOW THE ROOF', YEL]); sfx.dive(); }
      if (agl < 2600 && g.pullUp()) warns.push(['PULL UP', RED]);
      if (g.warn) warns.push([g.warn, YEL]);
      if (p.gun.over) warns.push(['GUN OVERHEAT', YEL]);
      c.textAlign = 'center'; let wy = H * 0.24;
      for (const [t, col] of warns) {
        const big = t === 'PULL UP' || t === 'DIVE! DIVE!', h = (big ? 36 : 24) * u; font(big ? 27 : 17, true);
        const y = wy + h / 2 - 12 * u; wy += h + 2 * u; if (!blink && col === RED) continue;
        const w = c.measureText(t).width + 26 * u; c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(W / 2 - w / 2, y - h / 2, w, h);
        c.fillStyle = col; c.fillText(t, W / 2, y);
      }

      if (g.inside) this.strip(c, g, u, font, hpF, blink);
      else {
      // ---- bottom centre: status
      const pw = Math.min(380 * u, W * (touch ? 0.3 : 0.4)), px = (touch ? W * 0.42 : W / 2) - pw / 2, py = H - 74 * u;
      c.fillStyle = 'rgba(6,14,20,0.55)'; c.fillRect(px - 10 * u, py - 10 * u, pw + 20 * u, 78 * u);
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(px, py, pw, 9 * u);
      c.fillStyle = hpF > 0.5 ? GRN : hpF > 0.25 ? YEL : RED; c.fillRect(px, py, pw * clamp(hpF, 0, 1), 9 * u);
      font(10, true); c.textAlign = 'left';
      if (hpF < 0.25 && blink) { c.fillStyle = RED; c.fillText('CRITICAL DAMAGE', px, py + 20 * u); }
      c.textAlign = 'right'; c.fillStyle = '#cfe'; c.fillText(`HULL ${Math.max(0, Math.round(hpF * 100))}%`, px + pw, py + 20 * u);
      // gun
      const gy = py + 36 * u;
      c.textAlign = 'left'; font(12, true); c.fillStyle = p.gun.over ? RED : '#e8fff2';
      c.fillText(p.gun.over ? 'GUN HOT' : 'GUN ∞', px, gy);
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(px, gy + 10 * u, pw * 0.28, 5 * u);
      c.fillStyle = p.gun.over ? RED : p.gun.heat > 0.7 ? YEL : '#e8fff2'; c.fillRect(px, gy + 10 * u, pw * 0.28 * p.gun.heat, 5 * u);
      // weapon slots
      let wx = px + pw * 0.34;
      p.slots.forEach((s2, i) => {
        const act = i === p.slot;
        const txt = `${s2.def.short} ×${g.cheats.ammo ? '∞' : s2.count}`;
        font(act ? 14 : 12, true);
        const w = c.measureText(txt).width + 14 * u;
        if (act) { c.fillStyle = 'rgba(157,255,200,0.16)'; c.fillRect(wx, gy - 11 * u, w, 30 * u); c.strokeStyle = HUDC; c.lineWidth = 1.2 * u; c.strokeRect(wx, gy - 11 * u, w, 30 * u); }
        c.fillStyle = s2.count > 0 ? (act ? HUDC : 'rgba(220,240,230,0.6)') : 'rgba(255,90,74,0.8)'; c.textAlign = 'left';
        c.fillText(txt, wx + 7 * u, gy + 4 * u);
        wx += w + 8 * u;
      });
      font(12, true); c.textAlign = 'right'; c.fillStyle = p.flares > 0 ? '#e8fff2' : RED; c.fillText(`FLR ${g.cheats.ammo ? '∞' : p.flares}`, px + pw, gy + 4 * u);
      if (g.boostMode) { // afterburner fuel
        const bx = px, by = py - 22 * u;
        font(10, true); c.textAlign = 'left'; c.fillStyle = g.boostLock ? RED : '#ffb229'; c.fillText(g.boostLock ? 'AFTERBURNER RECHARGING' : 'AFTERBURNER', bx, by - 7 * u);
        c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(bx, by, pw, 6 * u);
        c.fillStyle = g.boostLock ? RED : '#ffb229'; c.fillRect(bx, by, pw * g.boost, 6 * u);
      }

      // ---- first flights: where to swipe to look around
      if (touch && g.time > 1.5 && g.time < 8 && g.save.s.stats.sorties <= 4 && !g.look.yaw) {
        c.globalAlpha = clamp(Math.min(g.time - 1.5, 8 - g.time), 0, 1) * 0.85;
        font(13, true); c.textAlign = 'center'; c.fillStyle = '#e8fff2'; c.fillText('◀  SWIPE HERE TO LOOK AROUND  ▶', W * 0.78, H * 0.56);
        c.globalAlpha = 1;
      }
      // ---- radar (top right)
      this.radar(c, g, W - 86 * u - (touch ? 0 : 0), 96 * u, 68 * u, u, tgt);
      }
    }

    // ---- co-op: shot down, waiting to come back
    if (!p.alive && g.mate && !g.ended) {
      const back = g.mate.alive, t = Math.ceil(p.downT); c.fillStyle = 'rgba(0,0,0,0.42)'; c.fillRect(0, H * 0.22, W, 70 * u); c.textAlign = 'center';
      font(22, true); c.fillStyle = back ? '#f2f6f8' : RED; c.fillText(back ? (t > 0 ? `SHOT DOWN — BACK IN ${t}` : 'COMING BACK …') : 'SHOT DOWN', W / 2, H * 0.22 + 25 * u); font(13); c.fillStyle = '#cfd8de'; c.fillText(back ? `${g.mate.name} keeps the mission alive` : 'Nobody is left in the air', W / 2, H * 0.22 + 51 * u);
    }
    if (g.net && (g.net.waiting || g.net.session.shaky)) { c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, H * 0.22, W, 58 * u); c.textAlign = 'center'; font(20, true); c.fillStyle = '#f2f6f8'; c.fillText(`${g.net.waiting ? '' : 'CONNECTION LOST — '}WAITING FOR ${(g.net.mate ? g.net.mate.name : 'YOUR FRIEND').toUpperCase()} …`, W / 2, H * 0.22 + 29 * u); }

    // ---- objective + feed (top left)
    const ox = 14 * u, oy = 14 * u, ow = Math.min(W * 0.4, 430 * u);
    font(13, true);
    const lines = this.wrap(c, g.objective || '', ow - 20 * u);
    c.fillStyle = g.objFlash > 0 && blink ? 'rgba(255,210,74,0.3)' : 'rgba(6,14,20,0.55)';
    c.fillRect(ox, oy, ow, (lines.length * 17 + 24) * u);
    c.fillStyle = YEL; c.fillRect(ox, oy, 3 * u, (lines.length * 17 + 24) * u);
    c.textAlign = 'left'; font(9, true); c.fillStyle = 'rgba(255,210,74,0.9)'; c.fillText('OBJECTIVE', ox + 11 * u, oy + 10 * u);
    font(13, true); c.fillStyle = '#f2f6f8';
    lines.forEach((ln, i) => c.fillText(ln, ox + 11 * u, oy + (27 + i * 17) * u));
    let fy = oy + (lines.length * 17 + 38) * u;
    font(12);
    for (const f of g.feed) {
      c.globalAlpha = clamp(f.t, 0, 1);
      c.fillStyle = f.cls === 'good' ? GRN : f.cls === 'bad' ? RED : '#d8e2e8';
      c.fillText(f.text, ox + 4 * u, fy); fy += 17 * u;
    }
    c.globalAlpha = 1;

    // ---- radio
    if (g.radioMsg) {
      font(13, true);
      const txt = g.radioMsg.text, who = g.radioMsg.who + ':';
      const rl = this.wrap(c, txt, Math.min(W * 0.5, 520 * u));
      const w = Math.max(...rl.map((s) => c.measureText(s).width)) + 30 * u, y = H * 0.13;
      c.globalAlpha = clamp(g.radioMsg.t, 0, 1);
      c.fillStyle = 'rgba(6,14,20,0.6)'; c.fillRect(W / 2 - w / 2, y - 22 * u, w, (rl.length * 17 + 26) * u);
      c.textAlign = 'center'; font(9, true); c.fillStyle = BLU; c.fillText(who, W / 2, y - 12 * u);
      font(13, true); c.fillStyle = '#f2f6f8';
      rl.forEach((ln, i) => c.fillText(ln, W / 2, y + (5 + i * 17) * u));
      c.globalAlpha = 1;
    }

    // ---- end banner
    if (g.ended) {
      const win = g.result.win;
      c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, H * 0.36, W, H * 0.2);
      c.textAlign = 'center'; font(40, true); c.fillStyle = win ? GRN : RED;
      c.fillText(g.mission.survival ? 'SHOT DOWN' : win ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED', W / 2, H * 0.44);
      font(15); c.fillStyle = '#e8eef2';
      c.fillText(g.mission.survival ? `You reached wave ${g.wave}` : g.result.reason || '', W / 2, H * 0.51);
    }
  }

  // in the cockpit: hull, afterburner, gun and weapon in a narrow column under the pause button, everything else is on the instruments
  strip(c, g, u, font, hpF, blink) {
    const p = g.player, w = 132 * u, x = this.W - w - 14 * u, y0 = 58 * u, row = 17 * u, bars = [['HULL', hpF, hpF > 0.5 ? GRN : hpF > 0.25 ? YEL : RED], ...(g.boostMode ? [[g.boostLock ? 'A/B WAIT' : 'A/B', g.boost, g.boostLock ? RED : '#ffb229']] : []), [p.gun.over ? 'GUN HOT' : 'GUN', p.gun.heat, p.gun.over ? RED : p.gun.heat > 0.7 ? YEL : '#e8fff2']];
    c.fillStyle = 'rgba(6,14,20,0.45)'; c.fillRect(x - 8 * u, y0 - 12 * u, w + 16 * u, row * (bars.length + p.slots.length + 1) + 12 * u); let y = y0;
    for (const [t, v, col] of bars) { font(10, true); c.textAlign = 'left'; c.fillStyle = col; if (!(t === 'HULL' && hpF < 0.25 && blink)) c.fillText(t, x, y); c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(x + w * 0.44, y - 3 * u, w * 0.56, 6 * u); c.fillStyle = col; c.fillRect(x + w * 0.44, y - 3 * u, w * 0.56 * clamp(v, 0, 1), 6 * u); y += row; }
    p.slots.forEach((s, i) => { const on = i === p.slot; font(on ? 13 : 11, true); c.textAlign = 'left'; c.fillStyle = s.count > 0 ? (on ? HUDC : 'rgba(220,240,230,0.55)') : 'rgba(255,90,74,0.8)'; c.fillText(`${on ? '▸ ' : ''}${s.def.short}`, x, y); c.textAlign = 'right'; c.fillText(g.cheats.ammo ? '∞' : String(s.count), x + w, y); y += row; });
    font(11, true); c.textAlign = 'left'; c.fillStyle = p.flares > 0 ? '#e8fff2' : RED; c.fillText('FLARES', x, y); c.textAlign = 'right'; c.fillText(g.cheats.ammo ? '∞' : String(p.flares), x + w, y);
  }
  bracket(c, x, y, s) {
    const k = s * 0.45;
    c.beginPath();
    for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      c.moveTo(x + sx * s, y + sy * (s - k)); c.lineTo(x + sx * s, y + sy * s); c.lineTo(x + sx * (s - k), y + sy * s);
    }
    c.stroke();
  }
  edgeArrow(c, s, col, u, label) {
    const W = this.W, H = this.H, cx = W / 2, cy = H / 2;
    let dx = s.x - cx, dy = s.y - cy;
    const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    const rx = W / 2 - 60 * u, ry = H / 2 - 60 * u;
    const k = Math.min(rx / Math.abs(dx || 1e-6), ry / Math.abs(dy || 1e-6));
    const x = cx + dx * k, y = cy + dy * k, a = Math.atan2(dy, dx);
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col; c.beginPath(); c.moveTo(16 * u, 0); c.lineTo(-8 * u, -10 * u); c.lineTo(-3 * u, 0); c.lineTo(-8 * u, 10 * u); c.closePath(); c.fill();
    c.restore();
    if (label) { c.font = `700 ${Math.round(11 * u)}px "Segoe UI", Roboto, Arial, sans-serif`; c.textAlign = 'center'; c.fillStyle = col; c.fillText(label, x - dx * 26 * u, y - dy * 26 * u); }
  }
  radar(c, g, cx, cy, R, u, tgt) {
    const p = g.player, range = 7000;
    c.fillStyle = 'rgba(6,20,16,0.6)'; c.strokeStyle = 'rgba(157,255,200,0.6)'; c.lineWidth = 1.3 * u;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(157,255,200,0.2)'; c.beginPath(); c.arc(cx, cy, R / 2, 0, Math.PI * 2); c.moveTo(cx - R, cy); c.lineTo(cx + R, cy); c.moveTo(cx, cy - R); c.lineTo(cx, cy + R); c.stroke();
    const h = Math.atan2(p.fwd.x, -p.fwd.z), cs = Math.cos(h), sn = Math.sin(h);
    const plot = (pos, col, sq, big) => {
      const dx = pos.x - p.pos.x, dz = pos.z - p.pos.z;
      let rx = dx * cs + dz * sn, ry = -dx * sn + dz * cs;
      let m = Math.hypot(rx, ry) / range;
      if (m > 1) { rx /= m; ry /= m; m = 1; }
      const x = cx + (rx / range) * R, y = cy + (ry / range) * R;
      c.fillStyle = col;
      const q = (big ? 3.4 : 2.4) * u;
      if (sq) c.fillRect(x - q, y - q, q * 2, q * 2); else { c.beginPath(); c.arc(x, y, q, 0, Math.PI * 2); c.fill(); }
      return [x, y];
    };
    for (const e of g.grounds) if (e.alive) plot(e.pos, e.team === 1 ? (e.objective ? YEL : 'rgba(255,90,74,0.8)') : '#8fe8ff', true);
    for (const e of g.aircraft) {
      if (!e.alive || e === p) continue;
      const [x, y] = plot(e.pos, e.team === 1 ? RED : BLU, false, e.kind !== 'fighter');
      if (e === tgt) { c.strokeStyle = '#fff'; c.lineWidth = 1.2 * u; c.beginPath(); c.arc(x, y, 5.5 * u, 0, Math.PI * 2); c.stroke(); }
    }
    for (const m of g.missiles) if (m.target === p) plot(m.pos, '#fff', false);
    if (g.navPoint) plot(g.navPoint, YEL, true, true);
    c.fillStyle = HUDC; c.beginPath(); c.moveTo(cx, cy - 6 * u); c.lineTo(cx + 4.5 * u, cy + 5 * u); c.lineTo(cx - 4.5 * u, cy + 5 * u); c.closePath(); c.fill();
    // north tick
    const nx = cx + Math.sin(-h) * (R + 8 * u), ny = cy - Math.cos(-h) * (R + 8 * u);
    c.font = `700 ${Math.round(10 * u)}px Arial`; c.textAlign = 'center'; c.fillStyle = 'rgba(157,255,200,0.8)'; c.fillText('N', nx, ny);
  }
  wrap(c, text, maxW) {
    const words = String(text).split(' '), out = []; let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    }
    if (line) out.push(line);
    return out.length ? out : [''];
  }
}
