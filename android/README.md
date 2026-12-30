# Android v1.3.1 — signed beta
Code & Career Coach includes the same Python-trained topic model, 54 lessons, 90 test questions, 11 named company study tracks, and 144 DSA solution snippets as the web version. Both web routes and Practice are bundled offline in a native WebView wrapper. Job-description text file selection and text/JSON report exports use Android's system document picker. Official HTTPS references open through an external browser only on user action. The embedded WebView serves only bundled assets using a reserved HTTPS origin; network requests are denied by the resource interceptor and CSP. INTERNET permission is retained for Android WebView HTTPS-origin compatibility, not to upload answer data. The optional Ollama desktop coaching is not available in the APK.

- Android 8.0+ (API 26), target Android 14 (API 34); package com.codecareercoach.mobile; version code 3.
- APK SHA-256: `de3d9d4fe8b93f37cb81572842b34cecab68c35227e3c6a6609dd24309947e95`.
- Signing certificate SHA-256: `9d82a1b4e3bb919da3a036ca298e1b27dc64a24ea4bb03461a15a84ddf6302f5`.
- Dedicated 3072-bit RSA key, signature v2/v3 verified. Keep signing key and passphrase owner-controlled and offline; never commit them. Future compatible updates increment versionCode and use the same signer.

Build from this repository using Android SDK platform 35, build-tools 35.0.0, JDK 8+ (or Eclipse ECJ), and your own protected key. Set ANDROID_JAR, ANDROID_BUILD_TOOLS, COACH_KEYSTORE and COACH_PASSFILE (one-line secret file), optionally ECJ_JAR and COACH_KEY_ALIAS. Run `bash android/build.sh`. The source includes the WebView wrapper, original assets, test fixture generator, GPL v3 license, and exact build script. Do not distribute keystore passwords or secrets.

Verified: manifest/launch activity metadata, alignment, signature, exact bundled web assets, extracted model and test logic, native report bridge mock; no physical Android device or emulator available in the build environment. Installation and native file picker behavior still need real-device validation. Do not treat it as a Play Store or production-validated release.
