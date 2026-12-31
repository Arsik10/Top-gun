# Sky Talon

An offline 3D jet-combat game for **PC (any modern browser)** and **Android phones/tablets**.
Arcade pace with simulator ideas: energy-bleeding turns, stalls, G-load, module damage, gun overheating,
IR/radar missiles, flares, rockets, bombs and guided air-to-ground weapons.

Everything is original to this project: the 14 aircraft are procedurally generated fictional designs,
all sound is synthesized at runtime, and there are no downloaded assets — so the game is tiny and needs
no network connection at all.

## Play

| Platform | How |
|---|---|
| **Android** | Copy `dist/SkyTalon.apk` to the phone and open it (allow "install unknown apps" when asked). Android 7.0+. |
| **PC** | Open `www/index.html` in Chrome, Edge or Firefox — or run `npm start` and open http://localhost:8080 |

Progress is saved on the device automatically.

## Controls

**Touch** — left thumb: floating flight stick (drag anywhere on the left half). Right side: `GUN` (hold),
`MISSILE` (fires the selected weapon), `FLARE`, `TARGET` (cycle to the next enemy), `WEAPON`, and in Easy mode
`BOOST` (afterburner, uses a recharging fuel bar) and `BRAKE`. Assisted/Manual modes use a throttle slider instead.

**Keyboard / mouse**

| Action | Key |
|---|---|
| Pitch / roll | `W` `S` / `A` `D` (or arrow keys) |
| Rudder | `Q` `E` |
| Throttle up / down | `Shift` / `Ctrl` (or `Z`) — keep holding `Shift` at 100% for afterburner |
| Gun | `Space` or left mouse |
| Fire selected weapon | `F` or right mouse |
| Switch weapon / next target | `R` / `T` (or `Tab`) |
| Flares / airbrake / camera | `G` / `B` / `C` |
| Pause | `Esc` or `P` |

Gamepads work too (left stick, RT gun, A fire, B flares, X target, Y weapon, bumpers throttle).

*Settings → Flight controls* has three modes:

- **Easy** (default) — the stick points the nose: left/right turns, up/down climbs and dives. The jet banks
  itself, the camera stays level with the horizon, the gunsight snaps to targets and the lock follows whoever
  is closest to your sight.
- **Assisted** — you roll and pull like a real aircraft, with auto-level and coordinated turns.
- **Manual** — full simulator control, no help.

Campaign difficulty, stick sensitivity, graphics quality (Low / Medium / High) and pitch inversion are there too.

## What's in the game

- **Campaign** — 24 story missions in 6 chapters (dogfights, ground and naval strikes, bomber and VIP escorts,
  intercepts, ace duels, a low-level gorge run), rated 1–3 stars.
- **Special Ops** — six operations, each playable **from both sides** (also Bulwark airbase raid, Trident fleet action, Ghost Trail reconnaissance):
  - *Operation Guardian* — escort the presidential transport, or intercept it.
  - *Operation Anvil* — escort the bomber raid, or stop it.
  - *Operation Needle* — fly the gorge under the radar and destroy the Command Core, or defend it.
- **Battle modes** — Team Dogfight, Ace Duel, Survival (endless waves), Ground Assault, Free Flight;
  three difficulty levels.
- **Hangar progression** — earn credits and XP, raise your hangar level (1–20) to unlock five tiers of aircraft.
  Each aircraft has five upgrade tracks (engine, airframe, armor, avionics, gun).
- **Armory** — choose a primary air-to-air missile and a secondary ordnance load per aircraft
  (heat-seekers, radar missiles, rocket pods, bombs, guided air-to-ground missiles).
- **Customization** — 12 paint schemes, wingtip trail colors and tail emblems.

## Promo codes

Main menu → **Promo Code**.

| Code | Effect |
|---|---|
| `ALLJETS` | Every aircraft unlocked |
| `ALLMISSIONS` | Every campaign mission and special operation unlocked |
| `INFINITECASH` | Infinite credits |
| `ARSENAL` | All weapons, paints, trails and emblems |
| `MAXHANGAR` | Hangar level 20 |
| `IRONHIDE` | Invulnerability (enter again to switch off) |
| `WINCHESTER` | Unlimited ammunition (enter again to switch off) |
| `TALONMASTER` | Everything above except invulnerability / unlimited ammo |
| `BONUS50K` | +50,000 credits, once |
| `NOCHEATS` | Switch all cheats off |

## Real 3D aircraft models

The built-in aircraft are generated procedurally. To use real 3D models instead, put `.glb` files in
`assets/models/` (named after the aircraft id, e.g. `kestrel.glb`) and run `npm run models`, then `npm run apk`.
The game centres and scales each model automatically; aircraft without a model keep the built-in shape.
Details and requirements are in `assets/models/README.md`.

## Graphics

Settings → *Graphics* picks a preset (Low / Medium / High); *Effects* switches each technique on its own:
procedural noise, normal & roughness maps, parallax occlusion, clearcoat flake paint, planar reflections, soft
shadows, ambient occlusion, leaf translucency, ripple simulation, volumetric smoke, volumetric clouds, god rays,
heat haze, per-object motion blur, bloom and colour grade. The sky is computed from Rayleigh/Mie scattering for
each time of day and also lights the aircraft (HDRI-style).

Phones default to Medium at 30 fps. The game lowers its internal resolution by itself when a device cannot keep
up. If a phone still runs hot, choose Low.

## Build from source

```bash
npm install
npm run build        # bundles src/ into www/game.js
npm run models       # optional: embed assets/models/*.glb into www/models.js
npm run apk          # build + package dist/SkyTalon.apk
```

`npm run apk` uses plain command-line Android tools (no Gradle / Android Studio). On Ubuntu/Debian:

```bash
sudo apt install aapt zipalign apksigner dalvik-exchange android-sdk-platform-23 default-jdk
```

The APK is signed with the debug key in `android/keystore/` (password `skytalon`) so that rebuilt versions
install over each other. Use your own key before publishing anywhere.

The app name shown on the phone is set in `android/res/values/strings.xml`, the in-game title in `src/data.js`
(`GAME_TITLE`) and the page title in `www/index.html`.

## Layout

```
src/        game source (ES modules, three.js)
  data.js      aircraft, weapons, upgrades, paints, promo codes
  missions.js  campaign, special operations, battle modes
  entities.js  flight model, damage model, weapons
  ai.js        AI pilots
  game.js      battle runtime (projectiles, mission flow, camera)
  world.js     procedural terrain, water, trees, sky, clouds
  gfx.js       effect switches, atmosphere, baked textures, material patches
  post.js      off-screen pipeline (volumetric clouds, god rays, AO, motion blur, grade)
  models.js    procedural aircraft and ground units
  glb.js       optional imported 3D aircraft models
  hud.js / ui.js / input.js / audio.js / fx.js / save.js / main.js
www/        the playable game (index.html, style.css, bundled game.js, models.js)
assets/     drop-in 3D models (assets/models/*.glb)
android/    WebView wrapper + build-apk.sh
dist/       SkyTalon.apk
tools/      local server, icon generator
```
