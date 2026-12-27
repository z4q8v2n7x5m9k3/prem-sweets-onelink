'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { findItem } from '../data/menu'

// A line is one sweet in one size, e.g. "patisa:500g".
type Lines = Record<string, number>

type Cart = {
  lines: Lines
  qty: (itemId: string, variantKey: string) => number
  add: (itemId: string, variantKey: string) => void
  remove: (itemId: string, variantKey: string) => void
  clear: () => void
  count: number
  total: number
  rows: { key: string; itemId: string; name: string; label: string; price: number; qty: number }[]
}

const Ctx = createContext<Cart | null>(null)
const KEY = 'prem_sweets_cart_v1'

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Lines>({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Lines
        const clean: Lines = {}
        for (const [k, v] of Object.entries(parsed)) {
          const [id, vk] = k.split(':')
          const item = findItem(id)
          if (item && item.variants.some((x) => x.key === vk) && Number.isInteger(v) && v > 0 && v <= 50) clean[k] = v
        }
        setLines(clean)
      }
    } catch {}
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {}
  }, [lines, ready])

  const add = useCallback((id: string, vk: string) => {
    setLines((l) => ({ ...l, [`${id}:${vk}`]: Math.min(50, (l[`${id}:${vk}`] ?? 0) + 1) }))
  }, [])

  const remove = useCallback((id: string, vk: string) => {
    setLines((l) => {
      const k = `${id}:${vk}`
      const n = (l[k] ?? 0) - 1
      const next = { ...l }
      if (n <= 0) delete next[k]
      else next[k] = n
      return next
    })
  }, [])

  const clear = useCallback(() => setLines({}), [])

  const value = useMemo<Cart>(() => {
    const rows = Object.entries(lines).flatMap(([key, qty]) => {
      const [itemId, vk] = key.split(':')
      const item = findItem(itemId)
      const variant = item?.variants.find((x) => x.key === vk)
      if (!item || !variant) return []
      return [{ key, itemId, name: item.name, label: variant.label, price: variant.price, qty }]
    })
    return {
      lines,
      qty: (id, vk) => lines[`${id}:${vk}`] ?? 0,
      add,
      remove,
      clear,
      rows,
      count: rows.reduce((n, r) => n + r.qty, 0),
      total: rows.reduce((n, r) => n + r.qty * r.price, 0),
    }
  }, [lines, add, remove, clear])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart must be used inside CartProvider')
  return c
}
