'use client'

import Ic from './Ic'
import Bt from './Bt'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { icons } from './icons'

// Five sweets on a ring. Each one rests at the front for a while, then the next glides in.
// Drag it, or use the arrows; it carries on a little later.
const list = [
  { cat: 'besan', name: 'Besan Ladoo', price: '₹240 for 500 gm', img: 'x-ladoo' },
  { cat: 'single', name: 'Gajar Halwa', price: '₹50 a plate', img: 'x-gajar' },
  { cat: 'single', name: 'Rasmalai', price: '₹40 a piece', img: 'x-rasmalai' },
  { cat: 'parampara', name: 'Kud’s Patisa', price: '₹260 for 500 gm', img: 'x-patisa' },
  { cat: 'milk-bengali', name: 'Gulab Jamun', price: '₹220 for 500 gm', img: 'x-jamun' },
]
const n = list.length
const stay = 4500 // ms each sweet rests at the front
const move = 1700 // ms to glide to the next

export default function Favourites() {
  const box = useRef<HTMLDivElement>(null)
  const ctl = useRef({ go: (_: number) => {} })
  const [at, setAt] = useState(0)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const items = Array.from(el.children) as HTMLElement[]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pos = 0
    let aim: number | null = null
    let next = 0 // when the ring moves on
    let glide: { from: number; at: number } | null = null
    let last = 0
    let raf = 0
    let front = 0
    let down: { x: number; pos: number; moved: boolean } | null = null

    const draw = () => {
      const u = el.clientWidth / 440
      items.forEach((it, i) => {
        const a = ((i - pos) / n) * Math.PI * 2
        const z = (Math.cos(a) + 1) / 2
        it.style.transform = `translate3d(${Math.sin(a) * 160 * u}px, ${-(1 - z) * 186 * u}px, 0) scale(${0.3 + 0.64 * z ** 2.4})`
        it.style.zIndex = String(Math.round(z * 100))
      })
      const f = ((Math.round(pos) % n) + n) % n
      if (f !== front) { front = f; setAt(f) }
    }
    const tick = (now: number) => {
      const dt = Math.min(now - last, 60)
      last = now
      if (aim !== null) {
        pos += (aim - pos) * (1 - Math.exp(-dt / 130))
        if (Math.abs(aim - pos) < 0.002) { pos = aim; aim = null; next = now + stay }
      } else if (glide) {
        const k = Math.min((now - glide.at) / move, 1)
        pos = glide.from + (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2)
        if (k === 1) { glide = null; next = now + stay }
      } else if (!down && now > next) glide = { from: pos, at: now }
      draw()
      raf = requestAnimationFrame(tick)
    }
    const settle = () => { glide = null; aim = Math.round(pos) }
    ctl.current.go = (d) => { glide = null; aim = Math.round(aim ?? pos) + d; if (still) { pos = aim; aim = null; draw() } }

    const pd = (e: PointerEvent) => { down = { x: e.clientX, pos, moved: false }; aim = null; glide = null }
    const pm = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - down.x
      if (Math.abs(dx) > 6) down.moved = true
      if (down.moved) { pos = down.pos - dx / (el.clientWidth * 0.36); if (still) draw() }
    }
    let swiped = false
    const pu = () => { if (!down) return; swiped = down.moved; down = null; settle(); if (still) { pos = aim ?? pos; aim = null; draw() } }
    const click = (e: MouseEvent) => {
      const i = items.findIndex((it) => it.contains(e.target as Node))
      // a sweet at the back comes forward first; the one in front opens
      if (swiped || (i >= 0 && i !== front)) {
        e.preventDefault()
        e.stopPropagation()
        if (!swiped) { let d = (((i - front) % n) + n) % n; if (d > n / 2) d -= n; ctl.current.go(d) }
      }
      swiped = false
    }
    el.addEventListener('pointerdown', pd)
    window.addEventListener('pointermove', pm)
    window.addEventListener('pointerup', pu)
    window.addEventListener('pointercancel', pu)
    el.addEventListener('click', click, true)

    draw()
    // turn only while it can be seen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting && !still) { last = performance.now(); next = last + stay; if (glide) glide = null, aim = Math.round(pos); raf = requestAnimationFrame(tick) }
    })
    io.observe(el)
    window.addEventListener('resize', draw)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', pd)
      window.removeEventListener('pointermove', pm)
      window.removeEventListener('pointerup', pu)
      window.removeEventListener('pointercancel', pu)
      el.removeEventListener('click', click, true)
      window.removeEventListener('resize', draw)
    }
  }, [])

  const p = list[at]
  return (
    <div className="fv" role="group" aria-label="Favourites">
      <div className="fv-ring" ref={box}>
        {list.map((s) => <Link key={s.img} href={`/menu?cat=${s.cat}`} draggable={false} aria-label={s.name}><img src={`/ps/photo/${s.img}.webp`} alt="" draggable={false} /></Link>)}
      </div>
      <div className="fv-say">
        <button type="button" onClick={() => ctl.current.go(-1)} aria-label="Previous">{icons.back}</button>
        <p key={p.img}><b>{p.name}</b>{p.price}</p>
        <button type="button" onClick={() => ctl.current.go(1)} aria-label="Next">{icons.arrow}</button>
      </div>
      <Bt w={186} href={`/menu?cat=${p.cat}`} icon={<Ic n="order" />}>Order Now</Bt>
    </div>
  )
}
