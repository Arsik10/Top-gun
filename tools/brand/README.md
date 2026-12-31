# Logo and app icon

Rendered with Blender (as a Python module) from the game's own F-22.

```bash
pip install bpy numpy scipy pillow shapely fonttools uharfbuzz
mkdir fonts                      # put Kanit Black Italic here as fonts/kanit.ttf (open licence, npm: @fontsource/kanit)
NODE_PATH=$(npm root -g) node export-jet.js wraith grey f22.json    # needs playwright
Q=1.25 S=72 python word.py       # word mark
Q=1.5  S=72 python mark.py       # the G with its jet
python export.py                 # writes www/logo.webp, www/icon.png and all Android icons
```

`Q` is the size factor and `S` the samples per pixel; lower both for quick drafts.
