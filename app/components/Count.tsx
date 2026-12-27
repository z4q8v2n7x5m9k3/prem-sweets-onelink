'use client'

import { useCart } from '../lib/cart'

// Minus, how many, plus. It is always in the same place and starts at 0, so nothing jumps under the thumb.
export default function Count({ id, size, what }: { id: string; size: string; what: string }) {
  const cart = useCart()
  const n = cart.qty(id, size)
  return (
    <span className={`cn${n ? ' is-on' : ''}`}>
      <button type="button" disabled={!n} onClick={() => cart.remove(id, size)} aria-label={`One less ${what}`}><i /></button>
      <b aria-live="polite">{n}</b>
      <button type="button" onClick={() => cart.add(id, size)} aria-label={`One more ${what}`}><i /></button>
    </span>
  )
}
