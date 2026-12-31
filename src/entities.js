// Aircraft and ground units: flight model, damage model, weapons.
import * as THREE from 'three';
import { WEAPONS, SAM_MISSILE } from './data.js';
import { buildGround, GROUND, setSweep } from './models.js';
import { sfx } from './audio.js';

const V = THREE.Vector3;
const Y = new V(0, 1, 0);
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new V(), _v2 = new V(), _v3 = new V();
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const BULLET_SPEED = 1050;

export class Aircraft {
  constructor(g, o) {
    this.g = g; this.isAircraft = true;
    this.kind = o.kind || 'fighter'; this.team = o.team; this.isPlayer = !!o.isPlayer;
    this.name = o.name || 'Bandit'; this.jet = o.jet; this.stats = o.stats;
    this.pos = new V(o.x, o.y, o.z); this.aim = this.pos;
    this.quat = new THREE.Quaternion().setFromAxisAngle(Y, -(o.heading || 0));
    this.fwd = new V(); this.up = new V(); this.right = new V();
    this.axes();
    this.speed = o.speed || this.stats.maxSpeed * 0.62;
    this.vel = this.fwd.clone().multiplyScalar(this.speed);
    this.throttle = 0.8; this.ab = false;
    this.hp = this.maxHp = Math.round(this.stats.hp * (o.hpMul || 1));
    this.parts = { engine: 1, wingL: 1, wingR: 1, tail: 1 };
    this.burn = 0;
    this.input = { pitch: 0, roll: 0, yaw: 0, throttle: 0.8, ab: false, brake: false, gun: false };
    this.cp = 0; this.cr = 0; this.cy = 0; this.gload = 1; this.stalled = false;
    this.radius = o.radius || 9;
    const gun = o.gun === undefined ? this.jet.gun : o.gun;
    this.gun = gun ? { def: gun, heat: 0, acc: 1, ammo: gun.ammo, over: false } : null;
    this.slots = o.slots || [];
    this.slot = 0; this.lockT = 0; this.locked = false; this.target = null;
    this.flares = o.flares === undefined ? 8 : o.flares; this.maxFlares = this.flares; this.flareCd = 0;
    this.incoming = 0; this.threat = null;
    this.alive = true; this.dying = 0; this.removed = false;
    this.mesh = o.mesh; this.mesh.position.copy(this.pos); this.mesh.quaternion.copy(this.quat);
    g.scene.add(this.mesh);
    this.trailColor = o.trailColor || null;
    this.role = o.role || 'fighter'; this.protect = o.protect || null; this.prefer = o.prefer || null;
    this.waypoints = o.waypoints || null; this.wp = 0; this.arrived = false; this.cruise = o.cruise || 0;
    this.essential = !!o.essential;
    this.kills = 0; this.lastHitBy = null; this.fxT = 0; this.jinkT = 0; this.turretCd = Math.random() * 2; this.turretBurst = 0;
    this.half = (this.jet.shape ? this.jet.shape.L : 14) / 2;
    this.tip = this.jet.shape.tip; // wingtip: outboard, up, behind the nose
    this.ai = null;
  }
  axes() {
    this.fwd.set(0, 0, -1).applyQuaternion(this.quat);
    this.up.set(0, 1, 0).applyQuaternion(this.quat);
    this.right.set(1, 0, 0).applyQuaternion(this.quat);
  }

