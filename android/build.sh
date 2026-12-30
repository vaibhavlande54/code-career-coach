#!/usr/bin/env bash
set -euo pipefail
# Android SDK platform 35 and build-tools 35.0.0; JDK 8+ or Eclipse compiler.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SDK_JAR="${ANDROID_JAR:?Set ANDROID_JAR to Android SDK platform 35 android.jar}"
BT="${ANDROID_BUILD_TOOLS:?Set ANDROID_BUILD_TOOLS to Android SDK build-tools path}"
KEY="${COACH_KEYSTORE:?Set COACH_KEYSTORE to your private signing keystore}"
PASS="${COACH_PASSFILE:?Set COACH_PASSFILE to your private one-line password file}"
ALIAS="${COACH_KEY_ALIAS:-coach}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/assets/web" "$WORK/classes" "$WORK/dex" "$WORK/gen"
cp "$ROOT"/dist/* "$WORK/assets/web/"
cp "$ROOT/LICENSE" "$WORK/assets/web/LICENSE.txt"
cp "$ROOT/COPYRIGHT" "$WORK/assets/web/COPYRIGHT.txt"
"$BT/aapt2" compile --dir "$ROOT/android/res" -o "$WORK/res.zip"
"$BT/aapt2" link -I "$SDK_JAR" --manifest "$ROOT/android/AndroidManifest.xml" --java "$WORK/gen" -A "$WORK/assets" -o "$WORK/base.apk" "$WORK/res.zip"
if [[ -n "${ECJ_JAR:-}" ]]; then
 java -jar "$ECJ_JAR" -1.8 -proc:none -bootclasspath "$SDK_JAR:$BT/core-lambda-stubs.jar" -d "$WORK/classes" $(find "$ROOT/android/src" "$WORK/gen" -name '*.java')
else
 javac -source 8 -target 8 -bootclasspath "$SDK_JAR:$BT/core-lambda-stubs.jar" -d "$WORK/classes" $(find "$ROOT/android/src" "$WORK/gen" -name '*.java')
fi
(cd "$WORK/classes" && zip -q -r "$WORK/classes.zip" .)
"$BT/d8" --min-api 26 --lib "$SDK_JAR" --output "$WORK/dex" "$WORK/classes.zip"
cp "$WORK/base.apk" "$WORK/unsigned.apk"
(cd "$WORK/dex" && zip -q -j "$WORK/unsigned.apk" classes.dex)
"$BT/zipalign" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"
OUT="${1:-$ROOT/Code-Career-Coach-Android-v1.3.1.apk}"
"$BT/apksigner" sign --ks "$KEY" --ks-key-alias "$ALIAS" --ks-pass "file:$PASS" --v4-signing-enabled false --out "$OUT" "$WORK/aligned.apk"
"$BT/apksigner" verify --verbose --print-certs "$OUT"
"$BT/zipalign" -c -p 4 "$OUT"
sha256sum "$OUT"
