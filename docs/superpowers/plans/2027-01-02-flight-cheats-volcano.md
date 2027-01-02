# Pulling Gs 1.4 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Heavier jets with real top speeds and supercruise at full upgrades, cheat combinations instead of a code tab, and a volcano base with an altitude roof in the gorge mission.

**Architecture:** Three small modules without three.js or DOM hold the rules and are unit tested in Node: `src/flight.js` (what a jet can do at a speed and height), `src/cheats.js` (combination reader), `src/volcano.js` (crater shape and roof). The existing classes call them. Terrain gets a coarse outer ring for the bigger maps.

**Tech Stack:** three.js 0.170, esbuild, Node 22 test runner, Playwright for play checks.

**Spec:** `docs/superpowers/specs/2027-01-02-flight-cheats-volcano-design.md`

## Global Constraints

- No stalls, blackouts or automatic pull-up; stick meaning unchanged (sideways = full bank, hard down = flips inverted, hold back = loop, release = level).
- Gun kills must not get harder than 1.3: `gun.js` mean 5.7 s, 79 % on target.
- Medium quality frame cost within 5 % of 1.3.
- Unchanged: package id `com.skytalon.game`, keystore, save key `skytalon_save_v1`, `settings.speed` value `'boost'`, existing `cheats` flags.
- Level factor for engine and airframe: `(1 + 0.04 * level) / 1.2`, so level 5 is the real aircraft.

## Review Focus

1. Dragging the hangar jet left and right, or tapping menu buttons, must never trigger a cheat; a swipe that starts on a button must not press it.
2. Low graphics uses terrain cells twice as large: the crater and the base must still line up (no buried or floating buildings).
3. Manual throttle players have no afterburner bar: top speed and supercruise must work for them too.
4. Enemy jets now pull up more slowly: they must not fly into hills or the crater wall much more often than in 1.3.
5. Leaving the old map edge at Mach 2: ground, collisions and water continue, no hole or jump at the seam.

---

### Task 1: Flight limits and real aircraft data

**Files:** Create `src/flight.js`, `tests/flight.test.mjs`. Modify `src/data.js` (stats, `computeStats`, `statBars`, `UPGRADES`), `package.json` (`"test": "node --no-warnings --test tests/"`).

**Interfaces (produces):**
- `soundSpeed(h)`, `topMach(s, h)`, `topSpeed(s, h)`, `superMach(s, h)`, `drySpeed(s, h, v, throttle)`, `turnRate(s, v)` (rad/s), `accelAt(s, h, v, { ab, throttle, brake, pull, climb })` (m/s²).
- `computeStats` returns `mach: [sea, high]`, `sc` (0 unless engine 5), `cruise` (Mach), `accel`, `turn`, `roll`, `gmax`, `corner`, `stall`, `fuel` (s), `maxSpeed` (sea-level afterburner speed, m/s) plus the old hp, lock and gun fields.
- Jet `stats`: `{ mach: [sea, high], sc, cruise, g, turn, roll, accel, hp }` at level 5.

