# Lattice

> A clean, themable Electron + React + Firebase starter built on
> **Radix Primitives** and **CSS Modules**.

Lattice is one of five pro-level starter templates (Keel, Cinder,
Bloom, **Lattice**, Pulse) that share the same Electron 30 / React 18
/ TypeScript / Vite / Firebase foundation but differ in UI library and
visual personality.

Lattice is the **minimal black-and-white** option: an ultra-clean B&W
theme with a single blue accent, system font stack, and **every visual
decision driven by CSS custom properties** — re-skin the entire app by
editing one file.

## Why Lattice?

- **No utility-framework lock-in.** CSS Modules per component, not
  Tailwind. Designers can re-skin the app by editing
  `src/renderer/src/styles/tokens.css`.
- **Radix Primitives, not shadcn.** You own the markup. No generated
  `cn()` wrappers, no surprise class names — just real, readable
  `<Dialog>` / `<Tabs>` / `<DropdownMenu>` from Radix, styled by you.
- **Production-grade plumbing.** `electron-updater` wired and logged,
  `contextIsolation` + `contextBridge` preload, type-safe IPC,
  electron-builder config for NSIS / DMG / AppImage / deb.
- **Firebase done right.** Auth + Firestore, with emulator support
  for CI. **No Firebase Storage** — user media lives in Drive, Dropbox,
  or on the local filesystem (see [User media](#user-media)).

## Features

- ⚛️ **Electron 30 + React 18 + TypeScript 5** with `strict` mode and
  project-references for node/web splits.
- ⚡ **Vite 5** via `electron-vite` (HMR in main / preload / renderer).
- 🎨 **Radix Primitives** + **CSS Modules** + hand-rolled design system.
  - Dialog, Tabs, DropdownMenu, Toast, Tooltip, Label, Slot.
  - All design tokens exposed as CSS custom properties at `:root` /
    `.dark`.
- 🔥 **Firebase v10** modular SDK — Auth (Google + Email/Password) and
  Firestore. Emulator support out of the box.
- 🌗 **Light / dark** theme toggle, persisted to `localStorage`.
- 📦 **`electron-updater`** wired and logging lifecycle events to the
  renderer.
- 🛠 **Tooling**: ESLint flat config, Prettier, Husky, lint-staged,
  commitlint (conventional commits), Vitest, Playwright.
- 🤖 **CI** (`.github/workflows/ci.yml` + `release.yml`) running
  typecheck, lint, test, build, and e2e on Linux / Windows / macOS.

> Add screenshots here. (Screenshots are not committed to the repo.)

## Quick start

```bash
# Requires Node.js 20+ and npm 10+
git clone https://github.com/HCME579/lattice.git
cd lattice
npm install
npm run dev
```

The Electron window will open with the Lattice sign-in screen. Sign in
with the Firebase emulator (see below) or point at a real project via
`.env.local`.

## Firebase setup

Lattice uses **only** Auth and Firestore. No Firebase Storage.

1. Create a Firebase project at <https://console.firebase.google.com>.
2. Enable **Email/Password** and **Google** sign-in under
   *Authentication → Sign-in method*.
3. Create a **Cloud Firestore** database (production mode is fine for
   a starter).
4. Copy `.env.example` → `.env.local` and fill in the values from
   *Project settings → General → Your apps → Web app config*.

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

5. (Optional) Start the emulators for local development:

```bash
firebase emulators:start --only auth,firestore
# in another terminal:
VITE_USE_EMULATOR=true npm run dev
```

The `VITE_USE_EMULATOR=true` flag wires Auth to `localhost:9099` and
Firestore to `localhost:8080`.

### User media

Per project rule #46, **Lattice does not use Firebase Storage for user
media files** (videos, images, audio, exports). Instead, the app
stores a *reference* — a Google Drive file ID, a Dropbox path, or a
local filesystem path — and renders from the user's own storage.

The routing logic lives in `src/renderer/src/lib/media-routing.ts`:

```ts
import { pickMediaTarget, isAllowedMediaReference } from '@/lib/media-routing'

const target = pickMediaTarget('drive', { driveFileId: 'abc123' })
// → { kind: 'drive', fileId: 'abc123' }

isAllowedMediaReference('https://firebasestorage.googleapis.com/...') // → false
```

## Build & release

```bash
npm run build      # produces dist/ and dist-electron/
npm run release    # builds and publishes via electron-builder
```

`npm run release` requires `GH_TOKEN` in the environment (and the
matching GitHub repo under `HCME579/lattice`). It runs
`electron-builder --publish always`, which creates a **draft** GitHub
Release — flip it to "Published" once the artifacts look right.

Code signing is not configured by default. To sign Windows / macOS
builds, set `CSC_LINK` and `CSC_KEY_PASSWORD` in your environment or
in the CI secrets.

## Tech stack

| Layer        | Choice                                       |
| ------------ | -------------------------------------------- |
| Runtime      | Electron 30, Node 20                         |
| UI           | React 18.3 + Radix Primitives                |
| Styles       | CSS Modules + design tokens (no Tailwind)    |
| Bundler      | Vite 5 (via `electron-vite`)                 |
| Language     | TypeScript 5 (`strict`)                      |
| Backend      | Firebase v10 (Auth + Firestore)              |
| Updates      | `electron-updater`                           |
| Packaging    | `electron-builder` (NSIS / DMG / AppImage)   |
| Unit tests   | Vitest (jsdom)                               |
| E2E tests    | Playwright (`@playwright/test` + `_electron`)|
| Lint         | ESLint 9 flat config + Prettier              |
| Hooks        | Husky + lint-staged + commitlint             |
| CI           | GitHub Actions                               |

## Project layout

```
lattice/
├── src/
│   ├── main/                # Electron main process (window, updater, IPC)
│   ├── preload/             # contextBridge: window.lattice
│   ├── renderer/
│   │   ├── index.html
│   │   └── src/
│   │       ├── App.tsx
│   │       ├── main.tsx
│   │       ├── routes/      # AuthRoute, HomeRoute
│   │       ├── components/  # TopBar, ThemeToggle, ui/* (Radix wrappers)
│   │       ├── lib/         # firebase.ts, theme.ts, slug.ts, date.ts, media-routing.ts
│   │       └── styles/      # tokens.css, global.css
│   └── shared/              # types shared between main and renderer
├── tests/
│   ├── unit/                # Vitest
│   └── e2e/                 # Playwright + @playwright/test
├── electron.vite.config.ts
├── tsconfig.{json,node,web}.json
├── vitest.config.ts
├── playwright.config.ts
└── .github/workflows/{ci,release}.yml
```

## Theming

Every visual decision lives in `src/renderer/src/styles/tokens.css`.
Switch dark mode with the `☼/☾` button (or by setting the `.dark` class
on `<html>`). All components reference `var(--*)`, so a designer can
ship a new skin without touching JS/TSX:

```css
:root {
  --accent: #2563eb;        /* ← try changing this */
  --radius-md: 6px;         /* ← or this */
  --font-sans: "Inter", ... /* ← or this */
}
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) © 2026 HCME579
