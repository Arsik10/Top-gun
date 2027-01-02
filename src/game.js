// Battle runtime: owns the scene, entities, projectiles, mission flow and camera.
import * as THREE from 'three';
import { World } from './world.js';
import { FX } from './fx.js';
import { Lamps } from './lights.js';
import { Cockpit } from './cockpit.js';
import { Aircraft, GroundUnit, makeSlots, clamp, BULLET_SPEED, EXPOSED } from './entities.js';
import { AIPilot } from './ai.js';
import { JET_BY_ID, computeStats, WEAPONS, TRAILS, jetsOfTier } from './data.js';
import { setDark, buildJet, buildBig, BIG_SHAPES, GROUND } from './models.js';
import { sfx } from './audio.js';
import { turnRate } from './flight.js';

const V = THREE.Vector3;
const _a = new V(), _b = new V(), _c = new V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4();
const NEG_Z = new V(0, 0, -1), RESPAWN = 10; // seconds until a downed pilot is back (co-op)
const ENEMY_PAINTS = [[0x7a3b34, 0x5a2f2a, 0x1c1c1c], [0x6b6f52, 0x4d523c, 0xb03a2e], [0x4a4f58, 0x33373e, 0xc23b3b], [0x8a7a5a, 0x5f5340, 0x7a1f1f]];
const ALLY_PAINT = [0x8d97a3, 0x737d8a, 0x2a57a8];
const missileGeo = new THREE.CylinderGeometry(0.28, 0.28, 3.6, 6).rotateX(Math.PI / 2);
const missileMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.4, metalness: 0.3 });
const bombMat = new THREE.MeshLambertMaterial({ color: 0x3c4638 });

class Bullets {
  constructor(max) {
    this.max = max; this.n = 0;
    for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'life', 'dmg']) this[k] = new Float32Array(max);
    this.team = new Uint8Array(max); this.owner = new Array(max);
  }
  add(x, y, z, vx, vy, vz, life, dmg, team, owner) {
    if (this.n >= this.max) return;
    const i = this.n++;
    this.x[i] = x; this.y[i] = y; this.z[i] = z; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz;
    this.life[i] = life; this.dmg[i] = dmg; this.team[i] = team; this.owner[i] = owner;
  }
  kill(i) {
    const l = --this.n;
    if (i !== l) {
      for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'life', 'dmg', 'team', 'owner']) this[k][i] = this[k][l];
    }
    this.owner[l] = null;
  }
  update(dt, g) {
    for (let i = this.n - 1; i >= 0; i--) {
      const px = this.x[i], py = this.y[i], pz = this.z[i];
      const sx = this.vx[i] * dt, sy = this.vy[i] * dt, sz = this.vz[i] * dt;
      this.vy[i] -= 6 * dt;
      this.life[i] -= dt;
      let dead = this.life[i] <= 0;
      if (!dead) {
        const sl2 = sx * sx + sy * sy + sz * sz;
        const list = g.targetsFor[this.team[i]];
        for (let j = 0; j < list.length; j++) {
          const t = list[j], p = t.aim;
          const tx = p.x - px, ty = p.y - py, tz = p.z - pz;
          const reach = t.radius + 70;
          if (tx * tx + ty * ty + tz * tz > reach * reach) continue;
          const u = clamp((tx * sx + ty * sy + tz * sz) / sl2, 0, 1);
          const cx = px + sx * u, cy = py + sy * u, cz = pz + sz * u;
          const dx = cx - p.x, dy = cy - p.y, dz = cz - p.z;
          if (dx * dx + dy * dy + dz * dz < t.radius * t.radius) {
            _a.set(cx, cy, cz);
            const o = this.owner[i];
            if (this.dmg[i] > 0) t.damage(this.dmg[i], o, _a);
            g.fx.spark(_a);
            if (o === g.player) { g.hitMarker = 0.12; sfx.hitMarker(); }
            dead = true; break;
          }
        }
        const ny = py + sy;
        if (!dead && ny < 3200) {
          const nx = px + sx, nz = pz + sz, h = g.world.heightAt(nx, nz);
          if (ny < h) { _a.set(nx, h, nz); g.fx.dust(_a); dead = true; }
          else if (g.world.map.water && ny < 0) { _a.set(nx, 0, nz); g.world.addRipple(nx, nz, 3.5, 0.35); if (Math.random() < 0.4) g.fx.splash(_a); dead = true; }
        }
      }
      if (dead) this.kill(i);
      else { this.x[i] = px + sx; this.y[i] = py + sy; this.z[i] = pz + sz; }
    }
  }
}

