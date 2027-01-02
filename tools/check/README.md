# Play checks

Scripts that play the built game in a headless browser. They need Playwright (`NODE_PATH=$(npm root -g) node tools/check/<name>.js`)
and `npm run build` first. `npm test` covers the rules that need no browser.

| Script | What it answers |
|---|---|
| `playthrough.js` | menu, mission, win, loss, saving, cheats with real clicks and keys |
| `touch.js`, `look.js`, `cheat.js touch` / `pc` | sticks and buttons with several fingers, free look, secret combinations |
| `handling.js <jet> <level>` | bank, circle, loop, flip and roll times at 30 and 60 fps |
| `gun.js new` | time to shoot a jet down from behind |
| `human.js - c1,c2,...` | how an average player fares in dogfight missions (`-` = this build, or a folder with another build) |
| `bal.js - crash` / `missile` / `defend`, `samthreat.js` | AI crashes, missile hits, survival under attack, danger of ground batteries |
| `finish.js 0` / `1` / `special` | can every mission be completed |
| `crater.js agm` / `bomb`, `roof.js`, `gorge.js`, `strikers.js` | the volcano mission from both sides |
| `map.js - <quality>`, `warn.js`, `review.js` | terrain seam and collisions, PULL UP, odds and ends |
| `frames.js <quality>` | frame cost next to an older build: `OLD=/path/to/old/www` |
| `cockpit.js <quality> [jet]` | the view from the pilot's seat: switching, looking around, firing, being shot down (`VIEW=cockpit` in front of any other check runs it from the seat) |
| `look.lab.js`, `parts.js`, `safari.js` | pictures of any place, time and sky; what each part of the picture costs; the game in Safari's engine |
| `shot.js`, `wide.js` | pictures |

Two players (two browsers joined through a small test server, or through the phone's own hub run on this computer; the latter needs a JDK):

| Script | What it answers |
|---|---|
| `coop.js`, `duocost.js` | do both devices show the same battle, and what does it cost |
| `duofinish.js c1,c2,needle:0` / `duohuman.js c2` | can two finish a mission; how two average players fare |
| `respawn.js [loss]`, `badline.js` | coming back after being shot down; a line that loses a fifth of everything |
| `lobby.js code` / `nearby` / `pc` | hosting, joining, flying, pausing and leaving with real taps |
| `drops.js short` / `long` / `respawn` / `away` / `slow` / `late` | lost Wi-Fi, sleeping phones, slow people, joining in mid-mission |
| `direct.js`, `hub/run.js`, `starts.js`, `fuzz.js` | direct connection, the phone's hub, start positions, hostile messages |
