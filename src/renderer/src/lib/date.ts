/**
 * Lightweight date formatting helpers (no Intl.RelativeTimeFormat polyfill
 * required; relies on Intl which is available in Electron's renderer).
 */

/** "2026-06-05 17:03" */
export function formatTimestamp(ms: number): string {
  const d = new Date(ms)
  const pad = (n: number): string => String(n).padStart(2, '0')
  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}`
  )
}

/** "2 minutes ago" / "yesterday" / "Mar 4" */
export function formatRelative(ms: number, now: number = Date.now()): string {
  const diffSec = Math.round((now - ms) / 1000)
  if (diffSec < 60) return 'just now'
  const diffMin = Math.round(diffSec / 60)
  if (diffMin < 60) return `${diffMin} min ago`
  const diffHr = Math.round(diffMin / 60)
  if (diffHr < 24) return `${diffHr} hr ago`
  const diffDay = Math.round(diffHr / 24)
  if (diffDay === 1) return 'yesterday'
  if (diffDay < 7) return `${diffDay} days ago`
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(ms))
}
