// AI pilots: dogfighting, escorting, striking, route flying.
import * as THREE from 'three';
import { clamp, BULLET_SPEED } from './entities.js';

const V = THREE.Vector3;
const _d = new V(), _a = new V(), _b = new V();
const LOOK = [1.2, 2.3, 3.5, 5]; // seconds of flight path checked for terrain
const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class AIPilot {
  constructor(ac, skill = 0.5) {
    this.ac = ac; this.skill = skill;
    this.think = Math.random();
    this.target = null;
    this.msCd = 5 + Math.random() * 8;
    this.err = new V();
    this.maxIn = 0.5 + 0.42 * skill; // share of the jet's best turn rate this pilot dares to use; only aces fly at the limit
    this.offset = new V((Math.random() - 0.5) * 700, 80 + Math.random() * 160, 250 + Math.random() * 300);
    this.jink = new V(); this.jinkSet = 0;
    this.orbit = Math.random() * 6.28;
    this.extend = 0; this.burst = 0;
  }

  update(dt, g) {
    const ac = this.ac, inp = ac.input;
    inp.gun = false; inp.brake = false; inp.ab = false; inp.yaw = 0;
    if (ac.kind !== 'fighter') return this.route(dt, g);

    // --- survival first: terrain
    const w = g.world;
    const minAlt = g.aiMinAlt;
    const alt = ac.pos.y - w.surfaceAt(ac.pos.x, ac.pos.z);
    let low = alt; for (const s of LOOK) low = Math.min(low, ac.pos.y + ac.vel.y * s - w.surfaceAt(ac.pos.x + ac.vel.x * s, ac.pos.z + ac.vel.z * s));
    if (low < minAlt) {
      const k = 1 / Math.max(0.08, Math.sqrt(1 - ac.fwd.y * ac.fwd.y)), up = ac.up.y * k, side = ac.right.y * k; // bank against the horizon, also in a steep dive
      inp.roll = up < 0 ? Math.sign(side || 1) : clamp(side * 3, -1, 1);
      inp.pitch = up > 0.45 ? 1 : 0.1;
      this.pace(ac.stats.corner * 1.25); // not too fast, or the pull-up gets too wide
      return;
    }
    if (ac.pos.y > 12500) { _a.copy(ac.pos).addScaledVector(ac.fwd, 2000); _a.y = 9000; this.steerTo(_a); inp.throttle = 0.8; return; }
    if (w.outOfBounds(ac.pos, 2200)) {
      _a.set(0, Math.max(ac.pos.y, w.map.base + 1500), 0);
      this.autopilot(_a, 1.0, ac.stats.maxSpeed * 0.75);
      return;
    }

    // nobody drifts out of the battle: far from the player, head back
    const pl = g.nearestPilot(ac.pos);
    if (pl && pl !== ac && !(ac.protect && ac.protect.alive) && ac.role !== 'striker' && !ac.prefer && ac.pos.distanceTo(pl.pos) > 11000) { this.autopilot(pl.pos, 1.0, 1e3); return; }

    this.think -= dt;
    if (this.think <= 0) {
      this.think = 0.5 + Math.random() * 0.7;
      this.pickTarget(g);
      this.err.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(2);
    }

    // --- missile defence
    if (ac.incoming > 0 && ac.threat) {
      const md = ac.threat.pos.distanceTo(ac.pos);
      if (md < 2600) {
        if (ac.flares > 0 && ac.flareCd <= 0 && Math.random() < (0.5 + 1.5 * this.skill) * dt) ac.dropFlare();
        _a.copy(ac.threat.dir).cross(_b.set(0, 1, 0));
        if (_a.dot(ac.fwd) < 0) _a.negate();
        _a.multiplyScalar(1500).add(ac.pos); _a.y = ac.pos.y - 200;
        this.steerTo(_a);
        inp.throttle = 1; inp.ab = true;
        return;
      }
    }
    // --- being shot: jink
    if (ac.jinkT > 0 && this.skill > 0.55) {
      if (this.jinkSet <= 0) { this.jink.set(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize(); this.jinkSet = 1.2; }
      this.jinkSet -= dt;
      _a.copy(ac.pos).addScaledVector(ac.fwd, 500).addScaledVector(this.jink, 900);
      this.steerTo(_a);
      inp.throttle = 1; inp.ab = true;
      return;
    }

    const t = this.target;
    if (!t || !t.alive) { ac.target = null; return this.cruise(dt, g); }
    ac.target = t;
    _d.subVectors(t.pos, ac.pos);
    const dist = _d.length();

    if (!t.isAircraft) return this.strike(dt, g, t, dist);

    if (this.extend > 0) { // separate after a merge
      this.extend -= dt;
      _a.copy(ac.pos).addScaledVector(ac.fwd, 1500); _a.y = ac.pos.y + 100;
      this.steerTo(_a); inp.throttle = 1; inp.ab = true;
      return;
    }
    // aim point
    if (dist < 1600) {
      const tt = dist / BULLET_SPEED;
      _a.copy(t.pos).addScaledVector(t.vel, tt).addScaledVector(ac.vel, -tt);
    } else _a.copy(t.pos);
    _a.addScaledVector(this.err, dist * 0.09 * (1 - this.skill) * (1 - this.skill));
    // head-on pass: weaker pilots refuse the joust and slide past instead
    const headOn = dist < 1300 && t.fwd.dot(_d) < -0.8 * dist && ac.fwd.dot(_d) > 0.8 * dist;
    if (headOn && this.skill < 0.7) _a.addScaledVector(ac.right, this.offset.x > 0 ? 260 : -260).addScaledVector(ac.up, 120);
    const ang = this.steerTo(_a);
    this.burst -= dt;
    if (this.burst < -0.5 - (1 - this.skill)) this.burst = 0.5 + this.skill;
    if (dist < 1050 && ang < 0.045 + 0.04 * (1 - this.skill) && this.burst > 0 && !(headOn && this.skill < 0.7)) inp.gun = !ac.gun.over;
    this.msCd -= dt;
    if (ac.locked && this.msCd <= 0 && dist > 450 && (t.incoming < 1 || this.skill > 0.85)) {
      if (ac.fireSlot()) this.msCd = 16 - 9 * this.skill + Math.random() * 5;
    }
    // sprint while far away, then come down to the speed at which this jet turns best
    const best = ac.stats.corner; let want = dist > 3800 ? 1e4 : best * (1.1 + 0.5 * clamp((dist - 900) / 2900, 0, 1));
    if (dist < 420 && ang < 0.5) want = Math.min(want, t.speed); // stay behind, do not overshoot
    else if (ac.fwd.dot(t.fwd) > 0.5) want = Math.max(want, t.speed * 1.03); // keep up with a target that runs
    this.pace(want);
    if (dist < 130) this.extend = 1.5 + Math.random();
  }

  // engine and brake for a wanted speed. Weaker pilots forget the afterburner in a turning fight and lose their speed.
  pace(want) {
    const inp = this.ac.input, d = want - this.ac.speed;
    inp.throttle = clamp(0.75 + d * 0.01, 0.1, 1); inp.ab = d > 25 && (this.skill > 0.6 || d > 90); inp.brake = d < -45;
  }

  strike(dt, g, t, dist) {
    const ac = this.ac, inp = ac.input;
    if (this.extend > 0) {
      this.extend -= dt;
      _a.copy(ac.pos).addScaledVector(ac.fwd, 2500); _a.y = Math.max(t.pos.y + 900, g.strikeTop);
      this.autopilot(_a, 1.0, ac.stats.maxSpeed * 0.7);
      return;
    }
    const far = g.strikeTop ? Math.hypot(_d.x, _d.z) > 3300 : dist > 2500; _a.copy(t.pos); _a.y = far ? Math.max(t.pos.y + 500, g.strikeTop) : t.pos.y + 10;
    const ang = this.steerTo(_a);
    inp.throttle = 0.8;
    if (dist < 1100 && ang < 0.05) inp.gun = !ac.gun.over;
    this.msCd -= dt;
    if (ac.locked && this.msCd <= 0) { if (ac.fireSlot()) this.msCd = 5 + Math.random() * 3; }
    if (dist < 500) this.extend = 7;
  }

  cruise(dt, g) {
    const ac = this.ac;
    const p = ac.protect && ac.protect.alive ? ac.protect : null;
    if (p) {
      _a.copy(p.pos).addScaledVector(p.right, this.offset.x).addScaledVector(p.fwd, -this.offset.z + 600);
      _a.y += this.offset.y;
      const far = _a.distanceTo(ac.pos);
      this.autopilot(_a, 1.0, clamp(p.speed + (far - 300) * 0.15, p.speed * 0.8, ac.stats.maxSpeed));
    } else {
      this.orbit += dt * 0.05;
      const c = g.focus;
      _a.set(c.x + Math.cos(this.orbit) * 2500, Math.max(c.y, g.world.map.base + 1200), c.z + Math.sin(this.orbit) * 2500);
      this.autopilot(_a, 1.0, ac.stats.maxSpeed * 0.6);
    }
  }

  // big aircraft following waypoints
  route(dt, g) {
    const ac = this.ac;
    if (ac.incoming > 0 && ac.flares > 0 && ac.flareCd <= 0 && Math.random() < dt * 1.2) ac.dropFlare();
    const wps = ac.waypoints;
    if (!wps || !wps.length) { _a.copy(ac.pos).addScaledVector(ac.fwd, 3000); this.autopilot(_a, 0.5, ac.cruise); return; }
    const wp = wps[Math.min(ac.wp, wps.length - 1)];
    const dx = wp.x - ac.pos.x, dz = wp.z - ac.pos.z;
    if (dx * dx + dz * dz < 700 * 700) {
      if (ac.wp < wps.length - 1) ac.wp++;
      else if (!ac.arrived) { ac.arrived = true; g.onArrive(ac); }
    }
    if (ac.arrived) { _a.copy(ac.pos).addScaledVector(ac.fwd, 3000); _a.y = wp.y; this.autopilot(_a, 0.5, ac.cruise); return; }
    this.autopilot(wp, 0.55, ac.cruise);
    // keep clear of terrain
    const ahead = g.world.surfaceAt(ac.pos.x + ac.vel.x * 6, ac.pos.z + ac.vel.z * 6);
    if (ac.pos.y - ahead < 350) ac.input.pitch = 0.8;
  }

  pickTarget(g) {
    const ac = this.ac;
    let best = null, bs = 1e12;
    const prot = ac.role === 'escort' && ac.protect && ac.protect.alive ? ac.protect : null;
    const list = ac.role === 'striker' ? g.grounds : g.aircraft;
    for (const t of list) {
      if (!t.alive || t.team === ac.team) continue;
      let d = t.pos.distanceTo(ac.pos);
      if (prot && t.pos.distanceTo(prot.pos) > 4500 && d > 2500) continue;
      if (ac.prefer && ac.prefer.includes(t.kind)) d *= 0.3;
      if (d < 6000) d *= 0.6 + 0.45 * ac.fwd.angleTo(_b.subVectors(t.pos, ac.pos)); // rather someone in front than someone behind
      if (t.isPilot) d *= g.playerThreat;
      if (t === this.target) d *= 0.8;
      else if (t.isAircraft) { let n = 0; for (const o of g.aircraft) if (o.alive && o.ai && o !== ac && o.team === ac.team && o.ai.target === t) n++; d *= 1 + 0.7 * n; if (t.isPilot && n >= 2) d *= 6; }
      if (d < bs) { bs = d; best = t; }
    }
    if (!best && ac.role === 'striker') {
      for (const t of g.aircraft) { if (!t.alive || t.team === ac.team) continue; const d = t.pos.distanceTo(ac.pos); if (d < bs) { bs = d; best = t; } }
    }
    if (best !== this.target) { ac.lockT = 0; }
    this.target = best;
    // pick a usable weapon slot for the target type
    if (best && ac.slots.length > 1) {
      const want = best.isAircraft ? ['ir', 'radar'] : ['agm'];
      const i = ac.slots.findIndex((s) => s.count > 0 && want.includes(s.def.kind));
      if (i >= 0) ac.slot = i;
    }
  }

  // roll-and-pull pursuit steering; returns angle off
  steerTo(p) {
    const ac = this.ac, inp = ac.input;
    _d.subVectors(p, ac.pos).normalize();
    const lx = _d.dot(ac.right), ly = _d.dot(ac.up), lz = _d.dot(ac.fwd);
    const ang = Math.acos(clamp(lz, -1, 1));
    const m = this.maxIn;
    if (ang < 0.12) {
      inp.pitch = clamp(ly * 10, -1, 1) * m;
      inp.yaw = clamp(lx * 10, -1, 1);
      inp.roll = clamp(lx * 4, -0.5, 0.5);
    } else {
      const rollErr = Math.atan2(lx, ly);
      inp.roll = clamp(rollErr * 2.2, -1, 1);
      const ar = Math.abs(rollErr);
      inp.pitch = ar < 0.9 ? clamp(ang * 2.5, 0.2, 1) * m : ar < 1.6 ? 0.25 : 0;
      inp.yaw = clamp(lx * 2, -0.6, 0.6);
    }
    return ang;
  }

  // gentle bank-and-yaw navigation
  autopilot(p, maxBank, speed) {
    const ac = this.ac, inp = ac.input;
    const dx = p.x - ac.pos.x, dz = p.z - ac.pos.z;
    const err = wrap(Math.atan2(dx, -dz) - Math.atan2(ac.fwd.x, -ac.fwd.z));
    const wantBank = clamp(err * 1.5, -maxBank, maxBank);
    const bank = Math.atan2(-ac.right.y, ac.up.y);
    inp.roll = clamp((wantBank - bank) * 2.5, -1, 1);
    inp.yaw = clamp(err * 2.5, -1, 1);
    const horiz = Math.hypot(dx, dz);
    const wantClimb = clamp((p.y - ac.pos.y) / Math.max(900, horiz * 0.6), -0.3, 0.3);
    inp.pitch = clamp((wantClimb - ac.fwd.y) * 5 + Math.abs(Math.sin(bank)) * Math.min(1, Math.abs(err)) * 0.9, -1, 1);
    inp.throttle = clamp(0.6 + (speed - ac.speed) * 0.03, 0.05, 1);
    inp.ab = ac.speed < speed - 50;
    inp.brake = ac.speed > speed + 40;
  }
}