  update(dt) {
    if (!this.alive) return this.updateDying(dt);
    const g = this.g, s = this.stats, inp = this.input, fx = g.fx;
    const k = Math.min(1, dt * (this.easy ? 6.5 : 7)); // easy mode: softer, steadier stick response
    this.cp += (clamp(inp.pitch, -1, 1) - this.cp) * k;
    this.cr += (clamp(inp.roll, -1, 1) - this.cr) * k;
    this.cy += (clamp(inp.yaw, -1, 1) - this.cy) * k;
    this.throttle += clamp(inp.throttle - this.throttle, -dt * 1.2, dt * 1.2);
    this.ab = inp.ab && this.parts.engine > 0.3;
    const v = this.speed;
    const engF = 0.45 + 0.55 * this.parts.engine;
    const wingF = 0.55 + 0.45 * Math.min(this.parts.wingL, this.parts.wingR);
    const tailF = 0.5 + 0.5 * this.parts.tail;
    let cf = v < s.corner ? Math.max(0.2, v / s.corner) : Math.pow(s.corner / v, 0.55);
    if (this.easy) cf = Math.max(cf, 0.8); // easy mode keeps the jet agile at any speed
    this.stalled = v < s.stall;
    let pitchRate;
    if (this.easy) {
      // Direction steering: the stick points the nose (left/right = turn, up/down = climb/dive).
      // Heading and pitch are driven in the horizon frame; the bank is flown automatically.
      const auth = s.turn * cf * wingF * tailF * (this.stalled ? 0.35 : 1);
      let tx = this.cr, ty = this.cp;
      const m = Math.hypot(tx, ty);
      if (m > 1) { tx /= m; ty /= m; }
      // gunnery: holding the trigger slows the turn right down for fine aiming inside the gun circle
      const fine = inp.gun ? 0.42 : 1;
      let yr = (tx * auth * 1.2 + this.cy * 0.3 * cf) * fine, pr = ty * auth * 1.1 * fine;
      const pa0 = Math.asin(clamp(this.fwd.y, -1, 1));
      // over the top or very steep: steer in the aircraft's own frame so loops and flips work
      const free = this.up.y < 0.25 || Math.abs(this.fwd.y) > 0.85;
      // flight help: settle to level flight when the stick is released near the horizon
      if (!free && Math.abs(ty) < 0.06 && Math.abs(pa0) < 0.22) pr = clamp(-pa0 * 1.2, -0.25, 0.25);
      // gun tracking: while firing, the nose is drawn onto the target's lead point
      this.tracking = false;
      const tg = this.target;
      if (inp.gun && tg && tg.alive && tg.isAircraft) {
        g.leadPoint(this, tg, _v2);
        _v2.sub(this.pos);
        const d = _v2.length();
        _v2.normalize();
        const off = _v2.angleTo(this.fwd);
        if (d < 1700 && off < 0.5) {
          const kx = _v2.dot(this.right), ky = _v2.dot(this.up), cb = Math.cos(free ? 0 : Math.atan2(-this.right.y, this.up.y)), sb = Math.sin(free ? 0 : Math.atan2(-this.right.y, this.up.y));
          const pull = off < g.aimCone ? 3.0 : 1.7; // light magnetism; strongest once the target is inside the circle
          yr += clamp((kx * cb + ky * sb) * pull, -auth * 0.9, auth * 0.9);
          pr += clamp((ky * cb - kx * sb) * pull, -auth * 0.9, auth * 0.9);
          this.tracking = true;
        }
      }
      if (free) {
        this.quat.multiply(_q.setFromEuler(_e.set(pr * dt, -yr * dt, 0, 'XYZ')));
      } else {
        this.quat.premultiply(_q.setFromAxisAngle(Y, -yr * dt));
        _v.set(-this.fwd.z, 0, this.fwd.x);
        if (_v.lengthSq() > 1e-6) this.quat.premultiply(_q.setFromAxisAngle(_v.normalize(), pr * dt));
        this.axes();
        const bank = Math.atan2(-this.right.y, this.up.y);
        const want = clamp(tx * 1.05, -1.05, 1.05) + (this.parts.wingR - this.parts.wingL) * 0.25;
        const rr = clamp((want - bank) * 4.6, -s.roll, s.roll);
        this.quat.multiply(_q.setFromAxisAngle(_v.set(0, 0, 1), -rr * dt));
      }
      pitchRate = Math.hypot(yr, pr);
    } else {
      pitchRate = this.cp * s.turn * cf * wingF * tailF * (this.stalled ? 0.35 : 1);
      if (pitchRate < 0) pitchRate *= 0.5;
      const rollRate = this.cr * s.roll * clamp(v / (s.corner * 0.7), 0.3, 1) * (0.6 + 0.4 * wingF) + (this.parts.wingL - this.parts.wingR) * 0.3;
      const yawRate = this.cy * Math.min(0.35, s.turn * 0.6) * cf;
      _q.setFromEuler(_e.set(pitchRate * dt, -yawRate * dt, -rollRate * dt, 'XYZ'));
      this.quat.multiply(_q);
    }
    if (this.stalled) {
      _v.set(0, -1, 0).cross(this.fwd).negate(); // fwd x down
      if (_v.lengthSq() > 1e-4) this.quat.premultiply(_q.setFromAxisAngle(_v.normalize(), dt * (0.35 + 0.8 * (1 - v / s.stall))));
    }
    this.quat.normalize();
    this.axes();

    let T = s.accel * engF * (this.ab ? (this.boostMode ? 1.4 : 1) : 0.1 + 0.6 * this.throttle);
    if (this.easy && v < s.stall * 1.7) T = Math.max(T, s.accel * engF * 1.2); // flight help: the engine spools up before a stall
    T *= clamp((15000 - this.pos.y) / 4000, 0.15, 1);
    const drag = s.accel * (v / s.maxSpeed) * (v / s.maxSpeed) * (inp.brake ? 2.8 : 1);
    const pn = pitchRate / s.turn;
    const induced = s.accel * (this.easy ? 0.85 : 1.5) * pn * pn;
    this.speed = clamp(v + (T - drag - induced - 9.81 * this.fwd.y * (this.easy ? 0.7 : 1)) * dt, this.easy ? s.stall * 1.15 : 25, s.maxSpeed * 1.25);
    this.vel.copy(this.fwd).multiplyScalar(this.speed);
    if (this.stalled) this.vel.y -= (s.stall - v) * 1.2 + 8;
    this.pos.addScaledVector(this.vel, dt);
    this.gload = (pitchRate * v) / 9.81 + (this.easy ? 1 : this.up.y);

    // terrain
    const h = g.world.surfaceAt(this.pos.x, this.pos.z);
    if (this.pos.y < h + 3) {
      if (this.isPlayer && g.cheats.god) { this.pos.y = h + 3; if (this.fwd.y < 0.05) this.quat.premultiply(_q.setFromAxisAngle(this.right, 0.25)); }
      else { this.pos.y = h + 2; this.crashed = true; this.hp = 0; this.kill(this.lastHitBy, true); return; }
    }

    // weapons
    if (this.gun) {
      const gn = this.gun;
      if (inp.gun && !gn.over && gn.ammo > 0) this.fireGun(dt);
      else { gn.acc = Math.min(1, gn.acc + dt * gn.def.rof); gn.heat = Math.max(0, gn.heat - dt * 0.3); }
      if (gn.over && gn.heat < 0.35) gn.over = false;
    }
    for (const sl of this.slots) if (sl.cd > 0) sl.cd -= dt;
    if (this.flareCd > 0) this.flareCd -= dt;
    this.updateLock(dt);
    if (this.kind === 'bomber') this.updateTurret(dt);
    if (this.jinkT > 0) this.jinkT -= dt;

    // visuals
    this.mesh.position.copy(this.pos); this.mesh.quaternion.copy(this.quat);
    if (this.mesh.userData.swing) { this.sweep = (this.sweep || 0) + (clamp((this.speed - 130) / 170, 0, 1) * 46 - (this.sweep || 0)) * Math.min(1, dt * 1.5); setSweep(this.mesh, this.sweep); }
    const fl = this.mesh.userData.flames;
    if (fl && fl.length) {
      const len = this.ab ? 7.5 + Math.random() * 1.2 : 0.3 + this.throttle * 1.3;
      const wd = this.ab ? 1 : 0.62;
      for (const f of fl) f.scale.set(wd, wd, len);
    }
    this.fxT -= dt;
    if (this.fxT <= 0) {
      this.fxT = this.isPlayer ? 0.03 : 0.07;
      const hpF = this.hp / this.maxHp;
      if (this.burn > 0) { _v.copy(this.pos).addScaledVector(this.fwd, -this.half); fx.flame(_v, 7); fx.trail(_v, 0.08, 0.08, 0.08, 7, 2.2, 0.7); }
      else if (hpF < 0.5) { _v.copy(this.pos).addScaledVector(this.fwd, -this.half); fx.trail(_v, 0.16, 0.16, 0.17, 5, 1.8, hpF < 0.25 ? 0.7 : 0.4); }
      if (this.trailColor && (this.isPlayer || Math.abs(this.gload) > 5)) {
        const a = clamp((Math.abs(this.gload) - 2.5) / 6, 0.08, 0.6);
        const c = this.trailColor;
        for (const sg of [1, -1]) {
          _v.copy(this.pos).addScaledVector(this.right, sg * this.tip[0]).addScaledVector(this.up, this.tip[1]).addScaledVector(this.fwd, this.half - this.tip[2]);
          fx.trail(_v, c.r, c.g, c.b, 1.6, 1.3, a);
        }
      }
    }
    if (this.burn > 0) { this.burn -= dt; this.hp -= this.maxHp * 0.025 * dt; if (this.hp <= 0) this.kill(this.lastHitBy); }
  }

