# Contributing to Lattice

Thanks for your interest in Lattice. This is a starter template — keep
PRs focused, small, and aligned with the existing conventions.

## Development setup

1. Install Node.js 20+ and npm 10+.
2. `npm install` — also wires up Husky via `prepare`.
3. `npm run dev` — start the Electron app in dev mode.
4. `npm run typecheck` / `npm run lint` / `npm run test` — local checks.
5. `firebase emulators:start --only auth,firestore` — start the
   Firebase emulators in another terminal, then `npm run e2e` for the
   end-to-end smoke test.

## Commit conventions

This repo uses [Conventional Commits](https://www.conventionalcommits.org/)
via `commitlint`. The `commit-msg` Husky hook enforces it.

Examples:

```
feat(items): add "owner" filter on home route
fix(updater): swallow checkForUpdates errors so dev boots cleanly
docs(readme): document VITE_USE_EMULATOR flag
```

## Code style

- TypeScript strict, no `any` outside of type bridges.
- ESLint flat config (`eslint.config.js`) + Prettier (`npm run format`).
- CSS Modules per component, design tokens in
  `src/renderer/src/styles/tokens.css`.
- React function components only; no class components.

## Pull requests

- Open a PR against `main`.
- Fill out the PR template.
- All CI checks must pass: typecheck, lint, test, build, and (when
  feasible) e2e.

## Reporting bugs / requesting features

Use the issue templates at `.github/ISSUE_TEMPLATE/`.
