import { describe, expect, it } from 'vitest'
import { isAllowedMediaReference, pickMediaTarget } from '../../src/renderer/src/lib/media-routing'

describe('pickMediaTarget', () => {
  it('returns the local path when preference is local', () => {
    expect(
      pickMediaTarget('local', { localPath: '/Users/me/video.mp4' })
    ).toEqual({ kind: 'local', path: '/Users/me/video.mp4' })
  })

  it('returns the drive file id when preference is drive', () => {
    expect(
      pickMediaTarget('drive', { driveFileId: 'abc123' })
    ).toEqual({ kind: 'drive', fileId: 'abc123' })
  })

  it('returns the dropbox path when preference is dropbox', () => {
    expect(
      pickMediaTarget('dropbox', { dropboxPath: '/Lattice/clip.mp4' })
    ).toEqual({ kind: 'dropbox', path: '/Lattice/clip.mp4' })
  })

  it('returns null when the hint is missing', () => {
    expect(pickMediaTarget('local', {})).toBeNull()
  })
})

describe('isAllowedMediaReference', () => {
  it('rejects Firebase Storage URLs', () => {
    expect(
      isAllowedMediaReference('https://firebasestorage.googleapis.com/v0/b/x/o/y?alt=media')
    ).toBe(false)
    expect(isAllowedMediaReference('https://storage.googleapis.com/x/y')).toBe(false)
  })

  it('accepts Drive file IDs and local paths', () => {
    expect(isAllowedMediaReference('drive:abc123')).toBe(true)
    expect(isAllowedMediaReference('C:\\Users\\me\\video.mp4')).toBe(true)
  })

  it('rejects empty strings', () => {
    expect(isAllowedMediaReference('')).toBe(false)
  })
})