  updateDying(dt) {
    if (this.removed) return;
    const g = this.g;
    this.dying -= dt;
    this.vel.y -= 14 * dt;
    this.vel.multiplyScalar(1 - 0.15 * dt);
    this.pos.addScaledVector(this.vel, dt);
    this.quat.multiply(_q.setFromEuler(_e.set(-0.5 * dt, 0, -3.2 * dt * (this.spin || 1))));
    this.axes();
    this.mesh.position.copy(this.pos); this.mesh.quaternion.copy(this.quat);
    this.fxT -= dt;
    if (this.fxT <= 0) { this.fxT = 0.04; g.fx.flame(this.pos, 9); g.fx.trail(this.pos, 0.07, 0.07, 0.07, 9, 2.6, 0.8); }
    if (this.pos.y < g.world.surfaceAt(this.pos.x, this.pos.z) + 2 || this.dying <= 0) {
      g.boom(this.pos, 1.6);
      this.remove();
    }
  }
  remove() {
    if (this.removed) return;
    this.removed = true;
    this.g.scene.remove(this.mesh);
  }

  damage(d, src, hitPos) {
    if (!this.alive) return;
    if (this.isPlayer) { if (this.g.cheats.god) return; d *= this.g.dmgMul; }
    else if (this.kind !== 'fighter' && !(src && src.isPlayer)) d *= 0.3; // heavies shrug off AI fire so the player decides the outcome
    this.hp -= d;
    if (src) this.lastHitBy = src;
    this.jinkT = 1.6;
    let part;
    if (hitPos) {
      _v3.copy(hitPos).sub(this.pos).applyQuaternion(_q.copy(this.quat).invert());
      part = _v3.x > 2 ? 'wingR' : _v3.x < -2 ? 'wingL' : _v3.z > 1.5 ? (Math.random() < 0.5 ? 'engine' : 'tail') : null;
    } else part = ['engine', 'wingL', 'wingR', 'tail'][(Math.random() * 4) | 0];
    if (part) {
      this.parts[part] = Math.max(0, this.parts[part] - d / (this.maxHp * 0.55));
      if (part === 'engine' && this.parts.engine < 0.45 && Math.random() < 0.3) this.burn = 6;
    }
    if (this.isPlayer) this.g.onPlayerHit(d);
    else if (this.ai && this.kind === 'fighter' && src && src.isAircraft && src.team !== this.team && src.alive && Math.random() < 0.35) { this.ai.target = src; this.ai.think = 4; }
    if (this.hp <= 0) this.kill(src);
  }
  kill(src, crash) {
    if (!this.alive) return;
    this.alive = false; this.hp = 0;
    this.dying = crash ? 0 : this.kind === 'fighter' ? 4.5 : 7;
    this.spin = Math.random() < 0.5 ? 1 : -1;
    this.g.boom(this.pos, this.kind === 'fighter' ? 1.3 : 2.4);
    if (crash) this.remove();
    this.g.onKill(this, src || this.lastHitBy, crash);
  }

