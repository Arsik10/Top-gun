#!/usr/bin/env bash
# Builds the Mac version on Linux, without a Mac: an app for both kinds of Mac (Apple chips and Intel) plus the plain browser page.
# Needs: zig (pip install ziglang, or ZIG=/path/to/zig), rcodesign (cargo install apple-codesign, or RCODESIGN=/path), python3, zip, and www/game.js (npm run build).
set -euo pipefail
cd "$(dirname "$0")"; ROOT="$(cd .. && pwd)"; ZIG="${ZIG:-zig}"; RCODESIGN="${RCODESIGN:-rcodesign}"; OUT="${OUT:-$ROOT/dist/PullingGs-Mac.zip}"
VERSION="${VERSION_NAME:-$(python3 -c "import json;print(json.load(open('$ROOT/package.json'))['version'])")}"; BUILD="${VERSION_CODE:-1}"
[ -f "$ROOT/www/game.js" ] || { echo "www/game.js missing - run: npm run build"; exit 1; }
W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT; TOP="$W/Pulling Gs for Mac"; APP="$TOP/Pulling Gs.app"; mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources" "$(dirname "$OUT")"

for a in aarch64 x86_64; do $ZIG cc -target $a-macos.11.0 -O2 -s -Wall -Wextra -Werror -o "$W/$a" main.c; done
python3 - "$APP/Contents/MacOS/PullingGs" "$W/x86_64" "$W/aarch64" <<'PY'
import struct, sys # one file with both programs in it; macOS picks the right one
out, *parts = sys.argv[1:]; A = 14; data = [open(p, 'rb').read() for p in parts]; head = struct.pack('>II', 0xCAFEBABE, len(data)); pos = 1 << A; body = b''
for d in data:
    cpu, sub = struct.unpack('<II', d[4:12]); head += struct.pack('>IIIII', cpu, sub, pos, len(d), A); body += d; pad = -len(d) % (1 << A); body += b'\0' * pad; pos += len(d) + pad
open(out, 'wb').write(head.ljust(1 << A, b'\0') + body)
PY
chmod 755 "$APP/Contents/MacOS/PullingGs"; cp icon.icns "$APP/Contents/Resources/icon.icns"; cp -r "$ROOT/www" "$APP/Contents/Resources/www"; printf 'APPL????' > "$APP/Contents/PkgInfo"
cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>Pulling Gs</string>
  <key>CFBundleDisplayName</key><string>Pulling Gs</string>
  <key>CFBundleIdentifier</key><string>com.pullinggs.game</string>
  <key>CFBundleExecutable</key><string>PullingGs</string>
  <key>CFBundleIconFile</key><string>icon</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleInfoDictionaryVersion</key><string>6.0</string>
  <key>CFBundleShortVersionString</key><string>$VERSION</string>
  <key>CFBundleVersion</key><string>$BUILD</string>
  <key>CFBundleSupportedPlatforms</key><array><string>MacOSX</string></array>
  <key>LSMinimumSystemVersion</key><string>11.0</string>
  <key>LSApplicationCategoryType</key><string>public.app-category.action-games</string>
  <key>NSPrincipalClass</key><string>NSApplication</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSSupportsAutomaticGraphicsSwitching</key><true/>
  <key>NSLocalNetworkUsageDescription</key><string>To fly with a friend on the same Wi-Fi.</string>
  <key>NSAppTransportSecurity</key><dict><key>NSAllowsArbitraryLoads</key><true/><key>NSAllowsLocalNetworking</key><true/></dict>
</dict></plist>
PLIST
"$RCODESIGN" sign "$APP" > "$W/sign.log" 2>&1 || { cat "$W/sign.log"; exit 1; } # a local signature: seals the files, so that macOS does not call the app damaged
mkdir "$TOP/Play in the browser"; cp -r "$ROOT/www/." "$TOP/Play in the browser/"; cp "READ ME FIRST.txt" "$TOP/"
rm -f "$OUT"; (cd "$W" && zip -q -r -y "$OUT" "Pulling Gs for Mac"); echo "Built $OUT ($(du -h "$OUT" | cut -f1))"
