# Digital Fae Tarot

A full **78-card** fae-themed tarot reading app. Choose a three- or five-card spread, shuffle, pick from the deck windows, flip each card, and read Waite-based meanings in a living grimoire.

## Ritual flow

1. Choose **Three cards** (Past · Present · Future) or **Five cards** (cross: Past · Present · Future · Challenge · Likely Outcome).
2. Shuffle, then pick one card from each exact window of the shuffled deck.
3. Tap a card to turn it between story art and title/orientation; the grimoire follows the turned card.
4. Copy the reading as plain text when you want to keep it.

Cards fall upright or reversed (~1 in 7 reversed). Short plain-English glosses sit above the longer book text; the opposite orientation is collapsed until you open it.

## Run locally

```bash
npm install
npm run dev
```

Then open the Vite URL (usually [http://localhost:5173](http://localhost:5173)).

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development server |
| `npm run build` | Production build → `dist/` |
| `npm run build:android` | Web build + sync into `android/` |
| `bash scripts/build-android-apk.sh` | Full debug APK build (same steps as CI) |
| `npm run android` | Build, sync, open Android Studio |
| `npm run android:run` | Build, sync, run on device/emulator |
| `npm run preview` | Preview the production build |
| `npm test` | Vitest once |
| `npm run lint` | ESLint |

Serve the built site as a static SPA so `/images/...` paths resolve.

## Android app

This project ships as a native Android app via [Capacitor](https://capacitorjs.com/). The React UI and all card art are bundled into the APK — readings work offline after install (Google Fonts still load from the network when available).

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Android Studio](https://developer.android.com/studio) (includes the Android SDK)
- JDK 17+ (Android Studio usually bundles one)

Set `ANDROID_HOME` if needed, for example:

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$PATH:$ANDROID_HOME/platform-tools"
```

### Build and run on a device or emulator

```bash
npm install
npm run android
```

`npm run android` builds the web app, syncs it into `android/`, and opens the project in Android Studio. From there use **Run ▶** to install on a connected phone or emulator.

Other scripts:

| Script | Purpose |
|--------|---------|
| `npm run build:android` | Production web build + `cap sync android` |
| `bash scripts/build-android-apk.sh` | Full debug APK build (same steps as CI) |
| `npm run android:run` | Build, sync, and launch via CLI (`cap run android`) |

### Release APK / Play Store bundle

In Android Studio: **Build → Generate Signed Bundle / APK**. Use your own keystore for release builds.

App id: `com.jellycattysol.faetarot`

### Download the Android app on your phone (no terminal)

**Easiest:** open the [**Releases**](https://github.com/jellycatty-sol/tarot-cards-app/releases/latest) page on your phone’s browser, download **`app-debug.apk`**, then open it to install. If Android asks, allow installs from your browser or Files app.

Direct link to the current build: [fae-tarot-mobile-1.0.13](https://github.com/jellycatty-sol/tarot-cards-app/releases/tag/fae-tarot-mobile-1.0.13) — download **`Digital-Fae-Tarot-1.0.13.apk`** (~35 MB)

Card art is shipped as WebP (max 1280px wide) instead of full-size PNGs, cutting the install size from ~520 MB to ~35 MB with no cards removed.

### Download from GitHub Actions (optional)

When Actions minutes are available, pushes to `main` also trigger the [**Build Android APK**](https://github.com/jellycatty-sol/tarot-cards-app/actions/workflows/android-apk.yml) workflow.

1. Open a successful workflow run on the **Actions** tab.
2. Scroll to **Artifacts** and download `digital-fae-tarot-debug`.
3. Unzip and install `app-debug.apk`.

To build on demand: **Actions → Build Android APK → Run workflow**.

The APK is an unsigned **debug** build — fine for sideloading. For Play Store release, sign the app with your own keystore in Android Studio.

If a workflow run fails instantly with **“Actions budget is preventing further use”**, use the **Releases** download above instead.

## Deck & meanings

- Deck data and spreads live in [`src/tarotData.js`](src/tarotData.js). Set `MAJORS_ONLY_DECK` to `true` to ship majors only while art or copy is in progress.
- Grimoire prose paraphrases A. E. Waite’s *Pictorial Key to the Tarot* into modern English (`tarotMajorBook.js`, `tarotMinorBook*.js`).
- Card art lives under [`public/images/`](public/images/) — fronts per card; majors get per-card identity backs; minors share a suit identity back.
- Creative art brief: [`docs/nano-banana-image-prompts.md`](docs/nano-banana-image-prompts.md).

## Attribution

Interpretive language is inspired by the public-domain tradition of the Rider–Waite–Smith deck via Waite’s *Pictorial Key*. The fae artwork and Digital Fae presentation are original to this project.
