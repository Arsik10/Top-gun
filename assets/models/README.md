# Real aircraft models

Drop binary glTF files (`.glb`) here to replace the built-in procedural aircraft, then run
`npm run models` (and `npm run apk` for Android). See `tools/pack-models.js` for the options.

- File name = aircraft id: `sparrow`, `kite`, `kestrel`, `javelin`, `bulldog`, `tempest`, `fulmar`,
  `rapier`, `stormbird`, `cobra`, `cyclone`, `wraith`, `spectre`, `seraph` — e.g. `kestrel.glb`.
  Or map any file name in `models.json`.
- Nose should point along -Z with +Y up (the glTF default "forward" is +Z, so most models need
  `"rotY": 180` in `models.json`). The game centres the model and scales it to the aircraft's length.
- Keep models light for phones: under ~20k triangles and ~1–2 MB each, textures 1024 px or smaller,
  no Draco / meshopt compression.
- Only use models you are allowed to redistribute (your own work, CC0, or CC-BY with credit) and
  keep the author/licence of each one in a `CREDITS.md` next to it. Do not use models ripped from
  other games.
