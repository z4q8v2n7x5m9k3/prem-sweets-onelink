'use client'

import Link from 'next/link'
import { useEffect, useState, type CSSProperties } from 'react'
import { categories } from '../data/menu'

const count = categories.reduce((n, c) => n + c.items.length, 0)
const art = ['besan-laddu', 'kaju-paan', 'shaadi-mix', 'paneer-jalebi', 'pista-barfi', 'samosa-mathi']

// The menu and the stores, two pieces of one square: each is the other turned about, joined along one curved seam.
// Both are raw cotton paper with drawings: the sweets take turns, the store is the real one in Janipur.
export default function Square() {
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => { if (!document.hidden) setAt((n) => n + 1) }, 3400)
    return () => window.clearInterval(t)
  }, [])
  const on = (yes: boolean) => (yes ? 'is-on' : undefined)
  return (
    <div className="sq pc-rise" style={{ '--i': 2 } as CSSProperties}>
      <div className="sq-a">
        <span className="sq-m" aria-hidden="true"><i /></span>
        <span className="sq-art" aria-hidden="true">{art.map((a, i) => <img key={a} src={`/ps/s/${a}.webp`} alt="" className={on(i === at % art.length)} />)}</span>
        <Link href="/menu"><b>The Menu</b><small>{count} kinds, with prices</small></Link>
      </div>
      <div className="sq-b">
        <span className="sq-m" aria-hidden="true"><i /></span>
        <Link href="/stores"><b>Our Stores</b><small>Jammu and Katra</small></Link>
      </div>
    </div>
  )
}
