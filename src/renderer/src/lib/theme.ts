/**
 * Theme store — light/dark with localStorage persistence.
 *
 * Applies a `.dark` class to <html> so the cascade in tokens.css can
 * re-skin the whole app from a single source of truth.
 */

import { useEffect, useSyncExternalStore } from 'react'
import type { AppTheme } from '@shared/types'

const STORAGE_KEY = 'lattice:theme'
const DARK_CLASS = 'dark'

const listeners = new Set<() => void>()

function read(): AppTheme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') return stored
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'light'
}

let current: AppTheme = typeof window !== 'undefined' ? read() : 'light'

function apply(theme: AppTheme): void {
  const root = document.documentElement
  if (theme === 'dark') root.classList.add(DARK_CLASS)
  else root.classList.remove(DARK_CLASS)
  root.dataset['theme'] = theme
}

function emit(): void {
  for (const cb of listeners) cb()
}

export function setTheme(theme: AppTheme): void {
  current = theme
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, theme)
  }
  apply(theme)
  emit()
}

export function toggleTheme(): void {
  setTheme(current === 'dark' ? 'light' : 'dark')
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function getSnapshot(): AppTheme {
  return current
}

function getServerSnapshot(): AppTheme {
  return 'light'
}

export function useTheme(): [AppTheme, (next: AppTheme) => void, () => void] {
  // Apply on first mount in case the value was read from localStorage
  // before React hydrated (e.g. via a script tag in index.html).
  useEffect(() => {
    apply(current)
  }, [])

  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return [theme, setTheme, toggleTheme]
}
