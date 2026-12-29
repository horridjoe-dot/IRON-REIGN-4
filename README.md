# IRON REIGN 4.0

A fresh playable prototype inspired by the supplied IRON REIGN overview. This is not a recovered copy of the original Pocket source.

## Build the Android APK from a phone using GitHub

1. Create a GitHub repository named `iron-reign-4`.
2. Extract this ZIP on your phone.
3. Upload the **contents** of the extracted folder to the repository root. Make sure `.github/workflows/android.yml` is included. GitHub's web uploader may hide dot-folders; if it does, create `.github/workflows/android.yml` manually using the included file's contents.
4. Open the repository's **Actions** tab.
5. Select **Build IRON REIGN Android APK** and tap **Run workflow** (or wait for the automatic build after uploading files).
6. When the run finishes successfully, open it and download the artifact named `iron-reign-4-debug-apk`.
7. Extract the downloaded artifact ZIP and install `app-debug.apk` on your Android phone. Android may ask you to allow installs from your browser or file manager.

## Local development
Requires Node.js 20+, Java 17+, and Android Studio/Android SDK.
- `npm install`
- `npm run build`
- `npx cap add android`
- `npx cap sync android`
- `cd android && ./gradlew assembleDebug`

## Prototype features
- Three.js 3D arena
- First-person and third-person camera toggle
- Twin virtual sticks
- Hold-to-fire ion cannon
- Enemy pursuit and incoming damage
- Health and elimination HUD
- Landscape-first mobile HUD

This is an early prototype. It does not yet include the original project's licensed music, creator blueprints, complete progression, advanced boss campaign, or full original assets.
