# Pulling Gs 1.4: heavier jets, cheat combos, volcano base

Status: approved in conversation (2027-01-02). Co-op is version 1.5 and gets its own document.

## Intent

The player finds the jets too arcade: an F-22 flies a full circle in about 5 seconds and no jet gets near its
real speed. They want the game to feel like the real aircraft, with the full real numbers as the reward for
maxing out a jet. They also want cheats to be secret combinations as in San Andreas, and the gorge mission to
have a volcano-shaped base and a height limit that shouts at you.

## Goals

1. **Turning and rolling are heavier.** Full circle at full upgrades: about 12 s in the most agile jets, about
   18 s in the heavy ones. Rolling into a turn takes visibly longer. Hard turns cost speed, and turning gets wider
   the faster you go. Enemies obey the same limits.
2. **Real speeds.** Every jet has its published top speed, higher up than near the ground. Stock jets reach about
   83% of it, engine level 5 reaches all of it (F-22: Mach 2.25).
3. **Supercruise** only on jets that really have it, and only at engine level 5: once supersonic they stay
   supersonic without the afterburner until the pilot brakes or pulls hard.
4. **Mach number and G** on the flight display; real figures on the hangar page.
5. **Bigger maps**, so Mach 2 is usable.
6. **Cheats are combinations**: arrow keys on PC, the same combination swiped on a phone, on the main menu and on
   the pause screen. No menu tab. A "CHEAT ACTIVATED" message confirms.
7. **Volcano**: the gorge ends at a dead volcano. Climb its side, dive into the crater, hit the base on the crater
   floor, pull out.
8. **Altitude roof** in that mission: limit shown next to the altitude; above it a flashing red "DIVE! DIVE!" with
   an alarm; after 4 seconds above it the missile batteries fire.

## Non-goals and things that would make this a failure

- No stalls, blackouts or spins: the player had those removed.
- The stick keeps its meaning: sideways banks fully, hard down flips inverted, holding back loops, letting go
  rolls level. No automatic pull-up.
- Shooting enemies down with the gun must not get harder than it is in 1.3.
- No extra heat on phones: Medium quality frame cost stays within a few percent of 1.3.
- Saves from 1.1 to 1.3 keep working, including cheats already switched on.

## Approaches considered

| Part | Chosen | Not chosen |
|---|---|---|
| Flight | Keep the stick behaviour, replace the limits behind it with physical ones (g limit, corner speed, drag, thrust by altitude and Mach) | Only lower the numbers: no Mach 2.25, no supercruise. Full simulation: brings back stalls. |
| Cheats | One direction combination for both platforms | Typed words with an on-screen keyboard on phones: not a combination. In-flight button combinations: would fire weapons. |
| Volcano | Part of the terrain at the end of the gorge map, so crashes, line of sight and shadows are right | A separate map: loses the gorge run. A model on top of the terrain: wrong collisions. |

## Rules

**Turning.** Lift limited below the corner speed, g limited above it: `rate = max × (v < vc ? v/vc : vc/v)`, softened
a little above the corner. Corner speed follows from the jet's g limit and best turn rate.

**Speed.** The top Mach number rises from the sea-level value to the high-altitude value at 11 km. Without the
afterburner a jet settles at a subsonic cruise speed. Supercruise holds the jet's supercruise Mach once it is
above Mach 1. The afterburner bar grows with the engine level so that the top speed can be reached.

**Upgrades.** Engine: speed, acceleration, afterburner time, and at level 5 supercruise. Airframe: turn and roll.
Level 5 equals the real aircraft; each level below is worth 4% of the stock value.

**Roof.** Limit 820 m along the gorge, rising over the volcano to a little above its rim so that a low, quick
crossing stays legal. Each aircraft has its own timer.

**Cheats.** No combination may contain another one. Cheats that were on or off toggle. The old words also work when
typed on a PC keyboard on the same two screens.

## Left to the builder

Exact numbers per jet (from published data where it exists, marked as a guess where not), the crater's
proportions, the look of the base, the combinations themselves, and how the outer map is drawn.
