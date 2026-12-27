'use client'

import Link from 'next/link'
import { useEffect, useState, type CSSProperties } from 'react'
import Bt from './Bt'
import Ic from './Ic'
import { categories } from '../data/menu'

const count = categories.reduce((n, c) => n + c.items.length, 0)
const art = ['shaadi-mix', 'gulab-jamun', 'kaju-paan', 'paneer-jalebi', 'pista-barfi', 'samosa-mathi']

// The way into the menu: the photo lies under the words and fades to paper, where drawn sweets take turns.
export default function MenuCard() {
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => { if (!document.hidden) setAt((n) => (n + 1) % art.length) }, 3600)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="mc pc-rise" style={{ '--i': 2 } as CSSProperties}>
      <span className="mc-bg" aria-hidden="true"><img src="/ps/photo/m-mix.webp" alt="" /></span>
      <Link className="mc-t" href="/menu"><b>The Menu</b><small>{count} kinds, with prices</small></Link>
      <Bt w={182} href="/menu" icon={<Ic n="book" />}>Open Menu</Bt>
      <span className="mc-art" aria-hidden="true">{art.map((a, i) => <img key={a} src={`/ps/s/${a}.webp`} alt="" className={i === at ? 'is-on' : undefined} />)}</span>
    </div>
  )
}
