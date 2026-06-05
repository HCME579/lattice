import { Link } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator
} from './ui/DropdownMenu'
import { ThemeToggle } from './ThemeToggle'
import styles from './TopBar.module.css'

export interface TopBarUser {
  displayName: string | null
  email: string | null
  onSignOut: () => void
}

export interface TopBarProps {
  user?: TopBarUser | null
  rightSlot?: React.ReactNode
}

function initials(name: string | null | undefined, email: string | null | undefined): string {
  const source = (name && name.trim()) || (email && email.split('@')[0]) || '?'
  return source.slice(0, 2).toUpperCase()
}

export function TopBar({ user, rightSlot }: TopBarProps): JSX.Element {
  return (
    <header className={styles.topbar} role="banner">
      <div className={styles.left}>
        <Link to="/" className={styles.brand} aria-label="Lattice home">
          LATTICE
        </Link>
      </div>
      <div className={styles.right}>
        {rightSlot}
        <ThemeToggle />
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className={styles.userButton} data-testid="user-menu-trigger">
                <span className={styles.avatar}>
                  <span className={styles.avatarText}>
                    {initials(user.displayName, user.email)}
                  </span>
                </span>
                <span>{user.displayName ?? user.email ?? 'Account'}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{user.email ?? 'Signed in'}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={user.onSignOut}>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
      </div>
    </header>
  )
}
