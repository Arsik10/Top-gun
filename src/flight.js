// What an aircraft can do at a given speed and height. Plain numbers, no scene: shared by the player, the AI and the hangar page.
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const G0 = 9.81, CRUISE_THROTTLE = 0.72;

export const soundSpeed = (h) => Math.sqrt(401.87 * Math.max(216.65, 288.15 - 0.0065 * h)); // m/s, standard atmosphere
const high = (h) => clamp(h / 11000, 0, 1); // thin air: 0 at sea level, 1 from 11 km up

export const topMach = (s, h) => s.mach[0] + (s.mach[1] - s.mach[0]) * high(h); // with afterburner
export const topSpeed = (s, h) => topMach(s, h) * soundSpeed(h);
export const superMach = (s, h) => (s.sc ? 1.05 + (s.sc - 1.05) * high(h) : 0); // without afterburner, once supersonic

// the speed a jet settles at without afterburner
export function drySpeed(s, h, v, throttle = CRUISE_THROTTLE) {
  const a = soundSpeed(h);
  if (s.sc && v > 1.02 * a && throttle >= 0.7) return superMach(s, h) * a; // past the drag rise around Mach 1 it holds its speed
  const full = Math.max(s.cruise, Math.min(0.96, topMach(s, h) * 0.94));
  const m = throttle <= CRUISE_THROTTLE ? s.cruise * (0.42 + 0.58 * throttle / CRUISE_THROTTLE) : s.cruise + (full - s.cruise) * (throttle - CRUISE_THROTTLE) / (1 - CRUISE_THROTTLE);
  return m * a;
}

// best turn rate at a speed, rad/s: the wing is the limit below the corner speed, the g limit above it
export function turnRate(s, v) {
  const r = v / s.corner;
  return s.turn * (r < 1 ? Math.max(0.35, r) : Math.pow(r, -0.7));
}

// speed change along the flight path, m/s². pull: share of the best turn rate in use, climb: sine of the climb angle
export function accelAt(s, h, v, { ab, throttle, brake, pull, climb }) {
  const V = ab ? topSpeed(s, h) : drySpeed(s, h, v, throttle), p = pull * pull;
  // turning costs drag: a full-strength turn can be held near the corner speed with afterburner, and only well below it without
  const hold = s.corner * (ab ? 1.08 : 0.72), q = v / (V > hold ? V + (hold - V) * p : V);
  const push = ab ? (1 + 0.8 * high(h)) * (1 - Math.pow(q, 4)) : 0.55 * (1 - q * q); // less drag in thin air
  let a = s.accel * Math.max(push, -0.62);
  if (brake) a -= 12 + 10 * Math.min(1.5, v / 250);
  return a - G0 * climb;
}

// seconds for a full circle at full pull with afterburner, starting from cruise speed
export function circleTime(s, h = 2000) {
  const dt = 1 / 20, c = { ab: true, throttle: 1, brake: false, pull: 1, climb: 0 }; let v = s.cruise * soundSpeed(h), a = 0, t = 0;
  while (a < 2 * Math.PI && t < 90) { a += turnRate(s, v) * dt; v += accelAt(s, h, v, c) * dt; t += dt; }
  return t;
}
