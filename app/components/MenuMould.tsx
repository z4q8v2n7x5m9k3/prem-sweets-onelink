'use client'

// Our Menu and the stores: two pieces moulded into each other along one curved seam.
// The drawings on the menu piece take turns; the store is the real one in Janipur, drawn.
import Link from 'next/link'
import Glow from './Glow'
import { useEffect, useState, type CSSProperties } from 'react'
import { categories } from '../data/menu'

const count = categories.reduce((n, c) => n + c.items.length, 0)
const art = ['besan-laddu', 'kaju-paan', 'shaadi-mix', 'paneer-jalebi', 'pista-barfi', 'samosa-mathi']
const cut = 'M24 .5H376A23.500 23.500 0 0 1 399.500 24V108A23.500 23.500 0 0 1 376 131.500H229A22.500 22.500 0 0 1 206.500 109A31.500 31.500 0 0 0 175 77.500H24A23.500 23.500 0 0 1 .5 54V24A23.500 23.500 0 0 1 24 .5Z'

const half = 'rotate(180 200 66)'
const Piece = ({ turn }: { turn?: boolean }) => (
  <svg viewBox="0 0 400 132" aria-hidden="true">
    <path d={cut} transform={turn ? half : undefined} fill="var(--low)" />
  </svg>
)

export default function MenuMould() {
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => { if (!document.hidden) setAt((n) => n + 1) }, 3400)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="mm pc-rise" style={{ '--i': 3 } as CSSProperties}>
      <div className="mm-a">
        <Piece />
        <i className="mm-tray" aria-hidden="true" />
        <span aria-hidden="true">{art.map((a, i) => <img key={a} src={`/ps/s/${a}.webp`} alt="" className={i === at % art.length ? 'is-on' : undefined} />)}</span>
        <Glow d={cut} w={400} h={132} />
        <Link href="/menu"><b>Our Menu</b><small>{count} sweets and namkeen</small></Link>
      </div>
      <div className="mm-b">
        <Piece turn />
        <i className="mm-shop" aria-hidden="true" />
        <Glow d={cut} w={400} h={132} k={2} turn={half} />
        <Link href="/stores"><b>Our Stores</b><small>Five, from Jammu to Katra</small></Link>
      </div>
    </div>
  )
}
