#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Install Node dependencies"
npm ci

echo "==> Build web app and sync Capacitor"
npm run build:android

echo "==> Assemble debug APK"
(
  cd android
  ./gradlew clean assembleDebug --no-daemon --stacktrace
)

APK_PATH="android/app/build/outputs/apk/debug/app-debug.apk"
if [[ ! -f "$APK_PATH" ]]; then
  echo "APK not found at $APK_PATH" >&2
  exit 1
fi

ls -lh "$APK_PATH"
echo "Build complete: $APK_PATH"