  fireGun(dt) {
    const gn = this.gun, g = this.g, d = gn.def;
    gn.acc += dt * d.rof;
    let n = Math.floor(gn.acc);
    if (n <= 0) return;
    gn.acc -= n;
    // aim assist: converge on the lead point when it is close to the boresight
    let dir = this.fwd;
    if (this.isPlayer && g.assist && this.target && this.target.alive) {
      g.leadPoint(this, this.target, _v2);
      _v2.sub(this.pos);
      const dist = _v2.length();
      _v2.normalize();
      g.inCircle = dist < 1700 && _v2.angleTo(this.fwd) < g.aimCone;
      if (g.inCircle) dir = _v3.copy(this.fwd).lerp(_v2, this.easy ? 1 : 0.75).normalize();
    }
    const unlimited = true; // guns never run dry; heat is the limit (Gun upgrades give longer bursts)
    while (n-- > 0 && gn.ammo > 0) {
      _v.copy(this.pos).addScaledVector(this.fwd, this.half + 1).addScaledVector(this.up, -0.4);
      const sp = d.spread;
      const vx = dir.x + (Math.random() - 0.5) * 2 * sp, vy = dir.y + (Math.random() - 0.5) * 2 * sp, vz = dir.z + (Math.random() - 0.5) * 2 * sp;
      const bs = BULLET_SPEED + this.speed;
      g.bullets.add(_v.x, _v.y, _v.z, vx * bs, vy * bs, vz * bs, 1.5, d.dmg * this.stats.gunDmg * (this.isPlayer && this.easy ? 0.5 : 0.3), this.team, this);
      if (!unlimited) gn.ammo--;
      gn.heat += d.heat * this.stats.gunHeat * 0.5;
    }
    if (gn.heat >= 1) { gn.heat = 1; gn.over = true; }
    if (this.isPlayer) { sfx.gun(); g.shake = Math.max(g.shake, this.easy ? 0.06 : 0.25); }
    else if (g.distToPlayer(this.pos) < 900) sfx.gun();
    g.fx.glow(_v, 9, 1, 0.8, 0.4);
  }

