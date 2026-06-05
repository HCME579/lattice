/**
 * Firebase initialization.
 *
 * Auth + Firestore are wired here. Storage is intentionally NOT imported —
 * per project rule #46, user media files (videos, images, audio, exports)
 * live in Google Drive, Dropbox, or on the user's local filesystem. The app
 * only stores a *reference* to the user's file (a Drive file-ID, a local
 * path, etc.), never a Firebase Storage URL.
 */

import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  connectAuthEmulator,
  type Auth
} from 'firebase/auth'
import {
  getFirestore,
  connectFirestoreEmulator,
  type Firestore
} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'demo-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'demo-lattice',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'demo-lattice.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '0',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:0:web:0'
}

const useEmulator = import.meta.env.VITE_USE_EMULATOR === 'true'

let _app: FirebaseApp | null = null
let _auth: Auth | null = null
let _db: Firestore | null = null

function ensureApp(): FirebaseApp {
  if (_app) return _app
  _app = initializeApp(firebaseConfig)
  return _app
}

export function getFirebaseAuth(): Auth {
  if (_auth) return _auth
  const app = ensureApp()
  _auth = getAuth(app)
  if (useEmulator) {
    connectAuthEmulator(_auth, 'http://localhost:9099', { disableWarnings: true })
  }
  return _auth
}

export function getFirebaseDb(): Firestore {
  if (_db) return _db
  const app = ensureApp()
  _db = getFirestore(app)
  if (useEmulator) {
    connectFirestoreEmulator(_db, 'localhost', 8080)
  }
  return _db
}

export function getGoogleProvider(): GoogleAuthProvider {
  return new GoogleAuthProvider()
}

export const isUsingEmulator = useEmulator
