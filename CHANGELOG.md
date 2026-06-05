# Changelog

All notable changes to Lattice are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial scaffold: Electron 30 + React 18 + TypeScript + Vite.
- Firebase Auth (Google + Email/Password) and Firestore wiring with
  emulator support.
- Radix Primitives + CSS Modules UI library:
  Dialog, Tabs, DropdownMenu, Toast, Tooltip, Label, Slot.
- Sample feature: sign-in → home (item list) → new-item dialog → toast.
- Themable design system driven entirely by CSS custom properties.
- Light/dark theme toggle with `localStorage` persistence.
- `electron-updater` integration with logging and renderer status events.
- Vitest unit tests (`slug`, `date`, `media-routing`) and Playwright e2e.
- Husky + lint-staged + commitlint + Prettier + ESLint flat config.
- CI workflows (`ci.yml`, `release.yml`) for typecheck, lint, test,
  build, and e2e (with Firebase emulators on Java 17).