  updateTurret(dt) {
    const g = this.g;
    this.turretCd -= dt;
    if (this.turretCd > 0) return;
    const t = g.nearestEnemy(this, 1100, true);
    if (!t) { this.turretCd = 0.6; return; }
    if (this.turretBurst <= 0) this.turretBurst = 10;
    this.turretBurst--;
    this.turretCd = this.turretBurst <= 0 ? 1.6 + Math.random() * 1.4 : 0.09;
    _v.subVectors(t.pos, this.pos);
    const dist = _v.length();
    _v.addScaledVector(t.vel, dist / 900).addScaledVector(this.vel, -dist / 900);
    const er = dist * 0.035;
    _v.x += (Math.random() - 0.5) * er; _v.y += (Math.random() - 0.5) * er; _v.z += (Math.random() - 0.5) * er;
    _v.normalize().multiplyScalar(900).add(this.vel);
    g.bullets.add(this.pos.x, this.pos.y + 3, this.pos.z, _v.x, _v.y, _v.z, 1.4, 3, this.team, this);
  }

  curSlot() { return this.slots[this.slot]; }
  updateLock(dt) {
    const sl = this.slots[this.slot], t = this.target;
    let ok = false, stealth = 1;
    if (sl && sl.count > 0 && t && t.alive && (sl.def.kind === 'ir' || sl.def.kind === 'radar' || sl.def.kind === 'agm')) {
      if ((sl.def.kind === 'agm') === !t.isAircraft) {
        _v.subVectors(t.pos, this.pos);
        const dist = _v.length();
        if (dist < sl.def.range * this.stats.lockRange && this.fwd.angleTo(_v) < sl.def.cone * (this.isPlayer && this.easy ? 1.5 : 1) && this.g.world.los(this.pos, t.pos)) {
          ok = true; stealth = (t.stats && t.stats.stealth) || 1;
        }
      }
    }
    if (ok) this.lockT = Math.min(1, this.lockT + dt / (sl.def.lockTime * this.stats.lockTime * stealth * (this.isPlayer && this.easy ? 0.55 : 1)));
    else this.lockT = Math.max(0, this.lockT - dt * 1.5);
    this.locked = ok && this.lockT >= 1;
  }
  fireSlot() {
    const sl = this.slots[this.slot];
    if (!sl || sl.count <= 0 || sl.cd > 0) return false;
    const d = sl.def;
    if (d.kind === 'ir' || d.kind === 'radar' || d.kind === 'agm') {
      if (!this.locked || !this.target || !this.target.alive) return false;
      this.g.spawnMissile(this, d, this.target); sl.cd = 0.7;
    } else if (d.kind === 'rocket') { this.g.spawnMissile(this, d, null); sl.cd = 0.12; }
    else if (d.kind === 'bomb') { this.g.spawnBomb(this, d); sl.cd = 0.28; }
    if (!(this.isPlayer && this.g.cheats.ammo)) sl.count--;
    return true;
  }
  dropFlare() {
    if (this.flares <= 0 || this.flareCd > 0 || !this.alive) return false;
    if (!(this.isPlayer && this.g.cheats.ammo)) this.flares--;
    this.flareCd = 0.55;
    this.g.spawnFlare(this);
    return true;
  }
}

