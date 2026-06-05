import { describe, expect, it } from 'vitest'
import { slugify } from '../../src/renderer/src/lib/slug'

describe('slugify', () => {
  it('lowercases and replaces spaces with a single dash', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('strips diacritics', () => {
    expect(slugify('Café Olé')).toBe('cafe-ole')
  })

  it('collapses runs of non-alphanumerics', () => {
    expect(slugify('foo___bar!!baz')).toBe('foo-bar-baz')
  })

  it('trims leading and trailing dashes', () => {
    expect(slugify('  ---hello---  ')).toBe('hello')
  })

  it('caps at 80 characters', () => {
    const long = 'a'.repeat(200)
    expect(slugify(long).length).toBe(80)
  })

  it('returns empty string for empty input', () => {
    expect(slugify('')).toBe('')
  })
})
