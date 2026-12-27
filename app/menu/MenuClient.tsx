'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import Count from '../components/Count'
import Ic from '../components/Ic'
import PageHead from '../components/PageHead'
import { icons } from '../components/icons'
import { categories, packed, photo, rupee, type Item } from '../data/menu'
import { useCart } from '../lib/cart'

function Row({ item }: { item: Item }) {
  return (
    <article className="pi-item">
      <span className={`pi-thumb${item.art ? '' : ' is-logo'}`}><img src={photo[item.id] ?? item.art ?? '/ps/emblem-red.webp'} alt="" loading="lazy" decoding="async" /></span>
      <h3>{item.name}</h3>
      <div className="pi-sizes">
        {item.variants.map((v) => (
          <div key={v.key} className="pi-size">
            <p>{v.label}<strong>{rupee(v.price)}</strong></p>
            <Count id={item.id} size={v.key} what={`${item.name}, ${v.label}`} />
          </div>
        ))}
      </div>
    </article>
  )
}

export default function MenuClient() {
  const cart = useCart()
  const [active, setActive] = useState(categories[0].id)
  const [q, setQ] = useState('')
  const [sheet, setSheet] = useState(false)
  const bar = useRef<HTMLDivElement | null>(null)
  const pills = useRef<HTMLDivElement | null>(null)
  // while a tapped category scrolls into place, the tabs do not follow the sections passing by
  const hold = useRef(0)

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return categories
      .map((c) => ({ ...c, items: c.items.filter((i) => !s || `${i.name} ${c.title}`.toLowerCase().includes(s)) }))
      .filter((c) => c.items.length)
  }, [q])

  const go = (id: string, behavior: ScrollBehavior) => {
    const el = document.getElementById(id)
    if (!el) return
    hold.current = Date.now() + (behavior === 'smooth' ? 900 : 200)
    window.scrollTo({ top: Math.max(0, window.scrollY + el.getBoundingClientRect().top - (bar.current?.offsetHeight ?? 0) - 6), behavior })
  }

  // a link can ask for a category
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('cat')
    if (!id || id === categories[0].id || !categories.some((c) => c.id === id)) return
    setActive(id)
    const f = window.requestAnimationFrame(() => go(id, 'instant' as ScrollBehavior))
    return () => window.cancelAnimationFrame(f)
  }, [])

  useEffect(() => {
    const follow = () => {
      if (Date.now() < hold.current) return
      const line = (bar.current?.offsetHeight ?? 0) + 90
      let cur = list[0]?.id
      for (const c of list) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= line) cur = c.id
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = list[list.length - 1]?.id
      if (cur) setActive(cur)
    }
    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('scrollend', follow)
    return () => { window.removeEventListener('scroll', follow); window.removeEventListener('scrollend', follow) }
  }, [list])

  useEffect(() => {
    const box = pills.current
    const el = box?.querySelector<HTMLElement>('.is-on')
    if (box && el) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  const pick = (id: string) => {
    setSheet(false)
    setActive(id)
    if (q) { setQ(''); window.setTimeout(() => go(id, 'instant' as ScrollBehavior), 60) } else go(id, 'smooth')
  }

  return (
    <main className="ps pi pi-menu">
      <div className="pi-sticky" ref={bar}>
        <PageHead title="Our Menu" veg />
        <div className="pi-pills" ref={pills}>
          {categories.map((c) => <button key={c.id} type="button" className={active === c.id ? 'is-on' : undefined} onClick={() => pick(c.id)}>{c.title}</button>)}
          <Link href="/custom">Custom Order</Link>
        </div>
      </div>

      <div className="ps-col">
        <div className="pi-tools">
          <label className="pi-search">
            {icons.search}
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search mithai" aria-label="Search the menu" />
            {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search">×</button>}
          </label>
        </div>
        {list.length === 0 && <p className="pi-none">Nothing matches that search. <button type="button" onClick={() => setQ('')}>Clear it</button></p>}
        {list.map((c) => (
          <section key={c.id} id={c.id} className="pi-part">
            <header className="pi-cat">
              <svg viewBox="0 0 440 60" aria-hidden="true"><path d="M0 27C44 47 80 7 128 27M0 33.500C44 53.500 80 13.500 128 33.500M440 27C396 7 360 47 312 27M440 33.500C396 13.500 360 53.500 312 33.500" /></svg>
              <img src={c.cover} alt="" loading="lazy" />
            </header>
            <div className="ps-card pi-list"><h2>{c.title}</h2>{c.items.map((i) => <Row key={i.id} item={i} />)}</div>
          </section>
        ))}
        {!q && <p className="pi-none">Also in store, at MRP: {packed.join(', ')}.</p>}
      </div>

      <div className="pi-dock">
        <button type="button" className="ct" onClick={() => setSheet(true)}>
          <Ic n="book" />
          Categories
        </button>
        {cart.count > 0 && <Link className="cb" href="/order"><p>{cart.count} {cart.count === 1 ? 'item' : 'items'}<strong>{rupee(cart.total)}</strong></p><span>Checkout{icons.next}</span></Link>}
      </div>

      {sheet && (
        <div className="pi-sheet" role="dialog" aria-modal="true" aria-label="All categories" onClick={() => setSheet(false)}>
          <div className="pi-sheet-card" onClick={(e) => e.stopPropagation()}>
            <div className="pi-sheet-top">
              <h2>All categories</h2>
              <button type="button" className="ps-round" onClick={() => setSheet(false)} aria-label="Close">{icons.close}</button>
            </div>
            <div className="pi-cats">
              {categories.map((c) => (
                <button key={c.id} type="button" className={active === c.id ? 'is-on' : undefined} onClick={() => pick(c.id)}>
                  <img src={c.cover} alt="" /><b>{c.title}</b><em>{c.items.length}</em>
                </button>
              ))}
              <Link className="is-custom" href="/custom"><img src="/ps/s/shaadi-mix.webp" alt="" /><b>Custom Order</b>{icons.next}</Link>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
