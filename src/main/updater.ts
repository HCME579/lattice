import { app, type BrowserWindow } from 'electron'
import { autoUpdater, type ProgressInfo, type UpdateInfo } from 'electron-updater'
import log from 'electron-log/main'

/**
 * Wire up electron-updater.
 *
 * Runs only in production builds. The autoUpdater is fire-and-forget:
 * we log the lifecycle but never block the app on an update check.
 */
export function initAutoUpdater(win: BrowserWindow): void {
  if (!app.isPackaged) {
    log.info('[updater] Skipping autoUpdater in development build')
    return
  }

  autoUpdater.autoDownload = true
  autoUpdater.autoInstallOnAppQuit = true

  const safeSend = (channel: string, payload: unknown): void => {
    if (win.isDestroyed()) return
    win.webContents.send(channel, payload)
  }

  autoUpdater.on('checking-for-update', () => {
    log.info('[updater] checking-for-update')
    safeSend('updater:status', { state: 'checking' })
  })

  autoUpdater.on('update-available', (info: UpdateInfo) => {
    log.info('[updater] update-available', info.version)
    safeSend('updater:status', { state: 'available', version: info.version })
  })

  autoUpdater.on('update-not-available', (info: UpdateInfo) => {
    log.info('[updater] update-not-available', info.version)
    safeSend('updater:status', { state: 'up-to-date', version: info.version })
  })

  autoUpdater.on('download-progress', (progress: ProgressInfo) => {
    safeSend('updater:status', {
      state: 'downloading',
      percent: progress.percent
    })
  })

  autoUpdater.on('update-downloaded', (info: UpdateInfo) => {
    log.info('[updater] update-downloaded', info.version)
    safeSend('updater:status', { state: 'downloaded', version: info.version })
  })

  autoUpdater.on('error', (err: Error) => {
    log.error('[updater] error', err)
    safeSend('updater:status', { state: 'error', message: err.message })
  })

  void autoUpdater
    .checkForUpdates()
    .catch((err) => log.error('[updater] checkForUpdates failed', err))
}
