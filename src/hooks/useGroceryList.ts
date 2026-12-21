import { useCallback, useEffect, useState } from 'react'

/* ==========================================================================
   Manages the user's grocery list (swaps they've added) + checked state.
   Persisted to localStorage. Explicit add/toggle/remove/clear actions —
   no implicit gesture behavior.
   ========================================================================== */

export interface GroceryItem {
  id: string
  name: string
  checked: boolean
}

const STORAGE_KEY = 'cdt:grocery-list'

function readList(): GroceryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as GroceryItem[]) : []
  } catch {
    return []
  }
}

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function useGroceryList() {
  const [items, setItems] = useState<GroceryItem[]>(() => readList())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable — list still works in-session */
    }
  }, [items])

  const add = useCallback((name: string) => {
    setItems((prev) => {
      const id = slug(name)
      if (prev.some((i) => i.id === id)) return prev // already on list
      return [...prev, { id, name, checked: false }]
    })
  }, [])

  const toggle = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)),
    )
  }, [])

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  return { items, add, toggle, remove, clear }
}
