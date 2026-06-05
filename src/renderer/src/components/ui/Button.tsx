import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Slot } from '@radix-ui/react-slot'
import clsx from 'clsx'
import styles from './Button.module.css'

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'text' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'outline', size = 'md', asChild = false, className, type, ...rest },
  ref
) {
  const Component = asChild ? Slot : 'button'
  return (
    <Component
      ref={ref as never}
      type={asChild ? undefined : type ?? 'button'}
      data-variant={variant}
      data-size={size}
      className={clsx(
        styles.button,
        styles[`variant-${variant}` as keyof typeof styles],
        styles[`size-${size}` as keyof typeof styles],
        className
      )}
      {...rest}
    />
  )
})
