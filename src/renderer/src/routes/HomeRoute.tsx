import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where
} from 'firebase/firestore'
import { getAuth, type User } from 'firebase/auth'
import { getFirebaseDb } from '../lib/firebase'
import type { Item } from '@shared/types'
import { Card, CardMeta, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Field, Input } from '../components/ui/Input'
import { TopBar } from '../components/TopBar'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter
} from '../components/ui/Dialog'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { Toast, ToastProvider, ToastViewport } from '../components/ui/Toast'
import { formatRelative, formatTimestamp } from '../lib/date'
import { useToast } from '../lib/use-toast'
import styles from './HomeRoute.module.css'

export interface HomeRouteProps {
  user: User
  onSignOut: () => void
}

type Tab = 'all' | 'mine'

export function HomeRoute({ user, onSignOut }: HomeRouteProps): JSX.Element {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('all')
  const { toast, push } = useToast()

  useEffect(() => {
    const db = getFirebaseDb()
    const itemsRef = collection(db, 'items')
    const q = tab === 'mine'
      ? query(itemsRef, where('ownerId', '==', user.uid), orderBy('createdAt', 'desc'))
      : query(itemsRef, orderBy('createdAt', 'desc'))

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: Item[] = snap.docs.map((d) => {
          const data = d.data() as { name?: string; createdAt?: { toMillis?: () => number }; ownerId?: string | null }
          return {
            id: d.id,
            name: data.name ?? '(unnamed)',
            createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
            ownerId: data.ownerId ?? null
          }
        })
        setItems(list)
        setLoading(false)
      },
      (err) => {
        console.error('[home] items subscription failed', err)
        setLoading(false)
      }
    )

    return () => unsub()
  }, [tab, user.uid])

  const filtered = useMemo<Item[]>(() => {
    if (tab === 'mine') return items.filter((i) => i.ownerId === user.uid)
    return items
  }, [items, tab, user.uid])

  return (
    <ToastProvider swipeDirection="right">
      <div className={styles.page}>
        <TopBar
          user={{
            displayName: user.displayName,
            email: user.email,
            onSignOut
          }}
        />
        <main className={styles.container}>
          <div className={styles.header}>
            <div>
              <h1 className={styles.heading}>Items</h1>
              <p className={styles.sub}>
                Signed in as {user.email ?? user.displayName ?? user.uid}
              </p>
            </div>
            <NewItemDialog onCreated={() => push({ title: 'Item created' })} />
          </div>

          <div className={styles.tabsList}>
            <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
              <TabsList aria-label="Item filter">
                <TabsTrigger value="all" data-testid="tab-all">
                  All
                </TabsTrigger>
                <TabsTrigger value="mine" data-testid="tab-mine">
                  Mine
                </TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <ItemList items={filtered} loading={loading} currentUserId={user.uid} />
              </TabsContent>
              <TabsContent value="mine">
                <ItemList items={filtered} loading={loading} currentUserId={user.uid} />
              </TabsContent>
            </Tabs>
          </div>
        </main>

        {toast ? (
          <Toast
            key={toast.id}
            open
            onOpenChange={(open) => {
              if (!open) push({ title: '' }, true)
            }}
            title={toast.title}
            description={toast.description}
          />
        ) : null}
        <ToastViewport />
      </div>
    </ToastProvider>
  )
}

function ItemList({
  items,
  loading,
  currentUserId
}: {
  items: Item[]
  loading: boolean
  currentUserId: string
}): JSX.Element {
  if (loading) {
    return <p className={styles.sub}>Loading…</p>
  }
  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <h2 className={styles.emptyTitle}>NO ITEMS YET</h2>
        <p className={styles.emptyBody}>
          Your workspace is empty. Create your first item to see it appear here.
        </p>
      </div>
    )
  }
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id}>
          <Card>
            <CardTitle>{item.name}</CardTitle>
            <CardMeta>
              <span title={formatTimestamp(item.createdAt)}>{formatRelative(item.createdAt)}</span>
              <span className={styles.ownerBadge}>
                {item.ownerId === currentUserId ? 'mine' : 'shared'}
              </span>
            </CardMeta>
          </Card>
        </li>
      ))}
    </ul>
  )
}

function NewItemDialog({ onCreated }: { onCreated: () => void }): JSX.Element {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const reset = (): void => {
    setName('')
    setError(null)
    setSubmitting(false)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    if (!name.trim()) return
    setSubmitting(true)
    setError(null)
    try {
      const db = getFirebaseDb()
      const auth = getAuth()
      await addDoc(collection(db, 'items'), {
        name: name.trim(),
        createdAt: serverTimestamp(),
        ownerId: auth.currentUser?.uid ?? null
      })
      reset()
      setOpen(false)
      onCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save item')
      setSubmitting(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) reset()
      }}
    >
      <DialogTrigger asChild>
        <Button variant="solid" data-testid="new-item-trigger">
          New item
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader
          title="Create item"
          description="Add a new entry to the items collection."
        />
        <form onSubmit={handleSubmit} noValidate>
          <DialogBody>
            <Field id="item-name" label="Name" error={error ?? undefined}>
              <Input
                id="item-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Quarterly review"
                autoFocus
                data-testid="new-item-name"
              />
            </Field>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="solid"
              disabled={submitting || !name.trim()}
              data-testid="new-item-submit"
            >
              {submitting ? 'Saving…' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
