import { forwardRef, type HTMLAttributes } from 'react'
import clsx from 'clsx'
import styles from './Card.module.css'

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function Card({ className, ...rest }, ref) {
    return <div ref={ref} className={clsx(styles.card, className)} {...rest} />
  }
)

export function CardTitle({ children }: { children: string }): JSX.Element {
  return <h3 className={styles.title}>{children}</h3>
}

export function CardMeta({ children }: { children: React.ReactNode }): JSX.Element {
  return <div className={styles.meta}>{children}</div>
}

export function CardBody({ children }: { children: React.ReactNode }): JSX.Element {
  return <div className={styles.muted}>{children}</div>
}
