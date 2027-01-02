// Aircraft and ground units: flight, damage, weapons.
import * as THREE from 'three';
import { WEAPONS, SAM_MISSILE } from './data.js';
import { buildGround, GROUND, setSweep, poseJet, burnJet } from './models.js';
import { sfx } from './audio.js';
import { soundSpeed, turnRate, accelAt } from './flight.js';
import { Vapour, contrail, places_ } from './vapour.js';

const V = THREE.Vector3;
const Y = new V(0, 1, 0);
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new V(), _v2 = new V(), _v3 = new V();
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const BULLET_SPEED = 1050;
export const EXPOSED = 4; // seconds above the radar roof before the batteries fire
const PI = Math.PI, wrap = (a) => a - 2 * PI * Math.round(a / (2 * PI)), smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const X = new V(1, 0, 0), Z = new V(0, 0, 1), _r = new V(), _u = new V(), _f = new V(), POSE = { p: 0, r: 0, y: 0, flap: 0, brake: 0, open: 0 }, WHITE = new THREE.Color(0.96, 0.97, 1);

export class Aircraft {
  constructor(g, o) {
    this.g = g; this.isAircraft = true;
    this.jetId = o.jet ? o.jet.id : 'kestrel';
    this.kind = o.kind || 'fighter'; this.team = o.team; this.isPlayer = !!o.isPlayer;
    this.isMate = !!o.isMate; this.isPilot = this.isPlayer || this.isMate; // the friend in co-op
    this.remote = o.remote || null; this.nid = 0; this.pull = 0; this.god = false; // remote: reports from the device that flies it
    this.name = o.name || 'Bandit'; this.jet = o.jet; this.stats = o.stats;
    this.pos = new V(o.x, o.y, o.z); this.aim = this.pos;
    this.quat = new THREE.Quaternion().setFromAxisAngle(Y, -(o.heading || 0));
    this.fwd = new V(); this.up = new V(); this.right = new V();
    this.axes();
    this.speed = o.speed || (this.stats.mach ? this.stats.cruise * soundSpeed(o.y) : this.stats.maxSpeed * 0.62);
    this.mach = this.speed / soundSpeed(o.y); this.superCruising = false;
    this.vel = this.fwd.clone().multiplyScalar(this.speed);
    this.throttle = 0.8; this.ab = false;
    this.hp = this.maxHp = Math.round(this.stats.hp * (o.hpMul || 1));
    // arcade flight: `path` is where the jet is going (heading and climb, no bank), the airframe rolls around it by `bank`
    this.path = this.quat.clone(); this.bank = 0; this.rollV = 0; this.flip = false; this.lift = 0; this.sweep = 12; this.pose = { p: 0, r: 0, y: 0 };
    this.input = { pitch: 0, roll: 0, yaw: 0, throttle: 0.8, ab: false, brake: false, gun: false };
    this.cp = 0; this.cr = 0; this.cy = 0; this.gload = 1;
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
    this.trailColor = o.trailColor || null; this.vapour = [null, null];
    this.role = o.role || 'fighter'; this.protect = o.protect || null; this.prefer = o.prefer || null;
    this.exposed = 0; // seconds spent above the radar roof
    Object.assign(this, places_(this.jetId)); this.cloud = null; this.trails = [null, null]; this.whirl = [null, null];
    this.downT = 0; this.trace = []; this.traceT = 0; // co-op: seconds until a downed pilot returns; where he flew in the last seconds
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

  // Arcade flight. The stick moves the nose across the screen and the jet rolls until its lift points the same way:
  // sideways = a full 90 degree bank, hard down = flips inverted and pulls, up and over = a loop. Letting go rolls upright.
  // auth: the best turn rate the jet has at this speed. Rolling has inertia, and the turn only bites once the jet is banked into it.
  flyArcade(dt, auth) {
    const g = this.g, s = this.stats, F = this.path, R = s.roll, RA = R * 2.2;
    let x = this.cr, y = this.cp, m = Math.hypot(x, y);
    if (m > 1) { x /= m; y /= m; m = 1; }
    _r.copy(X).applyQuaternion(F); _u.copy(Y).applyQuaternion(F); _f.set(0, 0, -1).applyQuaternion(F);
    // holding the trigger slows the turn right down for fine aiming inside the gun circle
    const fine = this.input.gun ? 0.42 : 1;
    // the turn bites as the bank lines up with it
    const bite = this.input.gun ? 1 : 0.15 + 0.85 * Math.pow(Math.max(0, Math.cos(this.bankErr || 0)), 1.5); // aiming must not wait for the roll
    let yr = x * auth * fine * bite, pr = y * auth * fine * bite, bx = x, by = y;
    if (Math.abs(y) < 0.06 && _u.y > 0 && Math.abs(_f.y) < 0.1) pr -= _f.y * 0.9; // hands off within a few degrees of level: hold it level
    // gun tracking: while firing, the nose is drawn onto the target's lead point, strongest inside the circle
    this.tracking = false;
    const tg = this.target;
    if (this.input.gun && tg && tg.alive && tg.isAircraft) {
      g.leadPoint(this, tg, _v2); _v2.sub(this.pos);
      const d = _v2.length(), off = _v2.normalize().angleTo(_f);
      if (d < 1700 && off < 0.5) {
        const pull = off < g.aimCone ? 3.5 : 2.1, tx = clamp(_v2.dot(_r) * pull, -auth * 0.9, auth * 0.9), ty = clamp(_v2.dot(_u) * pull, -auth * 0.9, auth * 0.9);
        yr += tx; pr += ty; bx += (tx / auth) * 0.6; by += (ty / auth) * 0.6;
        this.tracking = true;
      }
    }
    F.multiply(_q.setFromEuler(_e.set(pr * dt, -yr * dt, 0, 'XYZ')));
    // keep the horizon level, except near the vertical and while pulling through the top of a loop
    const rho = Math.atan2(-_r.y, _u.y), lv = _u.y < 0 && y > 0.25 ? 0 : 1 - smooth(0.8, 0.97, Math.abs(_f.y));
    F.multiply(_q.setFromAxisAngle(Z, clamp(rho * 4, -2.8, 2.8) * lv * dt)).normalize();
    // bank: lift direction = stick direction. A light push just noses over; past about three quarters the jet rolls inverted and pulls.
    const bm = Math.min(1, Math.hypot(bx, by)), down = bm > 0.01 ? clamp(-by / bm, 0, 1) : 0, k = ((0.34 + 0.61 * down) * (1 - Math.pow(bm, 6)) + 0.02) * (this.flip ? 0.5 : 1);
    const want = Math.atan2(bx, by + k); this.flip = Math.abs(want) > 1.9;
    let err = wrap(want - this.bank), rv;
    if (Math.abs(err) > 2.6) { const d = Math.sign(Math.abs(bx) > 0.12 ? bx : this.rollV || this.lastRoll || 1); if (Math.sign(err) !== d) err += 2 * PI * d; } // which way round a half roll goes
    if (Math.abs(this.cy) > 0.15) { rv = this.cy * R; this.bankErr = 0; } // Q / E: free roll
    else { const e = Math.abs(err); rv = Math.sign(err) * Math.min(R, 0.9 * Math.sqrt(2 * RA * e), 7 * e); this.bankErr = err; } // slows down in time to stop at the wanted bank
    const kick = clamp(rv - this.rollV, -RA * dt, RA * dt); this.rollV += kick;
    if (Math.abs(this.rollV) > 0.5) this.lastRoll = Math.sign(this.rollV);
    this.bank = wrap(this.bank + this.rollV * dt);
    this.quat.copy(F).multiply(_q.setFromAxisAngle(Z, -this.bank)); this.yawRate = yr;
    // what the pilot's hands are doing, in the aircraft's own axes: drives the control surfaces and the nozzles
    const sb = Math.sin(this.bank), cb = Math.cos(this.bank), P = this.pose;
    P.p = clamp(bx * sb + by * cb, -1, 1); P.r = clamp(this.rollV / R * 0.5 + (kick / (RA * dt)) * 0.7, -1, 1); P.y = clamp((bx * cb - by * sb) * 0.7, -1, 1);
    return Math.hypot(yr, pr);
  }

  update(dt) {
    if (!this.alive) return this.updateDying(dt);
    if (this.remote) return this.updateRemote(dt);
    const g = this.g, s = this.stats, inp = this.input, fx = g.fx, arcade = this.arcade && !this.ai;
    const k = 1 - Math.exp(-dt * 5.5);
    this.cp += (clamp(inp.pitch, -1, 1) - this.cp) * k;
    this.cr += (clamp(inp.roll, -1, 1) - this.cr) * k;
    this.cy += (clamp(inp.yaw, -1, 1) - this.cy) * k;
    this.throttle += clamp(inp.throttle - this.throttle, -dt * 1.2, dt * 1.2);
    this.ab = inp.ab;
    const v = this.speed, a0 = soundSpeed(this.pos.y), best = s.mach ? turnRate(s, v) : s.turn * (v < s.corner ? Math.max(0.2, v / s.corner) : Math.pow(s.corner / v, 0.55)), cf = best / s.turn;
    let turn;
    if (arcade) turn = this.flyArcade(dt, best);
    else {
      turn = this.cp * best;
      if (turn < 0) turn *= 0.5;
      const rollRate = this.cr * s.roll * clamp(v / (s.corner * 0.7), 0.3, 1), yawRate = this.cy * Math.min(0.35, s.turn * 0.6) * cf;
      this.quat.multiply(_q.setFromEuler(_e.set(turn * dt, -yawRate * dt, -rollRate * dt, 'XYZ')));
      this.path.copy(this.quat); this.bank = 0; this.pose.p = this.cp; this.pose.r = this.cr; this.pose.y = this.cy;
    }
    this.quat.normalize();
    this.axes();

    let acc;
    if (s.mach) {
      acc = accelAt(s, this.pos.y, v, { ab: this.ab, throttle: this.throttle, brake: inp.brake, pull: clamp(Math.abs(turn) / best, 0, 1), climb: this.fwd.y });
      if (v < s.stall * 1.6) acc = Math.max(acc, s.accel * 0.5 * (1.6 - v / s.stall)); // the engine spools up by itself when the jet gets slow: no stalling
      acc *= this.pos.y > 15000 && acc > 0 ? 0.2 : 1;
    } else { // heavy aircraft
      const T = s.accel * (this.ab ? 1 : 0.1 + 0.6 * this.throttle), q = v / s.maxSpeed, n = turn / s.turn;
      acc = T - s.accel * q * q * (inp.brake ? 2.8 : 1) - s.accel * 1.5 * n * n - 9.81 * this.fwd.y;
    }
    this.speed = Math.max(s.stall, v + acc * dt);
    this.mach = this.speed / a0; this.superCruising = !!s.sc && !this.ab && !inp.brake && this.mach > 1.02;
    this.vel.copy(this.fwd).multiplyScalar(this.speed);
    if (this.pos.y > 16000 && this.vel.y > 0) this.vel.y *= clamp((18500 - this.pos.y) / 2500, 0, 1); // service ceiling: the air gets too thin to climb
    this.pos.addScaledVector(this.vel, dt);
    this.gload = (turn * v) / 9.81 + this.up.y;

    // terrain
    const h = g.world.surfaceAt(this.pos.x, this.pos.z);
    if (this.pos.y < h + 3) {
      if (this.isPlayer && g.cheats.god) { this.pos.y = h + 3; if (this.fwd.y < 0.05) for (const q of arcade ? [this.path] : [this.quat]) q.premultiply(_q.setFromAxisAngle(_r.copy(X).applyQuaternion(q), 0.25)); }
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
    this.draw(dt);
  }
  // flown on the friend's device (or, for the guest, by the host): position and attitude come from its reports
  updateRemote(dt) {
    _f.copy(this.fwd); const b0 = this.bank, s = this.stats, P = this.pose;
    if (this.g.net.follow(this)) {
      this.quat.copy(this.path).multiply(_q.setFromAxisAngle(Z, -this.bank)); this.axes(); this.vel.copy(this.fwd).multiplyScalar(this.speed); this.mach = this.speed / soundSpeed(this.pos.y);
      const k = Math.min(1, dt * 6), roll = wrap(this.bank - b0) / Math.max(dt, 1e-3), turn = _f.angleTo(this.fwd) / Math.max(dt, 1e-3);
      P.p += (this.pull - P.p) * k; P.r += (clamp(roll / s.roll, -1, 1) - P.r) * k; P.y = 0; this.gload += ((turn * this.speed) / 9.81 * Math.sign(this.pull || 1) - this.gload) * k;
    }
    if (this.gun) { if (this.input.gun) this.fireGun(dt); else this.gun.acc = Math.min(1, this.gun.acc + dt * this.gun.def.rof); }
    if (this.flareCd > 0) this.flareCd -= dt; if (this.jinkT > 0) this.jinkT -= dt; this.throttle += ((this.ab ? 1 : 0.72) - this.throttle) * Math.min(1, dt * 3);
    this.draw(dt);
  }
  // back in the air after being shot down (co-op)
  revive(pos, path, speed) {
    this.pos.copy(pos); this.path.copy(path); this.quat.copy(path); this.bank = this.rollV = this.cp = this.cr = this.cy = 0; this.speed = speed; this.axes(); this.vel.copy(this.fwd).multiplyScalar(speed);
    this.hp = this.maxHp; this.alive = true; this.dying = 0; this.crashed = false; this.exposed = 0; this.lastHitBy = null; this.lockT = 0; this.locked = false; this.vapour = [null, null];
    for (const s of this.slots) { s.count = s.max; s.cd = 0; } this.flares = this.maxFlares; if (this.gun) { this.gun.heat = 0; this.gun.over = false; } if (this.remote) this.remote.s.length = 0;
    if (this.isPlayer) { this.g.camQ.copy(path); this.g.boost = 1; this.g.boostLock = false; this.target = null; }
    if (this.removed) { this.removed = false; this.g.scene.add(this.mesh); } this.mesh.visible = true; this.mesh.position.copy(pos); this.mesh.quaternion.copy(path);
  }
  draw(dt) {
    const g = this.g, s = this.stats, inp = this.input, fx = g.fx;
    this.mesh.position.copy(this.pos); this.mesh.quaternion.copy(this.quat);
    const rig = this.mesh.rig;
    if (rig.swing) { this.sweep += (clamp((this.speed - 130) / 170, 0, 1) * 46 - this.sweep) * Math.min(1, dt * 1.5); setSweep(this.mesh, this.sweep); }
    burnJet(this.mesh, this.throttle, this.ab, Math.random());
    if (rig.parts.length) {
      const P = this.pose, pull = Math.abs(P.p), slow = clamp((s.corner * 0.85 - this.speed) / (s.corner * 0.45), 0, 1);
      this.lift += (P.p * (inp.gun ? 0.3 : 1) - this.lift) * Math.min(1, dt * 5);
      const slowF = s.corner / this.speed; if (!this.isPlayer || !g.inside) this.mesh.quaternion.multiply(_q.setFromAxisAngle(X, this.lift * (rig.tvc ? 0.19 : 0.15) * clamp(slowF * slowF, 0.3, 1))); // angle of attack: the nose leads the flight path, most of all when slow
      POSE.p = P.p; POSE.r = P.r; POSE.y = P.y; POSE.brake = inp.brake ? 1 : 0; POSE.open = this.ab ? 1 : 0.1;
      POSE.flap = Math.max(slow, this.speed < s.corner * 1.25 ? pull * 0.45 : 0); // full flap when slow, manoeuvre flap in a turning fight
      poseJet(this.mesh, POSE, dt);
    }
    const far = this.isPlayer ? 0 : this.pos.distanceTo(g.camera.position);
    if (far < 2600) { // vapour clouds, and the bang when the jet breaks the sound barrier
      if (!this.cloud) this.cloud = new Vapour(this); if (this.cloud.feed(dt) && g.time > 1) { sfx.boom(this.isPlayer ? 0.9 : Math.max(0, 0.7 - far / 3000)); if (this.isPlayer) g.shake = Math.max(g.shake, 0.3); }
    } else if (this.cloud && this.cloud.mesh) this.cloud.mesh.visible = false;
    const cold = contrail(this.pos.y); if (cold > 0 || this.trails[0]) for (let i = 0; i < this.exits.length && i < 2; i++) { const e = this.exits[i]; _v.set(e.x, e.y, e.z + 9).applyQuaternion(this.mesh.quaternion).add(this.pos); this.trails[i] = fx.ribbons.feed(this.trails[i], _v.x, _v.y, _v.z, WHITE, cold * 0.5, 7.5, 46, 1.1, 8); }
    this.fxT -= dt;
    if (this.fxT <= 0) {
      this.fxT = this.isPlayer ? 0.03 : 0.07;
      const hpF = this.hp / this.maxHp;
      if (hpF < 0.5) { // battle damage shows as smoke, then fire
        _v.copy(this.pos).addScaledVector(this.fwd, -this.half); fx.trail(_v, 0.16, 0.16, 0.17, hpF < 0.25 ? 6.5 : 5, 1.9, hpF < 0.25 ? 0.7 : 0.4);
        if (hpF < 0.25) fx.flame(_v, 5);
      }
    }
    if (this.trailColor) { // wingtip vapour: always faintly there on the player's jet, thick in hard turns
      const gl = Math.abs(this.gload), a = this.isPlayer ? clamp((gl - 2) / 6, 0.1, 0.62) : gl > 5 ? clamp((gl - 3.5) / 6, 0, 0.55) : 0;
      for (let i = 0; i < 2; i++) {
        _v.set(i ? -this.tip[0] : this.tip[0], this.tip[1], this.tip[2] - this.half).applyQuaternion(this.mesh.quaternion).add(this.pos);
        this.vapour[i] = fx.ribbons.feed(this.vapour[i], _v.x, _v.y, _v.z, this.trailColor, a, this.isPlayer ? 1.7 : 1.2);
      }
      const hard = this.cloud ? Math.max(0, this.cloud.wing - 0.35) : 0; // whirls that roll off the wing roots when it really pulls
      if (this.isPlayer) for (let i = 0; i < 2; i++) { const r = this.root; _v.set(i ? -r[0] : r[0], r[1] + 0.3, r[2]).applyQuaternion(this.mesh.quaternion).add(this.pos); this.whirl[i] = fx.ribbons.feed(this.whirl[i], _v.x, _v.y, _v.z, WHITE, hard * 0.8, 0.42, 7, 0.3, 1.6); }
    }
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
    if (this.cloud) { this.cloud.dispose(); this.cloud = null; }
    if (this.removed) return;
    this.removed = true;
    this.g.scene.remove(this.mesh);
  }

  damage(d, src) {
    if (!this.alive || (this.g.net && this.g.net.hit(this, d, src))) return;
    if (this.isPilot) { if (this.isMate ? this.god : this.g.cheats.god) return; d *= this.g.dmgMul; }
    else if (this.kind !== 'fighter' && !(src && src.isPilot)) d *= 0.3; // heavies shrug off AI fire so the player decides the outcome
    this.hp -= d;
    if (src) this.lastHitBy = src;
    this.jinkT = 1.6;
    if (this.isPlayer) this.g.onPlayerHit(d); else if (this.isMate) this.g.net.hurt(this, d);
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
    if (this.g.net) this.g.net.killed(this, src || this.lastHitBy, crash);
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
    if (this.isPlayer && this.target && this.target.alive) {
      g.leadPoint(this, this.target, _v2);
      _v2.sub(this.pos);
      const dist = _v2.length();
      _v2.normalize();
      g.inCircle = dist < 1700 && _v2.angleTo(this.fwd) < g.aimCone;
      if (g.inCircle) dir = _v3.copy(_v2);
    }
    const unlimited = true; // guns never run dry; heat is the limit (Gun upgrades give longer bursts)
    while (n-- > 0 && gn.ammo > 0) {
      _v.copy(this.pos).addScaledVector(this.fwd, this.half + 1).addScaledVector(this.up, -0.4);
      const sp = d.spread;
      const vx = dir.x + (Math.random() - 0.5) * 2 * sp, vy = dir.y + (Math.random() - 0.5) * 2 * sp, vz = dir.z + (Math.random() - 0.5) * 2 * sp;
      const bs = BULLET_SPEED + this.speed;
      g.bullets.add(_v.x, _v.y, _v.z, vx * bs, vy * bs, vz * bs, 1.5, this.remote ? 0 : d.dmg * this.stats.gunDmg * (this.isPlayer ? 0.5 : 0.3), this.team, this); // the other device decides what it hits
      if (!unlimited) gn.ammo--;
      if (!this.remote) gn.heat += d.heat * this.stats.gunHeat * 0.5;
    }
    if (gn.heat >= 1) { gn.heat = 1; gn.over = true; }
    if (this.isPlayer) { sfx.gun(); g.shake = Math.max(g.shake, 0.06); }
    else if (g.distToPlayer(this.pos) < 900) sfx.gun();
    g.fx.glow(_v, 9, 1, 0.8, 0.4);
  }

  updateTurret(dt) {
    const g = this.g;
    this.turretCd -= dt;
    if (this.turretCd > 0) return;
    const t = g.nearestEnemy(this, 1100);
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
        if (dist < sl.def.range * this.stats.lockRange && this.fwd.angleTo(_v) < sl.def.cone * (this.isPlayer ? 1.5 : 1) && this.g.world.los(this.pos, t.pos)) {
          ok = true; stealth = (t.stats && t.stats.stealth) || 1;
        }
      }
    }
    if (ok) this.lockT = Math.min(1, this.lockT + dt / (sl.def.lockTime * this.stats.lockTime * stealth * (this.isPlayer ? 0.55 : 1)));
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
        const t = g.nearestEnemy(this, SAM_MISSILE.range);
        // one missile at a time per target, and nothing that hides in the ground clutter
        // (under a radar roof they only see who stays above it, and then they do not hold back)
        const seen = t && g.roof && t.exposed >= EXPOSED;
        const clear = t && (g.roof ? seen && t.incoming < 3 : t.incoming < 1 && (t.pos.y - g.world.surfaceAt(t.pos.x, t.pos.z) > 230 || t.pos.distanceTo(this.aim) < 1300)) && g.world.los(this.aim, t.pos);
        if (clear) {
          g.spawnMissile(this, SAM_MISSILE, t); t.incoming++;
          this.cd = seen ? 5 + Math.random() * 2 : (this.kind === 'ship' ? 25 : 22) - this.skill * 9 + Math.random() * 6;
        } else this.cd = 1 + Math.random();
      }
    }
    if (this.kind === 'aaa' || this.kind === 'ship') {
      this.bcd -= dt;
      if (this.bcd <= 0) {
        const t = g.nearestEnemy(this, 2600);
        if (!t || (g.roof && !g.alarm && t.exposed < EXPOSED)) { this.bcd = 0.8; return; }
        if (this.burst <= 0) this.burst = 9;
        this.burst--;
        if (g.net && this.burst === 8) g.net.flak(this, t);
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
  // the host's guns fired: show the burst (guest in co-op)
  show(t) { const g = this.g; for (let i = 0; i < 9; i++) g.after(i * 0.1, () => { if (!this.alive || !t.alive) return; _v.subVectors(t.pos, this.aim); const d = _v.length(), er = d * 0.05; _v.addScaledVector(t.vel, d / 850); _v.x += (Math.random() - 0.5) * er; _v.y += (Math.random() - 0.5) * er; _v.z += (Math.random() - 0.5) * er; if (Math.random() < 0.25) { _v2.copy(this.aim).add(_v); g.fx.flak(_v2); } _v.normalize().multiplyScalar(850); g.bullets.add(this.aim.x, this.aim.y + 4, this.aim.z, _v.x, _v.y, _v.z, 3, 0, this.team, this); }); }
  damage(d, src) {
    if (!this.alive || (this.g.net && this.g.net.hit(this, d, src))) return;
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
    if (g.net) g.net.killed(this, src, false);
    g.onKill(this, src, false);
  }
}
const WRECK = new THREE.MeshLambertMaterial({ color: 0x1c1b1a });
