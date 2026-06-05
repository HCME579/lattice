import { useTheme } from '../lib/theme'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './ui/Tooltip'
import styles from './ThemeToggle.module.css'

export function ThemeToggle(): JSX.Element {
  const [theme, , toggle] = useTheme()
  const isDark = theme === 'dark'
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={styles.toggle}
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            data-testid="theme-toggle"
          >
            <span className={styles.icon} aria-hidden>
              {isDark ? '☼' : '☾'}
            </span>
          </button>
        </TooltipTrigger>
        <TooltipContent>
          {isDark ? 'Light mode' : 'Dark mode'}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
