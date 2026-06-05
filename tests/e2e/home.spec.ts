import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * End-to-end smoke test:
 *  1. Launches the built Electron app via `_electron.launch()`.
 *  2. Asserts the sign-in screen renders (LATTICE brand + auth form).
 *
 * To exercise the full sign-in flow against the Firebase Auth emulator,
 * run the emulators first and the test will pick up `VITE_USE_EMULATOR`
 * from the env:
 *
 *     firebase emulators:start --only auth,firestore
 *     npm run e2e
 *
 * For CI on Linux, use `xvfb-run --auto-servernum npm run e2e`.
 */

let app: ElectronApplication | null = null
let page: Page | null = null
let dataDir: string | null = null

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'lattice-e2e-'))

  app = await electron.launch({
    args: ['.'],
    cwd: process.cwd(),
    env: {
      ...process.env,
      VITE_USE_EMULATOR: process.env.VITE_USE_EMULATOR ?? 'true',
      VITE_FIREBASE_PROJECT_ID: process.env.VITE_FIREBASE_PROJECT_ID ?? 'lattice-e2e',
      VITE_FIREBASE_AUTH_DOMAIN: process.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'localhost',
      VITE_FIREBASE_API_KEY: process.env.VITE_FIREBASE_API_KEY ?? 'fake-api-key',
      VITE_FIREBASE_STORAGE_BUCKET:
        process.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'lattice-e2e.appspot.com',
      VITE_FIREBASE_MESSAGING_SENDER_ID: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '0',
      VITE_FIREBASE_APP_ID: process.env.VITE_FIREBASE_APP_ID ?? '1:0:web:0',
      ELECTRON_DISABLE_SANDBOX: '1',
      ELECTRON_USER_DATA_DIR: dataDir
    }
  })
  page = await app.firstWindow()
  await page.waitForLoadState('domcontentloaded')
})

test.afterAll(async () => {
  await app?.close()
  app = null
  page = null
  if (dataDir) {
    rmSync(dataDir, { recursive: true, force: true })
    dataDir = null
  }
})

test('sign-in screen renders', async () => {
  test.skip(!page, 'electron app did not launch')
  const brand = page!.getByText('LATTICE', { exact: true })
  await expect(brand).toBeVisible()
  await expect(page!.getByTestId('auth-email')).toBeVisible()
  await expect(page!.getByTestId('auth-google')).toBeVisible()
})
