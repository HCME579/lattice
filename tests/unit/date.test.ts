import { describe, expect, it } from 'vitest'
import { formatRelative, formatTimestamp } from '../../src/renderer/src/lib/date'

describe('formatTimestamp', () => {
  it('formats as YYYY-MM-DD HH:mm', () => {
    const ms = new Date(2026, 5, 5, 17, 3).getTime()
    expect(formatTimestamp(ms)).toBe('2026-06-05 17:03')
  })
})

describe('formatRelative', () => {
  const now = new Date(2026, 5, 5, 12, 0, 0).getTime()
  it('returns "just now" for under 60s', () => {
    expect(formatRelative(now - 5_000, now)).toBe('just now')
  })
  it('returns minutes for under 60min', () => {
    expect(formatRelative(now - 5 * 60_000, now)).toBe('5 min ago')
  })
  it('returns hours for under 24h', () => {
    expect(formatRelative(now - 2 * 60 * 60_000, now)).toBe('2 hr ago')
  })
  it('returns "yesterday" for ~1 day', () => {
    expect(formatRelative(now - 26 * 60 * 60_000, now)).toBe('yesterday')
  })
  it('returns "N days ago" for under 7 days', () => {
    expect(formatRelative(now - 3 * 24 * 60 * 60_000, now)).toBe('3 days ago')
  })
})
