/**
 * Toast hook — minimal local state, one toast at a time.
 *
 * Radix Toast is a controlled list of `Toast.Root` elements. We keep
 * the API intentionally tiny: a queue of at most N toasts, with each
 * new push replacing the oldest.
 */

import { useCallback, useState } from 'react'

export interface ToastInput {
  title: string
  description?: string
}

export interface ActiveToast extends ToastInput {
  id: number
}

export function useToast(): {
  toast: ActiveToast | null
  push: (t: ToastInput, dismiss?: boolean) => void
} {
  const [toast, setToast] = useState<ActiveToast | null>(null)

  const push = useCallback((t: ToastInput, dismiss = false) => {
    if (dismiss) {
      setToast(null)
      return
    }
    if (!t.title) {
      setToast(null)
      return
    }
    // One-toast-at-a-time for visual quietness; rotate on next push.
    setToast({ id: Date.now() + Math.floor(Math.random() * 1000), ...t })
  }, [])

  return { toast, push: push as (t: ToastInput, dismiss?: boolean) => void }
}
