/**
 * Shared types between the main process, preload, and renderer.
 */

export type Item = {
  id: string
  name: string
  createdAt: number
  ownerId: string | null
}

export type AppTheme = 'light' | 'dark'

export type AppInfo = {
  appName: string
  appVersion: string
  platform: NodeJS.Platform
  electron: string
  chrome: string
  node: string
}

export type ApiVersion = {
  api: string
}
