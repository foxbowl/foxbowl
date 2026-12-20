import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { stockFor } from '@/data/products'

export interface CartLine {
  id: string
  slug: string
  qty: number
}

interface CartState {
  lines: CartLine[]
  isOpen: boolean
  /** last line added, for the drawer's "Added" highlight */
  lastAdded: string | null
  add: (slug: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  removeSent: (draft: CartLine[]) => void
  clear: () => void
  open: () => void
  close: () => void
}

const clamp = (slug: string, n: number) => Math.max(0, Math.min(stockFor(slug), Math.round(n)))

function upsert(lines: CartLine[], line: CartLine): CartLine[] {
  const existing = lines.find(l => l.id === line.id)
  return existing ? lines.map(l => (l.id === line.id ? { ...l, qty: clamp(line.slug, l.qty + line.qty) } : l)) : [...lines, { ...line, qty: clamp(line.slug, line.qty) }]
}

export const useCart = create<CartState>()(
  persist(
    set => ({
      lines: [],
      isOpen: false,
      lastAdded: null,
      add: (slug, qty = 1) => set(s => ({ lines: upsert(s.lines, { id: slug, slug, qty }), lastAdded: slug })),
      setQty: (id, qty) => set(s => ({ lines: clamp(id, qty) <= 0 ? s.lines.filter(l => l.id !== id) : s.lines.map(l => (l.id === id ? { ...l, qty: clamp(id, qty) } : l)) })),
      remove: id => set(s => ({ lines: s.lines.filter(l => l.id !== id) })),
      removeSent: draft => set(state => ({
        lines: state.lines.flatMap(line => {
          const sent = draft.find(item => item.id === line.id)
          const qty = line.qty - (sent?.qty ?? 0)
          return qty > 0 ? [{ ...line, qty }] : []
        }),
      })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false, lastAdded: null }),
    }),
    {
      name: 'foxbowl-cart',
      version: 3,
      partialize: s => ({ lines: s.lines }),
      // Keep existing individual purchases when retiring old catalogue entries.
      migrate: persisted => {
        const state = persisted as { lines?: Partial<CartLine>[] }
        const lines = (state?.lines ?? []).flatMap(({ slug, qty }) =>
          slug && stockFor(slug) ? [{ id: slug, slug, qty: clamp(slug, qty ?? 1) }] : [],
        )
        return { lines }
      },
    },
  ),
)

export const useCartCount = () => useCart(s => s.lines.reduce((n, l) => n + l.qty, 0))