export function makeSlots(jet, a, b) {
  const out = [];
  const mk = (id, hard, mul) => {
    const def = WEAPONS[id];
    if (!def || !hard) return;
    const n = hard * def.per * (def.kind === 'bomb' && mul ? 2 : 1);
    out.push({ def, count: n, max: n, cd: 0 });
  };
  mk(a, jet.hard[0]); mk(b, jet.hard[1], jet.attacker);
  return out;
}

export class GroundUnit {
  constructor(g, kind, team, x, z, o = {}) {
    this.g = g; this.isAircraft = false; this.kind = kind; this.team = team;
    const def = GROUND[kind];
    const naval = kind === 'ship' || kind === 'cargo';
    const site = o.exact ? { x, z, y: naval ? 0 : g.world.surfaceAt(x, z) } : g.world.findSite(x, z, naval);
    this.pos = new V(site.x, site.y, site.z);
    this.vel = new V();
    this.hp = this.maxHp = Math.round(def.hp * (o.hpMul || 1));
    this.radius = def.radius; this.name = o.name || def.name;
    this.alive = true; this.essential = !!o.essential;
    this.cd = 3 + Math.random() * 6; this.burst = 0; this.bcd = 0;
    this.skill = o.skill === undefined ? 0.5 : o.skill;
    this.armed = kind === 'sam' || kind === 'aaa' || kind === 'ship';
    this.mesh = buildGround(kind, team);
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = o.rot === undefined ? Math.random() * 6.28 : o.rot;
    this.aim = new V(this.pos.x, this.pos.y + def.radius * 0.5, this.pos.z);
    g.scene.add(this.mesh);
  }
  update(dt) {
    if (!this.alive || !this.armed) return;
    const g = this.g;
    if (this.kind === 'sam' || this.kind === 'ship') {
      this.cd -= dt;
      if (this.cd <= 0) {
        const t = g.nearestEnemy(this, SAM_MISSILE.range, true, g.samCeiling);
        if (t && g.world.los(this.aim, t.pos)) {
          g.spawnMissile(this, SAM_MISSILE, t);
          this.cd = (this.kind === 'ship' ? 15 : 11) - this.skill * 4 + Math.random() * 4;
        } else this.cd = 1.2;
      }
    }
    if (this.kind === 'aaa' || this.kind === 'ship') {
      this.bcd -= dt;
      if (this.bcd <= 0) {
        const t = g.nearestEnemy(this, 2600, true, g.samCeiling);
        if (!t) { this.bcd = 0.8; return; }
        if (this.burst <= 0) this.burst = 9;
        this.burst--;
        this.bcd = this.burst <= 0 ? 2.6 - this.skill + Math.random() : 0.1;
        _v.subVectors(t.pos, this.aim);
        const dist = _v.length(), tt = dist / 850;
        _v.addScaledVector(t.vel, tt);
        const er = dist * (0.07 - 0.04 * this.skill);
        _v.x += (Math.random() - 0.5) * er; _v.y += (Math.random() - 0.5) * er; _v.z += (Math.random() - 0.5) * er;
        if (Math.random() < 0.25) { _v2.copy(this.aim).add(_v); g.fx.flak(_v2); }
        _v.normalize().multiplyScalar(850);
        g.bullets.add(this.aim.x, this.aim.y + 4, this.aim.z, _v.x, _v.y, _v.z, 3, 5, this.team, this);
      }
    }
  }
  damage(d, src) {
    if (!this.alive) return;
    this.hp -= d;
    if (this.hp <= 0) this.kill(src);
  }
  kill(src) {
    if (!this.alive) return;
    this.alive = false; this.hp = 0;
    const g = this.g;
    g.boom(this.aim, this.radius > 20 ? 3 : 1.8);
    this.mesh.scale.y = 0.35;
    this.mesh.traverse((o) => { if (o.material) { o.material = WRECK; } });
    g.smokers.push({ pos: this.aim.clone(), t: 30, size: this.radius > 20 ? 30 : 16 });
    g.onKill(this, src, false);
  }
}
const WRECK = new THREE.MeshLambertMaterial({ color: 0x1c1b1a });
