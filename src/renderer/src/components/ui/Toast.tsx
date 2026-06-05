import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode
} from 'react'
import * as ToastPrimitive from '@radix-ui/react-toast'
import clsx from 'clsx'
import styles from './Toast.module.css'

export const ToastProvider = ToastPrimitive.Provider

export const ToastViewport = forwardRef<
  ElementRef<typeof ToastPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(function ToastViewport({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Viewport
      ref={ref}
      className={clsx(styles.viewport, className)}
      {...props}
    />
  )
})

export interface ToastProps extends ComponentPropsWithoutRef<typeof ToastPrimitive.Root> {
  title: string
  description?: ReactNode
  action?: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export const Toast = forwardRef<ElementRef<typeof ToastPrimitive.Root>, ToastProps>(
  function Toast({ title, description, action, className, children, ...props }, ref) {
    return (
      <ToastPrimitive.Root ref={ref} className={clsx(styles.toast, className)} {...props}>
        <ToastPrimitive.Title className={styles.title}>{title}</ToastPrimitive.Title>
        {action ? <div className={styles.action}>{action}</div> : null}
        {description ? (
          <ToastPrimitive.Description className={styles.description}>
            {description}
          </ToastPrimitive.Description>
        ) : null}
        {children}
        <ToastPrimitive.Close aria-label="Close" className={styles.close}>
          ×
        </ToastPrimitive.Close>
      </ToastPrimitive.Root>
    )
  }
)
