#!/usr/bin/env bash
# Builds a signed, installable APK without Gradle or Android Studio.
# Needs: aapt2, zipalign, apksigner, dalvik-exchange (dx) or d8, a JDK, and an android.jar.
#   Ubuntu/Debian:  sudo apt install aapt zipalign apksigner dalvik-exchange android-sdk-platform-23 default-jdk
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(cd .. && pwd)"
ANDROID_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
OUT="$ROOT/dist/PullingGs.apk"
KS="keystore/skytalon-debug.jks"; KS_PASS="skytalon"; KS_ALIAS="skytalon"
B=build
rm -rf "$B"; mkdir -p "$B/classes" "$B/gen" "$B/assets" "$ROOT/dist" keystore

[ -f "$ROOT/www/game.js" ] || { echo "www/game.js missing - run: npm run build"; exit 1; }
cp -r "$ROOT/www" "$B/assets/www"

if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -storepass "$KS_PASS" -keypass "$KS_PASS" -alias "$KS_ALIAS" \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Sky Talon, O=Sky Talon, C=US" 2>/dev/null
fi

aapt2 compile --dir res -o "$B/res.zip"
aapt2 link -o "$B/unsigned.apk" -I "$ANDROID_JAR" --manifest AndroidManifest.xml -A "$B/assets" --java "$B/gen" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "${VERSION_CODE:-7}" --version-name "${VERSION_NAME:-1.6}" "$B/res.zip"

javac -nowarn -source 8 -target 8 -bootclasspath "$ANDROID_JAR" -d "$B/classes" $(find src "$B/gen" -name '*.java') 2>&1 | grep -v -E "warning|^Note|^[0-9]+ warning|Picked up" || true
if command -v d8 >/dev/null 2>&1; then d8 --min-api 24 --lib "$ANDROID_JAR" --output "$B" $(find "$B/classes" -name '*.class')
else dalvik-exchange --dex --min-sdk-version=24 --output="$B/classes.dex" "$B/classes"; fi
(cd "$B" && zip -q -j unsigned.apk classes.dex)

zipalign -f -p 4 "$B/unsigned.apk" "$B/aligned.apk"
apksigner sign --ks "$KS" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" --ks-key-alias "$KS_ALIAS" \
  --min-sdk-version 24 --v1-signing-enabled true --v2-signing-enabled true --out "$OUT" "$B/aligned.apk"
rm -f "$OUT.idsig"
apksigner verify --min-sdk-version 24 "$OUT" && echo "Built $OUT ($(du -h "$OUT" | cut -f1))"
