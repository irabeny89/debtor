# Debtor Mobile

A lightweight mobile application built with React Native and Expo for tracking debtors, managing balances, and recording repayments.

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev) & [Expo](https://expo.dev) (TypeScript)
- **Versioning & Changelog:** [Cocogitto](https://cocogitto.io) (Conventional Commits)
- **CI/CD & Distribution:** GitHub Actions (Automated signed `arm64-v8a` APK builds)

---

## Prerequisites

- **Node.js** (v20+)
- **Java Development Kit (JDK 17)** (required for local Android builds)
- **Android Studio / Android SDK** (with `adb` configured in your `PATH`)
- **Cocogitto (`cog`)** (optional, for automated version bumps)

---

## Local Development

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/irabeny89/debtor
   cd debtor-mobile
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the root directory (ignored by Git):
   ```env
   ANDROID_KEY_ALIAS=debtor-key
   ANDROID_KEYSTORE_PASSWORD=your_keystore_password
   ANDROID_KEY_PASSWORD=your_key_password
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```
   Or build and run directly on a connected Android device / emulator:
   ```bash
   npx expo run:android
   ```

---

## Building a Release APK Locally

This project uses a custom Expo Config Plugin (`plugins/withCustomAndroidBuild.js`) to configure R8 code minification, resource shrinking, keystore signing, and `arm64-v8a` ABI splitting for smaller APK sizes.

1. Place your `debtor-release-key.jks` keystore in the project root.
2. Run the release build script:
   ```bash
   npm run android:clean
   ```
3. The signed, optimized APK will be generated at:
   ```text
   android/app/build/outputs/apk/release/debtor-arm64-v8a-release.apk
   ```

---

## Release & CI/CD Workflow

Releases are automated using **Cocogitto** and **GitHub Actions**:

1. Ensure all commits follow the [Conventional Commits](https://conventionalcommits.org) specification (`feat:`, `fix:`, `chore:`, etc.):
   ```bash
   cog check
   ```
2. Bump the version (automatically updates `package.json`, `app.json`, `CHANGELOG.md`, and creates a `v*` Git tag):
   ```bash
   cog bump --auto
   ```
3. Push the release commit and tag to GitHub:
   ```bash
   git push --follow-tags
   ```
4. GitHub Actions automatically builds the signed `arm64-v8a` APK and attaches it to the corresponding **GitHub Release**.

---

## Troubleshooting

- **App crashes immediately on an Intel (`x86_64`) emulator:**
  Ensure `BUILD_RELEASE_ONLY` is not set in your shell environment when running `npx expo prebuild --platform android --clean` so `x86_64` native libraries are included for local emulation.
- **View live native/JS crash logs:**
  ```bash
  npm run adb:error
  ```

---

## License

MIT
