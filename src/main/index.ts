import { app, BrowserWindow, shell, ipcMain, type IpcMainInvokeEvent } from 'electron'
import { join } from 'node:path'
import { initAutoUpdater } from './updater'
import type { AppInfo } from '../shared/types'

const APP_NAME = 'Lattice'
const isDev = !app.isPackaged

let mainWindow: BrowserWindow | null = null

function createMainWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 1200,
    height: 780,
    minWidth: 800,
    minHeight: 560,
    show: false,
    title: APP_NAME,
    backgroundColor: '#ffffff',
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  win.on('ready-to-show', () => {
    win.show()
  })

  win.webContents.setWindowOpenHandler((details) => {
    void shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (isDev && process.env['ELECTRON_RENDERER_URL']) {
    void win.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    void win.loadFile(join(__dirname, '../renderer/index.html'))
  }

  return win
}

function registerIpcHandlers(): void {
  ipcMain.handle('app:info', (): AppInfo => ({
    appName: APP_NAME,
    appVersion: app.getVersion(),
    platform: process.platform,
    electron: process.versions.electron ?? '',
    chrome: process.versions.chrome ?? '',
    node: process.versions.node ?? ''
  }))

  // Generic ping handler used by the e2e test to confirm the preload bridge is up.
  ipcMain.handle('app:ping', (_e: IpcMainInvokeEvent) => 'pong')
}

app.setName(APP_NAME)

app.whenReady().then(() => {
  // Tell the OS how to identify this app (used for Windows taskbar grouping).
  app.setAppUserModelId(`com.hcme579.${APP_NAME.toLowerCase()}`)

  registerIpcHandlers()
  mainWindow = createMainWindow()
  initAutoUpdater(mainWindow)

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      mainWindow = createMainWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