| id | sea | high | sc | g | turn | roll | id | sea | high | sc | g | turn | roll |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| sparrow F-5 | 1.02 | 1.64 | – | 7.3 | 23.5 | 280 | cyclone EF-2000 | 1.25 | 2.35 | 1.5 | 9 | 30 | 250 |
| kite M-III | 1.13 | 2.2 | – | 7.3 | 20.5 | 240 | squall Raf-M | 1.13 | 1.8 | 1.4 | 9 | 31 | 280 |
| kestrel F-16 | 1.2 | 2.05 | – | 9 | 26 | 270 | bolt F-35 | 1.06 | 1.6 | – | 9 | 26 | 220 |
| javelin MiG-21 | 1.06 | 2.05 | – | 8.5 | 20.5 | 200 | gambit Su-75 | 1.1 | 1.8 | – | 8 | 27 | 240 |
| bulldog A-10 | 0.6 | 0.67 | – | 6 | 22 | 130 | wraith F-22 | 1.21 | 2.25 | 1.82 | 9 | 30 | 240 |
| spook F-4 | 1.19 | 2.23 | – | 8 | 20 | 170 | spectre Su-57 | 1.13 | 2.0 | 1.3 | 9 | 32 | 240 |
| tempest F-14 | 1.2 | 2.34 | – | 7.5 | 21.5 | 160 | seraph J-20 | 1.15 | 2.0 | 1.3* | 9 | 28.5 | 220 |
| fulmar MiG-29 | 1.22 | 2.25 | – | 9 | 28 | 240 | widow YF-23 | 1.2 | 2.2 | 1.6 | 9 | 27.5 | 220 |
| rapier JAS-39 | 1.15 | 2.0 | 1.2 | 9 | 30 | 280 | phantasm F-47 | 1.2* | 2.3* | 1.7* | 9.5 | 30 | 230 |
| aquila F-15 | 1.2 | 2.5 | – | 9 | 23 | 200 | stormbird F/A-18 | 1.06 | 1.8 | – | 7.5 | 26 | 220 |
| oasis M-2000 | 1.2 | 2.2 | – | 9 | 29 | 280 | cobra Su-35 | 1.13 | 2.25 | 1.1 | 9 | 31 | 240 |

\* guess: nothing published.

- [ ] Tests first (`tests/flight.test.mjs`): F-22 level 5 `topMach(s, 11000) === 2.25`, `topMach(s, 0) === 1.21`; level 0 is 1/1.2 of both; `sc` is 1.82 at engine 5 and 0 at engine 4; F-16 `sc` is 0 at every level; integrating `accelAt` from Mach 0.85 at 11 km with afterburner reaches 97 % of Mach 2.25 before `fuel` runs out (also F-15 to Mach 2.5); supercruise: at Mach 1.3 and 11 km with the afterburner off the F-22 settles at Mach 1.82 ± 0.02, and the F-16 falls below Mach 1; below Mach 1 the F-22 settles at its cruise Mach; manual throttle 1.0 gives the same top speed; `turnRate` peaks at `corner`; holding a full turn from cruise, 360° takes 11.5 to 14.5 s in an F-22 at level 5 and at most 20 s in an F-4 at level 5 and an F-5 at level 0; no value is NaN for any jet, level, height 0 to 15 000 m, speed 60 to 800 m/s.
- [ ] Run `npm test`: fails (module missing). Implement. Run again: passes. Commit.

### Task 2: Jets and enemy pilots fly by the new limits

**Files:** Modify `src/entities.js` (`flyArcade`, `update`), `src/ai.js` (speed control, look-ahead), `src/game.js` (afterburner bar uses `stats.fuel`, `addBig` stats, camera FOV range), `src/data.js` (missile turn rates).

**Interfaces:** Consumes Task 1. Produces `ac.mach`, `ac.superCruising` (boolean) for the display.

- [ ] Roll with inertia: rate limited to `stats.roll`, angular acceleration `3 * stats.roll` per second, braking so it stops without overshoot. Turn only bites once banked: factor `0.15 + 0.85 * max(0, cos(bankErr))^1.5`, 1 while firing.
- [ ] AI: `setSpeed(want)`; sprint beyond 3.8 km, otherwise settle near `corner`; terrain look-ahead grows with the time the jet needs to pull up.
- [ ] Missiles and SAMs: scale `turn` so the hit share on a turning, flare-less target stays within 10 points of 1.3.
- [ ] Measure with `arc.js` (wraith at level 5, spook, sparrow): bank to 80° in 0.7 to 1.4 s, circle times as in Task 1 ± 1.5 s, altitude drift under 40 m, loop completes, level again within 1.5 s of release, same at 30 and 60 fps. `gun.js`: mean at most 5.7 s. Enemy crashes per match at most 1.3's + 0.3. Commit.

### Task 3: Display and hangar

**Files:** Modify `src/hud.js`, `src/ui.js`, `src/data.js`.

