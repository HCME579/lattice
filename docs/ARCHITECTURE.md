# Architecture notes

Lattice is intentionally small. Three layers:

1. **Main process** (`src/main/`)
   - `index.ts` — creates the BrowserWindow, sets `appUserModelId`,
     registers IPC handlers (`app:info`, `app:ping`, etc.).
   - `updater.ts` — wires `electron-updater`, logs and forwards
     lifecycle events to the renderer via `updater:status`.

2. **Preload bridge** (`src/preload/`)
   - Exposes a typed `window.lattice` API under `contextIsolation`.
     The renderer cannot reach Node directly; everything is funneled
     through this bridge.

3. **Renderer** (`src/renderer/`)
   - React 18 SPA, no SSR.
   - All routes are kept in `MemoryRouter` to avoid file:// quirks
     in the production build.
   - Theming is CSS-custom-property-only: see
     `src/renderer/src/styles/tokens.css`.

## Firebase boundary

| Use case           | Storage                              |
| ------------------ | ------------------------------------ |
| Auth session       | Firebase Auth                        |
| App metadata       | Firestore (`items` collection, etc.) |
| **User media**     | Drive / Dropbox / local FS           |

The `lib/media-routing.ts` module is the single place that knows the
rules for picking a media destination. Everything else calls it.

## Build pipeline

- `electron-vite` orchestrates three builds: `main`, `preload`, and
  `renderer`. Output goes to `dist-electron/{main,preload}` and
  `dist/`.
- `electron-builder` packages the app for Windows (NSIS), macOS
  (DMG), and Linux (AppImage + deb) into `release/${version}/`.
- The `build.productName` is `Lattice` and `appId` is
  `com.hcme579.lattice`.

## CI

`ci.yml` runs typecheck + lint + test + build on every push and PR,
plus an e2e matrix (with Firebase emulators) on Linux / Windows /
macOS. `release.yml` runs only on `v*` tags and publishes via
`softprops/action-gh-release`.
