import { useEffect, useState } from 'react'
import { MemoryRouter, Navigate, Route, Routes } from 'react-router-dom'
import { onAuthStateChanged, signOut, type User } from 'firebase/auth'
import { getFirebaseAuth } from './lib/firebase'
import { AuthRoute } from './routes/AuthRoute'
import { HomeRoute } from './routes/HomeRoute'

export function App(): JSX.Element {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const unsub = onAuthStateChanged(getFirebaseAuth(), (next) => {
      setUser(next)
      setReady(true)
    })
    return () => unsub()
  }, [])

  const handleSignOut = async (): Promise<void> => {
    await signOut(getFirebaseAuth())
  }

  if (!ready) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--fg-muted)',
          fontFamily: 'var(--font-mono)',
          fontSize: 13
        }}
      >
        Loading…
      </div>
    )
  }

  return (
    <MemoryRouter>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <HomeRoute
                user={user}
                onSignOut={() => {
                  void handleSignOut()
                }}
              />
            ) : (
              <AuthRoute
                onSignedIn={(u) => {
                  setUser(u)
                }}
              />
            )
          }
        />
        <Route
          path="/auth"
          element={
            user ? <Navigate to="/" replace /> : <AuthRoute onSignedIn={(u) => setUser(u)} />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MemoryRouter>
  )
}
