/**
 * Media-routing decision helper.
 *
 * Per project rule #46, Firebase Storage is NEVER used for user media
 * (videos, images, audio, exports). All media lives in the user's
 * own storage — Google Drive, Dropbox, or local filesystem — and the
 * app stores a *reference* (Drive file-ID, Dropbox path, local path),
 * never a Firebase Storage URL.
 *
 * This module is the single place that knows the rules for picking a
 * destination. The rest of the app calls `pickMediaTarget()` and
 * `isAllowedMediaReference()`.
 */

export type MediaTarget =
  | { kind: 'local'; path: string }
  | { kind: 'drive'; fileId: string }
  | { kind: 'dropbox'; path: string }

export type UserMediaPreference = 'local' | 'drive' | 'dropbox'

/**
 * Returns the chosen target given the user's preference. Pure function —
 * no I/O. Real implementations would also negotiate with the OS file
 * pickers and Drive/Dropbox OAuth flows; this is the interface.
 */
export function pickMediaTarget(
  preference: UserMediaPreference,
  hint: { localPath?: string; driveFileId?: string; dropboxPath?: string }
): MediaTarget | null {
  switch (preference) {
    case 'local':
      return hint.localPath ? { kind: 'local', path: hint.localPath } : null
    case 'drive':
      return hint.driveFileId ? { kind: 'drive', fileId: hint.driveFileId } : null
    case 'dropbox':
      return hint.dropboxPath ? { kind: 'dropbox', path: hint.dropboxPath } : null
  }
}

/**
 * Defensive guard: refuse to accept a Firebase Storage URL as a media
 * reference. Always call this before rendering a media reference that
 * came from user input or a shared doc.
 */
export function isAllowedMediaReference(ref: string): boolean {
  if (!ref) return false
  if (ref.startsWith('https://firebasestorage.googleapis.com/')) return false
  if (ref.startsWith('https://storage.googleapis.com/')) return false
  return true
}
