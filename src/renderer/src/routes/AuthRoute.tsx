import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  type User
} from 'firebase/auth'
import { getFirebaseAuth, getGoogleProvider, isUsingEmulator } from '../lib/firebase'
import { Button } from '../components/ui/Button'
import { Field, Input } from '../components/ui/Input'
import styles from './AuthRoute.module.css'

export interface AuthRouteProps {
  onSignedIn: (user: User) => void
}

export function AuthRoute({ onSignedIn }: AuthRouteProps): JSX.Element {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleEmailSignIn = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      const cred = await signInWithEmailAndPassword(getFirebaseAuth(), email, password)
      onSignedIn(cred.user)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed')
    } finally {
      setBusy(false)
    }
  }

  const handleGoogle = async (): Promise<void> => {
    setError(null)
    setBusy(true)
    try {
      const cred = await signInWithPopup(getFirebaseAuth(), getGoogleProvider())
      onSignedIn(cred.user)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-label="Sign in to Lattice">
        <div className={styles.brand}>LATTICE</div>
        <p className={styles.subtitle}>
          A clean, themable workspace.
          {isUsingEmulator ? ' (emulator)' : ''}
        </p>

        <div className={styles.divider} />

        <form onSubmit={handleEmailSignIn} className={styles.actions} noValidate>
          <Field id="email" label="Email">
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              data-testid="auth-email"
            />
          </Field>
          <Field id="password" label="Password">
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              data-testid="auth-password"
            />
          </Field>

          {error ? (
            <div className={styles.error} role="alert">
              {error}
            </div>
          ) : null}

          <Button type="submit" variant="text" disabled={busy} data-testid="auth-email-submit">
            {busy ? 'Signing in…' : 'Sign in with email'}
          </Button>
        </form>

        <div className={styles.divider} />

        <div className={styles.actions}>
          <Button
            type="button"
            variant="text"
            onClick={handleGoogle}
            disabled={busy}
            data-testid="auth-google"
          >
            Continue with Google
          </Button>
        </div>

        <div className={styles.footer}>v0.1.0</div>
      </section>
    </main>
  )
}
