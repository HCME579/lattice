import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron'
import type { AppInfo, ApiVersion } from '../shared/types'

const api = {
  getAppInfo: (): Promise<AppInfo> => ipcRenderer.invoke('app:info'),
  ping: (): Promise<string> => ipcRenderer.invoke('app:ping'),
  onUpdaterStatus: (cb: (payload: unknown) => void): (() => void) => {
    const listener = (_e: IpcRendererEvent, payload: unknown): void => cb(payload)
    ipcRenderer.on('updater:status', listener)
    return () => ipcRenderer.removeListener('updater:status', listener)
  }
}

const version: ApiVersion = { api: '0.1.0' }

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('lattice', { ...api, version })
  } catch (err) {
    console.error('[preload] failed to expose lattice API', err)
  }
} else {
  // @ts-expect-error: legacy fallback when contextIsolation is off
  window.lattice = { ...api, version }
}

export type LatticeApi = typeof api & { version: ApiVersion }