export class Game {
  constructor(mission, save, onEnd, renderer, net = null) {
    this.mission = mission; this.save = save; this.onEnd = onEnd;
    this.net = net; this.guest = !!net && !net.host; this.mate = null; // co-op (coop.js); the guest only shows what the host's mission does
    this.settings = save.s.settings; this.cheats = save.s.cheats;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 2, 300000);
    this.world = new World(this.scene, mission.map, mission.tod, mission.seed || 7, this.settings.quality, renderer, mission.sky);
    this.lamps = new Lamps(this.scene, this.world.tod.dark); setDark(this.world.tod.dark);
    if (renderer) this.world.makeEnvironment(renderer);
    this.fx = new FX(this.scene, this.settings.quality);
    this.aircraft = []; this.grounds = []; this.missiles = []; this.bombs = []; this.flares = []; this.smokers = [];
    this.bullets = new Bullets(700);
    this.targetsFor = [[], []];
    this.time = 0; this.phaseIdx = -1; this.phase = null; this.phaseTime = 0; this.objective = '';
    this.ended = false; this.finished = false; this.result = null; this.endTimer = 0;
    this.feed = []; this.radioMsg = null; this.shake = 0; this.hitMarker = 0; this.flash = 0;
    this.downs = 0; this.kills = 0; this.groundKills = 0; this.dmgTaken = 0; this.wave = 0;
    // roof(x, z): highest altitude their radar cannot see; alarm: they know you are here; strikeTop: height attackers dive from
    this.roof = null; this.alarm = false; this.strikeTop = 0; this.todo = []; this.aiMinAlt = 230; this.playerThreat = 1;
    this.aimCone = 0.13; // angular radius of the gun circle
    this.inCircle = false;
    this.boostMode = (this.settings.speed || 'boost') === 'boost'; // afterburner button and brake, or a manual throttle
    this.retarget = 0; this.zoom = 0; this.kick = 0; this.sway = new V(); this.look = { yaw: 0, pitch: 0, hold: 0 }; this.boost = 1; this.boostLock = false;
    // campaign difficulty setting (battle modes / special ops carry their own)
    const cd = mission.campaign ? this.settings.difficulty || 'normal' : 'normal';
    this.skillMul = cd === 'easy' ? 0.6 : cd === 'hard' ? 1.3 : 1;
    this.dmgMul = cd === 'easy' ? 0.6 : cd === 'hard' ? 1.35 : mission.mult ? (mission.mult < 1 ? 0.7 : mission.mult > 1.5 ? 1.3 : 1) : 1;
    this.focus = new V(0, this.world.map.base + 1800, 0);
    this.navPoint = null; this.navLabel = ''; this.warn = ''; this.timer = null;
    this.oob = 0; this.msSide = 1; this.peek = 0; this.camMode = save.s.settings.view === 'cockpit' ? 1 : 0; this.cockpit = null; this.allyN = 1; this.vars = {};
    this.camQ = new THREE.Quaternion();
    const st = mission.start || { x: 0, y: 2000, z: 6000, heading: 0 };
    this.addPlayer(this.guest ? beside(st) : st);
    if (mission.decor) mission.decor(this);
    if (net && net.host) this.addMate(net.mate, beside(st));
    if (mission.setup && !this.guest) mission.setup(this);
    // build this tier's shapes and paint now, so a new enemy wave does not stutter
    if (!mission.free) for (const id of jetsOfTier(mission.tier || 1)) if (!this.aircraft.some((a) => a.jet.id === id && a.team === 1)) { const c = ENEMY_PAINTS[(id.length * 3 + id.charCodeAt(1)) % ENEMY_PAINTS.length]; buildJet(JET_BY_ID[id], { colors: c, enemy: true, pat: c[0] === 0x4a4f58 ? 'splinter' : 'camo' }); }
    if (!this.guest) this.nextPhase();
    sfx.engineStart();
    if (net) net.attach(this);
  }

  // ---------- spawning ----------
  addPlayer(st) {
    const jet = this.save.currentJet(), js = this.save.jetState(jet.id);
    const trail = TRAILS.find((t) => t.id === js.trail) || TRAILS[0];
    const y = st.agl ? this.world.surfaceAt(st.x, st.z) + st.agl : st.y;
    const p = new Aircraft(this, {
      isPlayer: true, team: 0, name: 'You', jet, stats: computeStats(jet, js.up), x: st.x, y, z: st.z, heading: st.heading || 0,
      mesh: buildJet(jet, { paint: js.paint, emblem: js.emblem, hi: true }), slots: makeSlots(jet, js.a, js.b), flares: jet.flares,
      trailColor: new THREE.Color(trail.c), speed: st.speed,
    });
    p.arcade = true;
    this.player = p; this.aircraft.push(p);
    this.camQ.copy(p.quat);
    return p;
  }
  get pilots() { return this.mate ? [this.player, this.mate] : [this.player]; }
  get lead() { return !this.player.alive && this.mate && this.mate.alive ? this.mate : this.player; } // whoever is flying
  nearest(f) { let b = Infinity; for (const q of this.pilots) if (q.alive) b = Math.min(b, f(q)); return b === Infinity ? f(this.player) : b; } // smallest value among the pilots in the air
  // the friend: flown on the other device
  addMate(f, st) {
    const jet = JET_BY_ID[f.jet], trail = TRAILS.find((t) => t.id === f.trail) || TRAILS[0], y = st.agl ? this.world.surfaceAt(st.x, st.z) + st.agl : st.y;
    const p = new Aircraft(this, { isMate: true, remote: this.net.makeTrack(), team: 0, name: f.name, jet, stats: computeStats(jet, f.up), x: st.x, y, z: st.z, heading: st.heading || 0, mesh: buildJet(jet, { paint: f.paint, emblem: f.emblem }), slots: [], flares: jet.flares, trailColor: new THREE.Color(trail.c), speed: st.speed });
    this.mate = p; this.aircraft.push(p); return p;
  }
  // the guest puts up what the host announces
  addRemote(d) {
    const n = (v, a, b, e = 0) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, a, b) : e), name = typeof d.n === 'string' ? d.n.slice(0, 28) : undefined, x = n(d.x, -1e5, 1e5), y = n(d.y, -500, 30000, 2000), z = n(d.z, -1e5, 1e5), h = n(d.h, -7, 7), team = d.t === 1 ? 1 : 0;
    if (d.w === 'pilot') return this.mate || this.addMate(this.net.mate, { x, y, z, heading: h });
    if (d.w === 'ground') { if (!GROUND[d.j]) return null; const u = this.addGround(d.j, team, x, z, { exact: true, rot: n(d.h, -20, 20), name, hpMul: n(d.m, 0.05, 50, 1), essential: !!d.q, skill: 0 }); u.armed = false; u.objective = !!d.o; if (d.c) { u.mesh.scale.setScalar(n(d.c, 0.5, 4, 1)); u.radius = n(d.v, 3, 120, u.radius); } if (d.j === 'core') this.vars.core = u; return u; }
    let a = null; if (d.w === 'big') { if (!BIG_SHAPES[d.j]) return null; a = this.addBig(d.j, team, x, y, z, h, { name, hp: n(d.m, 1, 50000, 700), essential: !!d.q }); }
    else if (d.w === 'jet') a = this.addFighter(team, d.j, x, y, z, h, n(d.s, 0, 1, 0.5), { name, ace: !!d.a, hpMul: n(d.m, 0.05, 50, 1), num: typeof d.c === 'string' ? d.c.slice(0, 2) : undefined, role: d.r === 1 ? 'striker' : undefined, told: true });
    if (a) { a.ai = null; a.remote = this.net.makeTrack(); } return a;
  }
  addFighter(team, jetId, x, y, z, heading, skill, o = {}) {
    const jet = JET_BY_ID[jetId] || JET_BY_ID.sparrow;
    if (team === 1 && !o.told) skill = clamp(skill * this.skillMul, 0.03, 0.98);
    const l = Math.round(skill * 3);
    const stats = computeStats(jet, { engine: l, airframe: l, armor: l, avionics: l, gun: l });
    const colors = team === 1 ? ENEMY_PAINTS[o.ace ? 0 : (jetId.length * 3 + jetId.charCodeAt(1)) % ENEMY_PAINTS.length] : ALLY_PAINT;
    const ir = jet.tier >= 4 ? 'ir3' : jet.tier >= 3 ? 'ir2' : 'ir1';
    const slots = [{ def: WEAPONS[ir], count: jet.tier >= 3 ? 4 : 2, max: 4, cd: 0 }];
    if (o.role === 'striker') slots.push({ def: WEAPONS.agm, count: 4, max: 4, cd: 0 });
    const num = o.num || String(11 + ((Math.random() * 6) | 0) * 7);
    const ac = new Aircraft(this, {
      team, jet, stats, x, y, z, heading, name: o.name || (team === 1 ? jet.name : ++this.allyN === 2 ? 'Echo' : 'Falcon ' + this.allyN),
      mesh: buildJet(jet, { colors, emblem: o.ace ? 'skull' : 'none', enemy: team === 1, pat: team === 1 ? (o.ace || colors[0] === 0x4a4f58 ? 'splinter' : 'camo') : 'lowvis', num }), slots, flares: Math.round(3 + skill * 8),
      role: o.role, protect: o.protect, prefer: o.prefer, hpMul: o.hpMul, trailColor: o.ace ? new THREE.Color(0xff5040) : new THREE.Color(0xffffff),
    });
    ac.ai = new AIPilot(ac, skill);
    ac.born = { w: 'jet', t: team, j: jet.id, n: ac.name, s: +skill.toFixed(3), a: o.ace ? 1 : 0, m: o.hpMul || 1, c: num, r: o.role === 'striker' ? 1 : 0 }; // enough to build the same one on the friend's device
    ac.ace = !!o.ace;
    this.aircraft.push(ac);
    return ac;
  }
  addWing(team, n, tier, cx, cy, cz, heading, skill, o = {}) {
    if (this.mate && team === 1 && n > 1) n = Math.round(n * 1.35); // two pilots: a few more enemies
    const ids = o.jets || jetsOfTier(tier);
    const out = [];
    const rx = Math.cos(heading), rz = Math.sin(heading); // right vector for heading
    for (let i = 0; i < n; i++) {
      const k = i - (n - 1) / 2;
      // enemies arrive as a loose, staggered formation; friendly wingmen stay close
      const gap = o.gap || (team === 1 ? 750 : 240);
      const back = Math.abs(k) * gap * 0.6 + (team === 1 ? Math.random() * 500 : 0);
      const x = cx + rx * k * gap - Math.sin(heading) * back, z = cz + rz * k * gap + Math.cos(heading) * back;
      const ground = this.world.surfaceAt(x, z);
      out.push(this.addFighter(team, ids[(Math.random() * ids.length) | 0], x, Math.max(cy + (team === 1 ? (Math.random() - 0.5) * 500 : (i % 2) * 60), ground + 400), z, heading, clamp(skill + (Math.random() - 0.5) * 0.15, 0.05, 1), o));
    }
    return out;
  }
  addBig(kind, team, x, y, z, heading, o = {}) {
    const d = BIG_SHAPES[kind];
    const D = Math.PI / 180;
    const stats = { maxSpeed: 290, accel: 9, turn: 12 * D, roll: 30 * D, hp: o.hp || 700, corner: 140, stall: 60, lockTime: 1, lockRange: 1, gunDmg: 1, gunHeat: 1, stealth: 1 };
    const colors = o.colors || (team === 1 ? (kind === 'bomber' ? [0x54493f, 0x40382f, 0x8a2a22] : [0xe9e4dc, 0xd6cfc4, 0xa8322a]) : d.colors);
    const ac = new Aircraft(this, {
      kind, team, jet: d, stats, x, y, z, heading, name: o.name || d.name, mesh: buildBig(kind, colors, team === 1), gun: null, flares: 10,
      radius: kind === 'bomber' ? 24 : 28, speed: o.speed || 200, waypoints: o.waypoints, cruise: o.speed || 200, essential: o.essential,
    });
    ac.ai = new AIPilot(ac, 0.5); ac.born = { w: 'big', t: team, j: kind, n: ac.name, m: stats.hp, q: o.essential ? 1 : 0 };
    this.aircraft.push(ac);
    return ac;
  }
  addGround(kind, team, x, z, o = {}) {
    const u = new GroundUnit(this, kind, team, x, z, o); u.born = { w: 'ground', t: team, j: kind, n: u.name, x: +u.pos.x.toFixed(1), z: +u.pos.z.toFixed(1), h: +u.mesh.rotation.y.toFixed(2), m: o.hpMul || 1, q: o.essential ? 1 : 0 };
    this.grounds.push(u);
    return u;
  }

  after(t, fn) { this.todo.push({ t, fn }); } // run something a little later

  // ---------- queries ----------
  count(team, kind) { let n = 0; for (const a of this.aircraft) if (a.alive && a.team === team && (!kind || a.kind === kind)) n++; return n; }
  countGround(team, essentialOnly) { let n = 0; for (const a of this.grounds) if (a.alive && a.team === team && (!essentialOnly || a.objective)) n++; return n; }
  nearestPilot(pos) { let b = null, bd = 1e12; for (const q of this.pilots) if (q.alive) { const d = q.pos.distanceToSquared(pos); if (d < bd) { bd = d; b = q; } } return b; } // null: nobody is flying
  distToPlayer(p) { return this.camera.position.distanceTo(p); }
  nearestEnemy(ent, range) {
    let best = null, bd = range * range;
    for (const t of this.aircraft) {
      if (!t.alive || t.team === ent.team) continue;
      const d = t.pos.distanceToSquared(ent.pos);
      if (d < bd) { bd = d; best = t; }
    }
    return best;
  }
  leadPoint(shooter, target, out) {
    const tp = target.aim;
    let tt = tp.distanceTo(shooter.pos) / BULLET_SPEED;
    for (let i = 0; i < 2; i++) {
      out.copy(tp).addScaledVector(target.vel, tt).addScaledVector(shooter.vel, -tt);
      tt = out.distanceTo(shooter.pos) / BULLET_SPEED;
    }
    return out;
  }
  // PULL UP: flies the recovery in advance (a moment to react, then a full-strength pull) and warns when that would only just clear the ground
  pullUp(q = this.player) {
    const s = q.stats, v = q.speed, w = turnRate(s, v) * 0.95, dt = 0.25; let g = Math.asin(clamp(q.fwd.y, -1, 1)), a = Math.atan2(q.fwd.x, -q.fwd.z), x = q.pos.x, y = q.pos.y, z = q.pos.z;
    for (let t = 0; t < 16; t += dt) {
      if (t > 0.9) g += w * dt; else a += (q.yawRate || 0) * dt;
      x += Math.sin(a) * v * Math.cos(g) * dt; z -= Math.cos(a) * v * Math.cos(g) * dt; y += v * Math.sin(g) * dt;
      if (y < this.world.surfaceAt(x, z) + 30) return true;
      if (g > 0.95) return false;
    }
    return false;
  }
  bombImpact(out) {
    const p = this.player;
    out.copy(p.pos).addScaledVector(p.up, -2);
    _b.copy(p.vel);
    for (let i = 0; i < 240; i++) {
      _b.y -= 9.81 * 0.15; out.addScaledVector(_b, 0.15);
      const h = this.world.surfaceAt(out.x, out.z);
      if (out.y <= h) { out.y = h; return true; }
    }
    return false;
  }

  // ---------- messages ----------
  say(text, cls = '') { this.feed.push({ text, cls, t: 5 }); if (this.feed.length > 5) this.feed.shift(); }
  radio(text, who = 'COMMAND', mine = false) { this.radioMsg = { text, who, t: 5.5 }; if (this.net && !mine) this.net.radioed(text, who); } // mine: only for this pilot
  // points a pilot at a mission target and puts the ground weapon in his hand
  aimAt(u, mine = false) { const p = this.player, i = p.slots.findIndex((s) => s.count > 0 && ['agm', 'bomb', 'rocket'].includes(s.def.kind)); if (!u.isAircraft && i >= 0) p.slot = i; p.target = u; p.lockT = 0; if (this.net && !mine) this.net.aim(u); }
  boom(pos, size) {
    this.fx.explosion(pos, size);
    const d = this.distToPlayer(pos);
    sfx.explosion(clamp(1 - d / 5000, 0.06, 1));
    if (d < 400) this.shake = Math.max(this.shake, 1.2 * (1 - d / 400));
  }
  onPlayerHit(d) { this.dmgTaken += d; this.flash = 0.35; this.shake = Math.max(this.shake, 0.7); sfx.hit(); }
  onKill(victim, src, crash) {
    const byPlayer = src === this.player;
    if (victim.team === 1) {
      if (byPlayer) {
        if (victim.isAircraft) this.kills++; else this.groundKills++;
        this.say(`Destroyed ${victim.name}`, 'good');
      } else if (src && src.name) { this.say(`${src.name} destroyed ${victim.name}`); if (src.isAircraft && src.team === 0 && !src.isMate && !this.guest && Math.random() < 0.5) this.radio(['Splash one!', 'Bandit down.', 'Good kill, good kill.', 'Scratch one.'][(Math.random() * 4) | 0], src.name.toUpperCase()); }
      else if (crash) this.say(`${victim.name} crashed`);
    } else if (victim.isPilot && this.mate) { victim.downT = RESPAWN; if (victim.isPlayer) this.downs++; else this.say(`${victim.name} is down`, 'bad'); } else if (!victim.isPlayer) this.say(`${victim.name} was lost`, 'bad');
    if (this.mission.onKill) this.mission.onKill(this, victim, src);
  }
  onArrive(ac) { if (this.mission.onArrive) this.mission.onArrive(this, ac); }

  // ---------- projectiles ----------
  spawnMissile(owner, def, target) {
    const m = { def, target, team: owner.team, owner, life: 0, pos: owner.pos.clone(), dir: new V(), speed: 0, fxT: 0, prev: new V() };
    if (owner.isAircraft) {
      this.msSide = -this.msSide;
      m.dir.copy(owner.fwd);
      m.pos.addScaledVector(owner.up, -1.6).addScaledVector(owner.right, this.msSide * 3.2);
      m.speed = owner.speed + 40;
      if (def.kind === 'rocket') { m.dir.x += (Math.random() - 0.5) * 0.012; m.dir.y += (Math.random() - 0.5) * 0.012; m.dir.normalize(); m.speed = owner.speed + 250; }
    } else {
      m.pos.copy(owner.aim); m.pos.y += 6;
      m.dir.subVectors(target.pos, m.pos).normalize(); m.dir.y += 0.7; m.dir.normalize();
      m.speed = 140;
    }
    m.vmax = Math.max(def.speed, owner.isAircraft ? owner.speed + 210 : 0); // launched at Mach 2 it still leaves the jet behind
    m.mesh = new THREE.Mesh(missileGeo, missileMat);
    if (def.kind === 'rocket') m.mesh.scale.setScalar(0.6);
    this.scene.add(m.mesh);
    this.missiles.push(m);
    if (owner === this.player) { def.kind === 'rocket' ? sfx.rocket() : sfx.missile(); }
    else if (this.distToPlayer(m.pos) < 1500) sfx.rocket();
    if (target === this.player) this.radio('Missile launch! Break, break!', 'RWR', true);
    return m;
  }
  // a missile that the other device flies
  ghostMissile(rocket, target) {
    const m = { ghost: true, def: { kind: rocket ? 'rocket' : 'ir', speed: 800, burn: 7, flareRes: 1 }, target, team: 1, owner: null, life: 0, pos: new V(0, -9999, 0), dir: new V(0, 0, -1), speed: 0, fxT: 0, prev: new V(), mesh: new THREE.Mesh(missileGeo, missileMat) };
    if (rocket) m.mesh.scale.setScalar(0.6); this.scene.add(m.mesh); this.missiles.push(m); if (target && target === this.player) this.radio('Missile launch! Break, break!', 'RWR', true); return m;
  }
  spawnBomb(owner, def) {
    const b = { def, owner, team: owner.team, pos: owner.pos.clone().addScaledVector(owner.up, -2), vel: owner.vel.clone() };
    b.mesh = new THREE.Mesh(missileGeo, bombMat); b.mesh.scale.set(1.8, 1.8, 0.8);
    this.scene.add(b.mesh);
    this.bombs.push(b);
  }
  spawnFlare(ac) {
    this.msSide = -this.msSide;
    const f = { isFlare: true, alive: true, life: 3.5, radius: 5, pos: ac.pos.clone().addScaledVector(ac.up, -2), aim: null, vel: ac.vel.clone().multiplyScalar(0.55).addScaledVector(ac.up, -35).addScaledVector(ac.right, this.msSide * 25) };
    f.aim = f.pos;
    this.flares.push(f); if (this.net) this.net.flared(ac);
    for (const m of this.missiles) {
      if (m.target === ac && !m.ghost && m.def.flareRes < 1 && Math.random() > m.def.flareRes + (m.owner === this.player ? 0.3 : 0)) m.target = f;
    }
  }
  blast(pos, def, owner, team, direct) {
    const R = def.blast || 0;
    if (!R) return;
    for (const t of this.grounds) {
      if (!t.alive || t.team === team || t === direct) continue;
      const d = t.aim.distanceTo(pos) - t.radius;
      if (d < R) t.damage(def.dmg * clamp(1 - d / R, 0.15, 1), owner);
    }
    for (const t of this.aircraft) {
      if (!t.alive || t.team === team || t === direct) continue;
      const d = t.pos.distanceTo(pos);
      if (d < R) t.damage(def.dmg * 0.4 * (1 - d / R), owner, pos);
    }
  }
  detonate(m, direct) {
    const d = m.def;
    this.boom(m.pos, d.blast ? 1 + d.blast / 40 : 0.9); if (this.net) this.net.boomed(m.pos, d.blast ? 1 + d.blast / 40 : 0.9);
    if (direct && direct.alive && direct.damage) {
      direct.damage(d.dmg * (0.75 + Math.random() * 0.5), m.owner, m.pos);
      if (m.owner === this.player) { this.hitMarker = 0.3; sfx.hitMarker(); }
    }
    this.blast(m.pos, d, m.owner, m.team, direct);
    m.dead = true;
  }
  updateMissiles(dt) {
    const fx = this.fx;
    for (const m of this.missiles) {
      const d = m.def;
      m.life += dt; if (m.ghost) { if (this.net) this.net.fly(m, dt); }
      else {
      if (m.life < (d.burn || 1.5)) m.speed = Math.min(m.vmax, m.speed + 420 * dt); else m.speed -= 45 * dt;
      let t = m.target;
      if (t && !t.alive) t = m.target = null;
      m.prev.copy(m.pos);
      if (t) {
        _a.subVectors(t.aim, m.pos);
        const dist = _a.length();
        _a.addScaledVector(t.vel, (dist / Math.max(200, m.speed)) * 0.85).normalize();
        const ang = m.dir.angleTo(_a);
        if (ang > 1.25 && m.life > 1) m.target = t = null;
        else {
          const mt = d.turn * dt * clamp(m.speed / d.speed, 0.3, 1) * (m.life < 0.35 ? (m.owner === this.player ? 0.7 : 0.15) : 1);
          if (ang <= mt) m.dir.copy(_a);
          else { _b.crossVectors(m.dir, _a); if (_b.lengthSq() > 1e-10) m.dir.applyAxisAngle(_b.normalize(), mt); }
        }
      } else if (d.kind === 'rocket') { m.dir.y -= 0.03 * dt; m.dir.normalize(); }
      m.pos.addScaledVector(m.dir, m.speed * dt);
      // proximity / impact
      const hitR = 7;
      if (t) {
        if (segDist(m.prev, m.pos, t.aim) < t.radius + hitR) { m.pos.copy(_c); this.detonate(m, t); }
      } else if (d.kind === 'rocket') {
        for (const e of this.targetsFor[m.team]) {
          if (segDist(m.prev, m.pos, e.aim) < e.radius + 2) { m.pos.copy(_c); this.detonate(m, e); break; }
        }
      }
      if (!m.dead) {
        const h = this.world.surfaceAt(m.pos.x, m.pos.z);
        if (m.pos.y < h) { m.pos.y = h + 1; this.detonate(m, null); }
        else if (m.life > 16 || (m.speed < 170 && m.life > (d.burn || 1.5))) { fx.flak(m.pos); m.dead = true; }
      }
      }
      m.mesh.position.copy(m.pos);
      m.mesh.quaternion.setFromUnitVectors(NEG_Z, m.dir);
      m.fxT -= dt;
      if (m.fxT <= 0 && !m.dead) {
        m.fxT = 0.022;
        _a.copy(m.pos).addScaledVector(m.dir, -2.5);
        if (m.life < (d.burn || 1.5)) { fx.trail(_a, 0.92, 0.92, 0.92, d.kind === 'rocket' ? 2.5 : 4, 1.5, 0.55); fx.glow(_a, 12, 1, 0.75, 0.4); }
      }
      if (m.dead) this.scene.remove(m.mesh);
    }
    if (this.missiles.some((m) => m.dead)) this.missiles = this.missiles.filter((m) => !m.dead);
  }
  updateBombs(dt) {
    for (const b of this.bombs) {
      b.vel.y -= 9.81 * dt;
      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);
      _a.copy(b.vel).normalize();
      b.mesh.quaternion.setFromUnitVectors(NEG_Z, _a);
      let hit = null;
      for (const e of this.grounds) if (e.alive && e.team !== b.team && e.aim.distanceTo(b.pos) < e.radius + 3) { hit = e; break; }
      const h = this.world.surfaceAt(b.pos.x, b.pos.z);
      if (hit || b.pos.y <= h) {
        if (b.pos.y < h) b.pos.y = h + 1;
        this.boom(b.pos, 2.4); if (this.net) this.net.boomed(b.pos, 2.4); this.world.addRipple(b.pos.x, b.pos.z, 22, 1.1);
        if (hit) { hit.damage(b.def.dmg, b.owner); if (b.owner === this.player) { this.hitMarker = 0.3; sfx.hitMarker(); } }
        this.blast(b.pos, b.def, b.owner, b.team, hit);
        b.dead = true; this.scene.remove(b.mesh);
      }
    }
    if (this.bombs.some((b) => b.dead)) this.bombs = this.bombs.filter((b) => !b.dead);
  }
  updateFlares(dt) {
    for (const f of this.flares) {
      f.life -= dt;
      f.vel.y -= 22 * dt; f.vel.multiplyScalar(1 - 0.9 * dt);
      f.pos.addScaledVector(f.vel, dt);
      this.fx.glow(f.pos, 34, 1, 0.92, 0.7);
      if (Math.random() < 0.5) this.fx.trail(f.pos, 0.95, 0.95, 0.95, 2.5, 1.2, 0.4);
      if (f.life <= 0) f.alive = false;
    }
    if (this.flares.some((f) => !f.alive)) this.flares = this.flares.filter((f) => f.alive);
  }

  repair() { // secret combination REPAIR
    const p = this.player; if (!p.alive) return;
    p.hp = p.maxHp; for (const s of p.slots) s.count = s.max; p.flares = p.maxFlares; p.gun.heat = 0; p.gun.over = false; this.boost = 1; this.boostLock = false; if (this.net) this.net.repaired();
  }

  // ---------- player ----------
  candidates() {
    const p = this.player, sl = p.curSlot(), kind = sl ? sl.def.kind : null;
    let list = this.targetsFor[0];
    if (kind === 'agm' || kind === 'bomb' || kind === 'rocket') { const gl = list.filter((t) => !t.isAircraft); if (gl.length) list = gl; }
    else { const al = list.filter((t) => t.isAircraft); if (al.length) list = al; }
    return list.map((t) => { _a.subVectors(t.aim, p.pos); const d = _a.length(); return { t, s: p.fwd.angleTo(_a) * 2500 + d }; }).sort((a, b) => a.s - b.s).map((o) => o.t);
  }
  autoTarget(force) {
    const p = this.player;
    if (!force && p.target && p.target.alive) return;
    const c = this.candidates();
    if (c[0] !== p.target) p.lockT = 0;
    p.target = c[0] || null;
  }
  cycleTarget() {
    const p = this.player, c = this.candidates();
    if (!c.length) { p.target = null; return; }
    const i = c.indexOf(p.target);
    p.target = c[(i + 1) % c.length];
    p.lockT = 0;
  }
  applyInput(c, dt) {
    const p = this.player;
    if (!p.alive || this.ended && !this.result.win) return;
    const inp = p.input;
    inp.pitch = c.pitch; inp.roll = c.roll; inp.yaw = c.yaw;
    // keep the lock on whoever is closest to the gunsight
    this.retarget -= dt;
    if (this.retarget <= 0) {
      this.retarget = 0.5;
      const best = this.candidates()[0], cur = p.target;
      if (best && best !== cur && cur && cur.alive) {
        const a0 = p.fwd.angleTo(_a.subVectors(cur.aim, p.pos)), a1 = p.fwd.angleTo(_a.subVectors(best.aim, p.pos));
        if (a0 > 0.6 && a1 < 0.35) { p.target = best; p.lockT = 0; }
      }
    }
    inp.throttle = c.throttle; inp.ab = c.ab; inp.brake = c.brake; inp.gun = c.gun;
    if (this.boostMode) {
      // the jet settles at cruise speed by itself, AFTERBURNER burns a recharging fuel bar, BRAKE slows down
      if (this.boost <= 0.01) this.boostLock = true; else if (this.boost > 0.25) this.boostLock = false;
      const on = c.boost && !this.boostLock && !c.brake;
      this.boost = clamp(this.boost + (on ? -dt / p.stats.fuel : dt / 12), 0, 1);
      if (this.cheats.ammo) this.boost = 1;
      inp.throttle = 0.72; inp.ab = on;
    }
    if (c.nextWeapon && p.slots.length) { p.slot = (p.slot + 1) % p.slots.length; p.lockT = 0; this.autoTarget(true); sfx.click(); }
    if (c.nextTarget) { this.cycleTarget(); sfx.click(); }
    this.autoTarget();
    const sl = p.curSlot();
    if (sl && (sl.def.kind === 'rocket' ? c.fireHeld : c.firePressed)) {
      if (!p.fireSlot() && c.firePressed) sfx.deny();
    }
    if (c.flare && p.dropFlare()) sfx.flare();
    if (c.cam) { this.camMode = (this.camMode + 1) % 2; this.save.s.settings.view = this.camMode ? 'cockpit' : 'chase'; this.save.store(); }
  }

  // ---------- mission flow ----------
  nextPhase() {
    this.phaseIdx++;
    const ph = this.mission.phases[this.phaseIdx];
    if (!ph) return this.end(true);
    this.phase = ph; this.phaseTime = 0;
    if (ph.start) ph.start(this);
    this.objective = typeof ph.obj === 'function' ? ph.obj(this) : ph.obj;
    this.objFlash = 3;
  }
  end(win, reason) {
    if (this.ended) return;
    this.ended = true;
    const p = this.player;
    const hpF = clamp(p.hp / p.maxHp, 0, 1);
    this.result = { win, reason: reason || '', time: this.time, kills: this.kills, ground: this.groundKills, hp: hpF, wave: this.wave, stars: win ? Math.max(1, (hpF > 0.6 ? 3 : hpF > 0.3 ? 2 : 1) - this.downs) : 0 };
    this.endTimer = win ? 3.2 : 3.6;
    this.navPoint = null; this.warn = '';
    if (win) this.radio('Mission accomplished. Outstanding flying — return to base.', 'COMMAND', true);
    else if (p.alive) this.radio('Mission failed. ' + (reason || ''), 'COMMAND', true);
    if (this.net) this.net.ended(win, reason);
  }
  updateMission(dt) {
    if (this.ended) {
      this.endTimer -= dt;
      if (this.endTimer <= 0 && !this.finished) { this.finished = true; this.onEnd(this.result); }
      return;
    }
    const p = this.player, ph = this.mission.phases[this.phaseIdx]; if (ph && ph.nav) this.navPoint = ph.nav(this, p);
    this.trackPilots(dt); if (this.mate) this.bounds(dt);
    if (this.guest) return; // the rest is the host's business
    this.phaseTime += dt;
    if (!this.pilots.some((q) => q.alive)) return this.end(false, this.mate ? 'You were both shot down.' : p.crashed ? 'You crashed.' : 'You were shot down.');
    if (this.mate) this.bringBack();
    for (const e of this.aircraft) if (e.essential && !e.alive) return this.end(false, `${e.name} was destroyed.`);
    for (const e of this.grounds) if (e.essential && !e.alive) return this.end(false, `${e.name} was destroyed.`);
    if (!this.mate && this.bounds(dt)) return this.end(false, 'You left the combat zone.');
    const r = this.phase.check ? this.phase.check(this, dt) : null;
    if (typeof this.phase.obj === 'function') this.objective = this.phase.obj(this);
    if (r === true) this.nextPhase(); else if (typeof r === 'string') this.end(false, r);
  }

  // true when this pilot has been outside the combat zone for too long
  bounds(dt) {
    const p = this.player; if (!p.alive || !this.world.outOfBounds(p.pos, 0)) { if (this.oob > 0) this.warn = ''; this.oob = 0; return false; }
    this.oob += dt; this.warn = `LEAVING COMBAT ZONE — TURN BACK ${Math.ceil(12 - this.oob)}`; if (this.oob <= 12) return false;
    if (this.mate) { p.crashed = true; p.kill(null, true); } return true; // with a friend it only costs the jet
  }
  // ---------- co-op: a downed pilot returns behind the one still flying
  trackPilots(dt) {
    for (const q of this.pilots) {
      if (!q.alive) { q.downT = Math.max(0, q.downT - dt); continue; } if ((q.traceT -= dt) > 0) continue; q.traceT = 0.5;
      q.trace.push({ pos: q.pos.clone(), path: q.path.clone(), speed: q.speed }); if (q.trace.length > 14) q.trace.shift();
    }
  }
  behind(q) { const s = q.trace[Math.max(0, q.trace.length - 11)] || q, pos = s.pos.clone(); pos.y = Math.max(pos.y + 40, this.world.surfaceAt(pos.x, pos.z) + 150); return { pos, path: s.path.clone(), speed: clamp(s.speed, 170, 320) }; } // where that pilot was five seconds ago: free of rock
  bringBack() {
    for (const q of this.pilots) {
      const other = q === this.player ? this.mate : this.player; if (q.alive || q.downT > 0 || !other.alive) continue;
      const s = this.behind(other); q.revive(s.pos, s.path, s.speed); this.net.back(q); this.say(q.isPlayer ? 'You are back' : `${q.name} is back`, 'good');
    }
  }

  update(dt, ctl) {
    if (this.net && (this.net.waiting || this.net.session.shaky)) { this.updateCamera(dt, ctl); this.world.update(this.camera.position, dt, this.player); this.net.after(); return; } // the friend's device is still loading, or the line is down: nobody gets shot meanwhile
    this.time += dt;
    this.applyInput(ctl, dt);
    for (const a of this.aircraft) { a.incoming = 0; a.threat = null; }
    for (const m of this.missiles) {
      const t = m.target;
      if (t && t.isAircraft) { t.incoming++; if (!t.threat || m.pos.distanceToSquared(t.pos) < t.threat.pos.distanceToSquared(t.pos)) t.threat = m; }
    }
    const t0 = this.targetsFor[0], t1 = this.targetsFor[1];
    t0.length = 0; t1.length = 0;
    for (const a of this.aircraft) if (a.alive) (a.team === 1 ? t0 : t1).push(a);
    for (const a of this.grounds) if (a.alive) (a.team === 1 ? t0 : t1).push(a);

    if (this.roof) for (const a of this.aircraft) if (a.alive && a.team === 0) { // the radar roof
      const was = a.exposed; a.exposed = a.pos.y > this.roof(a.pos.x, a.pos.z) ? a.exposed + dt : Math.max(0, Math.min(a.exposed, EXPOSED + 1) - 2 * dt);
      if (was < EXPOSED && a.exposed >= EXPOSED) this.grounds.filter((u) => u.alive && u.team === 1 && u.kind === 'sam' && u.aim.distanceTo(a.pos) < 6000 && this.world.los(u.aim, a.pos)).sort((u, w) => u.aim.distanceTo(a.pos) - w.aim.distanceTo(a.pos)).slice(0, 2).forEach((u, i) => { u.cd = 0.1 + i * 0.6; });
    }
    for (const a of this.aircraft) { if (a.alive && a.ai) a.ai.update(dt, this); a.update(dt); }
    for (const u of this.grounds) u.update(dt);
    this.bullets.update(dt, this);
    this.updateMissiles(dt); this.updateBombs(dt); this.updateFlares(dt);
    for (const s of this.smokers) {
      s.t -= dt; s.e = (s.e || 0) - dt;
      if (s.e > 0) continue;
      if (s.steam) { s.e = 0.4; if (this.distToPlayer(s.pos) < 9000) this.fx.smoke.emit(s.pos.x, s.pos.y, s.pos.z, 2 + Math.random() * 3, 9 + Math.random() * 4, (Math.random() - 0.5) * 3, 9, s.size, s.size * 5, 0.8, 0.8, 0.82, 0.34, 0.15); }
      else { s.e = 0.14; this.fx.smoke.emit(s.pos.x, s.pos.y, s.pos.z, (Math.random() - 0.5) * 6, 14 + Math.random() * 8, (Math.random() - 0.5) * 6, 5, s.size, s.size * 4, 0.1, 0.1, 0.1, 0.6, 0.2); }
    }
    if (this.smokers.some((s) => s.t <= 0)) this.smokers = this.smokers.filter((s) => s.t > 0);
    if (this.todo.length) { const due = []; for (const q of this.todo) if ((q.t -= dt) <= 0) due.push(q); if (due.length) { this.todo = this.todo.filter((q) => q.t > 0); for (const q of due) q.fn(); } }
    if (this.aircraft.some((a) => a.removed && !a.isPilot)) this.aircraft = this.aircraft.filter((a) => !a.removed || a.isPilot);
    this.fx.update(dt);
    this.updateMission(dt);
    this.updateCamera(dt, ctl);
    this.world.update(this.camera.position, dt, this.player); this.world.showRoof(this.roof ? this.roof(this.player.pos.x, this.player.pos.z) : null, this.player.pos);
    this.fx.drawBullets(this.bullets); this.fx.ribbons.draw(this.camera.position, dt);
    this.lamps.update(this.aircraft, this.camera.position, this.time);
    if (this.net) this.net.after();

    for (const f of this.feed) f.t -= dt;
    if (this.feed.length && this.feed[0].t <= 0) this.feed.shift();
    if (this.radioMsg && (this.radioMsg.t -= dt) <= 0) this.radioMsg = null;
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.hitMarker = Math.max(0, this.hitMarker - dt);
    this.flash = Math.max(0, this.flash - dt);
    if (this.objFlash > 0) this.objFlash -= dt;
    const p = this.player;
    if (p.alive) sfx.engineSet(p.throttle, p.ab, p.speed / p.stats.maxSpeed); else sfx.engineSet(0, false, 0);
  }

  // the jet to look at: after the crash, the friend's
  get watched() { const p = this.player, m = this.mate; return !p.alive && m && m.alive && p.downT < RESPAWN - 2.6 ? m : p; }
  get inside() { const p = this.player; return this.camMode === 1 && p.alive && this.watched === p; } // looking out of the cockpit
  updateCamera(dt, ctl) {
    const p = this.watched, cam = this.camera, lk = this.look, inside = this.inside;
    if (inside && !this.cockpit) { this.cockpit = new Cockpit(p.jetId); this.scene.add(this.cockpit.group); cam.layers.enable(1); } if (this.cockpit) this.cockpit.group.visible = inside;
    // chase camera: follows where the jet is going, not its bank, so the horizon stays readable while the jet rolls and flips
    if (p.alive) {
      if (inside) this.camQ.copy(p.quat);
      else {
        _q2.copy(p.path).multiply(_q.setFromAxisAngle(_a.set(0, 0, 1), -Math.sin(p.bank) * 0.16));
        this.camQ.slerp(_q2, 1 - Math.exp(-dt * 4.6));
      }
    }
    // free look: drag the right side of the screen (V or middle mouse on PC, right stick on a gamepad) to swing the view around the jet
    if (ctl && p.alive) {
      if (ctl.looking) { lk.yaw += ctl.lookX; lk.pitch += ctl.lookY; lk.hold = 0.3; }
      else if (ctl.padLook) { const f = Math.min(1, dt * 7); lk.yaw += (ctl.padLook[0] - lk.yaw) * f; lk.pitch += (ctl.padLook[1] - lk.pitch) * f; lk.hold = 0; }
      else if ((lk.hold -= dt) <= 0) { const f = Math.exp(-dt * 5.5); lk.yaw *= f; lk.pitch *= f; }
      const neck = inside ? 2.35 : Math.PI; lk.yaw = clamp(lk.yaw, -neck, neck); lk.pitch = clamp(lk.pitch, inside ? -0.9 : -1.25, 1.25);
    }
    const free = Math.abs(lk.yaw) + Math.abs(lk.pitch) > 0.002;
    _q2.copy(this.camQ);
    if (free) _q2.multiply(_q.setFromAxisAngle(_a.set(0, 1, 0), -lk.yaw)).multiply(_q.setFromAxisAngle(_a.set(1, 0, 0), lk.pitch));
    if (inside) {
      p.mesh.visible = true; this.cockpit.place(p, dt, cam.position); this.cockpit.update(this, dt); this.peek += ((free ? 0 : clamp(p.cp, -0.5, 1) * 0.11 * (1 - this.zoom)) - this.peek) * Math.min(1, dt * 3); _q2.multiply(_q.setFromAxisAngle(_a.set(1, 0, 0), this.peek)); // the pilot looks up into the turn
    } else {
      p.mesh.visible = !p.removed;
      const s = p.half / 7;
      const zm = this.zoom;
      // on afterburner the jet surges ahead and the lens widens; both ease in and out
      this.kick += ((p.ab ? 1 : 0) - this.kick) * Math.min(1, dt * (p.ab ? 2.6 : 1.6));
      // the jet slides across the frame toward its turn
      this.sway.lerp(_a.set(p.cr * 2.1, p.cp * 0.9, 0).multiplyScalar(p.alive ? 1 - 0.75 * zm : 0), 1 - Math.exp(-dt * 3));
      const lv = free ? Math.max(0, 1 - Math.abs(lk.yaw) - Math.abs(lk.pitch)) : 1;
      _a.set(-this.sway.x * s * lv, (3.7 + 1.8 * zm - this.sway.y * lv) * s, (17.5 - 2 * zm) * s + this.kick * 5.5).applyQuaternion(_q2);
      cam.position.copy(p.pos).add(_a);
    }
    cam.quaternion.copy(_q2);
    if (this.shake > 0) {
      cam.position.x += (Math.random() - 0.5) * this.shake; cam.position.y += (Math.random() - 0.5) * this.shake;
      _q.setFromAxisAngle(NEG_Z, (Math.random() - 0.5) * 0.01 * this.shake); cam.quaternion.multiply(_q);
    }
    const h = this.world.surfaceAt(cam.position.x, cam.position.z) + 2.5;
    if (cam.position.y < h && !inside) cam.position.y = h;
    // gun close-up: the camera pushes in when a target is inside gun range, and tighter still while firing
    let zt = 0;
    const tg = p.target;
    if (p.alive && p.input.gun) zt = 1; // trigger held: close-up gun view
    else if (p.alive && tg && tg.alive && tg.isAircraft) {
      const d = _b.subVectors(tg.aim, p.pos).length();
      if (d < 1700 && p.fwd.angleTo(_b) < 0.5) zt = 0.35;
    }
    this.zoom += (zt - this.zoom) * Math.min(1, dt * (zt > this.zoom ? 5 : 2.5));
    const fov = inside ? (62 + 5 * clamp((p.speed - 180) / 320, 0, 1)) * (1 - 0.38 * this.zoom) : (62 + 13 * clamp((p.speed - 180) / 320, 0, 1) + 11 * this.kick * (1 - this.zoom)) * (1 - 0.36 * this.zoom);
    if (Math.abs(fov - cam.fov) > 0.05) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 5); cam.updateProjectionMatrix(); this.fx.setViewport(window.innerHeight, cam.fov); }
  }
  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.fx.setViewport(h, this.camera.fov); this.lamps.mat.uniforms.uK.value = this.fx.smoke.mat.uniforms.scale.value; }
  dispose() {
    sfx.engineStop();
    this.scene.traverse((o) => { if (o.geometry && o.geometry !== missileGeo) o.geometry.dispose(); });
    this.world.dispose(); this.fx.dispose(); this.lamps.dispose(); if (this.cockpit) this.cockpit.dispose();
  }
}

// where the second pilot starts: behind and to the right, close enough to fit beside the first one in a gorge
export function beside(st) { const h = st.heading || 0; return { ...st, x: st.x + Math.cos(h) * 60 - Math.sin(h) * 160, z: st.z + Math.sin(h) * 60 + Math.cos(h) * 160 }; }

// distance from point c to segment a-b; closest point left in _c
function segDist(a, b, c) {
  _b.subVectors(b, a);
  const l2 = _b.lengthSq();
  const u = l2 > 0 ? clamp(_a.subVectors(c, a).dot(_b) / l2, 0, 1) : 0;
  _c.copy(a).addScaledVector(_b, u);
  return _c.distanceTo(c);
}