- [ ] Speed box: km/h, `M 1.45`, status `SUPERCRUISE` / `AFTERBURNER` / `CRUISE` / `BRAKING` / `THROTTLE n%`; G reading. Hangar overview: top speed now and at engine 5, supercruise line, full circle time, g limit. Engine upgrade text says what level 5 unlocks for this jet.
- [ ] Check by screenshot at 844×390 and 1280×720: nothing overlaps. Commit.

### Task 4: Bigger maps

**Files:** Modify `src/world.js`.

**Interfaces:** Produces `world.zone` (half size of the flyable square), `heightAt` valid to the outer edge.

- [ ] Coarse ring around the detailed map out to 72 × 72 km (gorge 48 × 76 km), border heights of the detailed map follow the coarse grid so there is no gap. Water beyond the detailed map is deep. Clouds wrap around the camera.
- [ ] Tests in the page: `heightAt` is continuous across the seam (step under 2 m over 1 m), combat zone warning at the new edge, frame cost within 5 %. Look at it from 300 m and 11 km. Commit.

### Task 5: Cheat combinations

**Files:** Create `src/cheats.js`, `tests/cheats.test.mjs`. Modify `src/save.js` (`redeem` stays, `NOCHEATS` clears the object in place), `src/ui.js`, `src/input.js` or `src/main.js` (listeners), `www/style.css`, `www/index.html`.

**Interfaces:** `COMBOS: {code: 'UDLR…'}`, `class ComboReader { push(dir, now) → code|null; type(char, now) → code|null }`, `app.cheat(code)`.

- [ ] Tests: every code in `PROMO_CODES` has a combination of 6 to 8 moves; none contains another; each has at least two vertical moves; a pause over 2.5 s resets; a wrong start followed by a right combination still works; typed words work; `NOCHEATS` keeps the same object.
- [ ] New `REPAIR`: in a mission, hull, missiles, flares and afterburner back to full.
- [ ] Page checks: swipes on the main menu and the pause screen work, a swipe over a button does not press it, 40 random left-right drags trigger nothing, arrows and words work on PC, nothing works in other menus or while flying, banner shows. Commit.

### Task 6: Volcano

**Files:** Create `src/volcano.js`, `tests/volcano.test.mjs`. Modify `src/world.js` (canyon height, rock colour), `src/models.js` (base), `src/missions.js` (`gorgeStrike`, `gorgeDefence`, texts), `src/ai.js` (strikers dive over the rim).

**Interfaces:** `CRATER = { x, z, floor: 260, floorR: 600, rim: 1500, rimR: 2200, outR: 4200 }`, `volcano(x, z, plateau) → height | null`, `roofAt(x, z) → 820 … 1800`.

- [ ] Tests: floor flat within 2 m inside 500 m; rim 1400 to 1620 m all round; the gorge is open until 4.6 km from the centre and then climbs to the flank at no more than 35°; `roofAt` is 820 in the gorge and at least rim + 200 over the crater.
- [ ] Mission: phase 1 to the foot, phase 2 over the rim and destroy the core, phase 3 out and fight. Batteries on the rim. Scripted run: pop up, roll over, dive, release, pull out with an F-16 at level 2 without touching the wall. Strikers of the defence version hit the core when nobody stops them. Commit.

### Task 7: Altitude roof

**Files:** Modify `src/game.js`, `src/entities.js` (SAM rule), `src/hud.js`, `src/audio.js`, `src/missions.js`.

**Interfaces:** `g.roof: (x, z) → m | null`; `ac.exposed` seconds.

- [ ] Above the roof: red flashing `DIVE! DIVE!`, countdown, alarm; at 4 s the two nearest batteries with a clear line fire at once and keep firing; below it the timer runs down twice as fast. `MAX 820` under the altitude box.
- [ ] Checks: nothing fires during 3.5 s above; missiles fly within 1 s after 4 s; nothing below the roof; missions without a roof unchanged. Commit.

### Task 8: Package

- [ ] Version 1.4 (code 5), README, checks (`e2e`, `t3`, `look`, `hint`, all missions completable), APK and zip, send.
