# Step 1 (1.6): look, cockpit, Mac. Implementation plan

**Goal:** the look, lights, vapour, pilot, cockpit view and Mac version of the design.
**Architecture:** new `src/clouds.js` (cover function, baked billow map, traced deck), `src/water.js` (taken out of world.js), `src/lights.js` (lamps, glare),
`src/vapour.js`, `src/cockpit.js` (pilot, panels, view). World, game and hud only wire them.
**Spec:** docs/superpowers/specs/2027-01-02-v2-design.md

## Global constraints
- Medium ≤ +10 %, Low ≤ +5 % frame cost against 1.5 (`tools/check/frames.js`). No shader errors in Chromium and WebKit (`tools/check/safari.js`).
- Old saves load. Single-player rules unchanged. `npm test` green.

## Review focus
1. Camera inside, just above and just below the cloud deck; terrain and jets that poke through it.
2. Enemies, missiles and the gun view stay readable at night and against the sun.
3. Cockpit view: looking around, gun zoom, being shot down, co-op respawn, no-post and post pipelines.
4. Old phones: no WebGL extension beyond what 1.5 needed; bake time at mission start under a second.
5. Mac: no admin rights, blocked app, missing internet, progress kept between starts.

### Task 1: Sky, sun and times of day
- [ ] `TIMES` with ember and night, palette uniforms in the sky bake, cirrus and stars in the sky shader, sun glare; looks for the film grade. Test: every
  time has all fields; sun colour finite; missions only use known times.
### Task 2: Cloud deck
- [ ] `clouds.js`: bake, material, per-mission cover/base/thickness, shadows from the same cover function; sprites and the half-resolution pass removed.
### Task 3: Water
- [ ] `water.js`: wave bake, reflections, glitter, foam kept, ripples and planar mirror kept on High.
### Task 4: Lights and plume
- [ ] lamps per jet from wing layout, strobes, strip lights, ground lights at night, plume with diamonds.
### Task 5: Vapour
- [ ] wing vapour by g and speed, cone at Mach 1 with bang, contrails.
### Task 6: Pilot and cockpit view
- [ ] pilot and seat in every jet, canopy glass on phones too; panels, head-up display, view switch, settings.
### Task 7: Missions use it
- [ ] time, cover and height per mission; start heights above the deck where it is a sea.
### Task 8: Mac
- [ ] app bundle, browser page, read-me, tests in WebKit.
### Task 9: Package 1.6
