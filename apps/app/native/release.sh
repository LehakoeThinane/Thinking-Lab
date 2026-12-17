#!/usr/bin/env bash
# Signed builds for testers: Android to Play internal testing, iOS to TestFlight (Platform PRD v1.2, F1).
# Run from the repo root after npm ci, by CI on every push (.github/workflows/platform.yml).
#   apps/app/native/release.sh android   needs JDK 21 and the Android SDK
#   apps/app/native/release.sh ios       needs a Mac with Xcode, signing certificate and profile already installed
# Signing keys come from CI secrets, never from this repo. The build number is the CI run number, so every upload is new.
set -euo pipefail
platform="${1:?android or ios}"
build="${BUILD_NUMBER:?set BUILD_NUMBER}"

# The same app as the test builds (permissions, speech), made by build.sh's preparation steps.
npm run app:build
cd apps/app
rm -rf "$platform"
npx cap add "$platform"
npx cap sync "$platform"
MIC="2to.iQ uses the microphone so you can answer and fill in forms by speaking. You can always type instead."
SPEECH="2to.iQ turns what you say into words, so you can answer and fill in forms by speaking."

if [ "$platform" = android ]; then
  : "${ANDROID_KEYSTORE_BASE64:?}" "${ANDROID_KEYSTORE_PASSWORD:?}" "${ANDROID_KEY_ALIAS:?}" "${ANDROID_KEY_PASSWORD:?}"
  manifest=android/app/src/main/AndroidManifest.xml
  grep -q RECORD_AUDIO "$manifest" || sed -i.bak 's#<application#<uses-permission android:name="android.permission.RECORD_AUDIO" />\n    <application#' "$manifest"
  grep -q RecognitionService "$manifest" || sed -i.bak 's#<application#<queries><intent><action android:name="android.speech.RecognitionService" /></intent></queries>\n    <application#' "$manifest"
  rm -f "$manifest.bak"
  sed -i "s/versionCode [0-9]*/versionCode $build/" android/app/build.gradle
  echo "$ANDROID_KEYSTORE_BASE64" | base64 -d > "$RUNNER_TEMP/upload.jks"
  (cd android && ./gradlew bundleRelease --no-daemon -q)
  aab=android/app/build/outputs/bundle/release/app-release.aab
  jarsigner -sigalg SHA256withRSA -digestalg SHA-256 -keystore "$RUNNER_TEMP/upload.jks" \
    -storepass "$ANDROID_KEYSTORE_PASSWORD" -keypass "$ANDROID_KEY_PASSWORD" "$aab" "$ANDROID_KEY_ALIAS"
  rm -f "$RUNNER_TEMP/upload.jks"
  echo "Signed apps/app/$aab (version code $build)"
else
  : "${APPLE_TEAM_ID:?}" "${ASC_KEY_ID:?}" "${ASC_ISSUER_ID:?}" "${ASC_KEY_P8:?}"
  plist=ios/App/App/Info.plist
  /usr/libexec/PlistBuddy -c "Add :NSMicrophoneUsageDescription string $MIC" "$plist" 2>/dev/null || /usr/libexec/PlistBuddy -c "Set :NSMicrophoneUsageDescription $MIC" "$plist"
  /usr/libexec/PlistBuddy -c "Add :NSSpeechRecognitionUsageDescription string $SPEECH" "$plist" 2>/dev/null || /usr/libexec/PlistBuddy -c "Set :NSSpeechRecognitionUsageDescription $SPEECH" "$plist"
  /usr/libexec/PlistBuddy -c "Add :ITSAppUsesNonExemptEncryption bool false" "$plist" 2>/dev/null || true
  # The App Store Connect API key signs in to Apple for automatic signing and for the upload.
  mkdir -p ~/.appstoreconnect/private_keys
  key=~/.appstoreconnect/private_keys/AuthKey_"$ASC_KEY_ID".p8
  echo "$ASC_KEY_P8" > "$key"
  cd ios/App
  if [ -d App.xcworkspace ]; then target=(-workspace App.xcworkspace); else target=(-project App.xcodeproj); fi
  auth=(-allowProvisioningUpdates -authenticationKeyPath "$key" -authenticationKeyID "$ASC_KEY_ID" -authenticationKeyIssuerID "$ASC_ISSUER_ID")
  xcodebuild "${target[@]}" -scheme App -configuration Release -sdk iphoneos -destination 'generic/platform=iOS' \
    -archivePath "$RUNNER_TEMP/App.xcarchive" DEVELOPMENT_TEAM="$APPLE_TEAM_ID" CODE_SIGN_STYLE=Automatic CURRENT_PROJECT_VERSION="$build" \
    "${auth[@]}" archive -quiet
  cat > "$RUNNER_TEMP/export.plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>upload</string>
  <key>teamID</key><string>$APPLE_TEAM_ID</string>
  <key>signingStyle</key><string>automatic</string>
</dict></plist>
EOF
  # destination=upload sends the build straight to App Store Connect, where it appears in TestFlight.
  xcodebuild -exportArchive -archivePath "$RUNNER_TEMP/App.xcarchive" -exportOptionsPlist "$RUNNER_TEMP/export.plist" \
    -exportPath "$RUNNER_TEMP/export" "${auth[@]}"
  rm -f "$key"
  echo "Uploaded build $build to TestFlight"
fi
