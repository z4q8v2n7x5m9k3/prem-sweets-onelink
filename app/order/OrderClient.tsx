'use client'

import Bt from '../components/Bt'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Count from '../components/Count'
import NearBtn from '../components/NearBtn'
import PageHead from '../components/PageHead'
import Ic from '../components/Ic'
import { icons } from '../components/icons'
import { findItem, photo, rupee } from '../data/menu'
import { stores, waLink } from '../data/site'
import { useCart } from '../lib/cart'
import { kmText, useNear } from '../lib/near'

const days = ['Today', 'Tomorrow', 'Later']
// what most people take, ready to add when nothing is picked yet
const loved = ['patisa', 'ladoo-besan', 'gulab-jamun', 'kaju-paan', 'shaadi-mix'].map((id) => findItem(id)!)
const times = ['Morning', 'Afternoon', 'Evening']

export default function OrderClient() {
  const cart = useCart()
  const [ready, setReady] = useState(false)
  const [store, setStore] = useState('')
  const { far, near, busy, say, find } = useNear()
  const [day, setDay] = useState('Today')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [toast, setToast] = useState('')
  useEffect(() => setReady(true), [])
  useEffect(() => { if (near) setStore(near) }, [near])
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(''), 4000)
    return () => window.clearTimeout(t)
  }, [toast])

  const send = () => {
    const s = stores.find((x) => x.id === store)
    if (!s) {
      setToast('Please choose a store first.')
      document.getElementById('pickup')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (name.trim().length < 2) {
      setToast('Please enter your name.')
      document.getElementById('o-name')?.focus()
      return
    }
    const text = [
      'Namaste Prem Sweets, I would like to place a pickup order:', '',
      ...cart.rows.map((r) => `${r.qty} x ${r.name} (${r.label}) = ${rupee(r.qty * r.price)}`), '',
      `Total: ${rupee(cart.total)}`,
      `Pickup: ${s.name}, ${s.area}`,
      `When: ${day}${time ? `, ${time.toLowerCase()}` : ''}`,
      `Name: ${name.trim()}`,
      ...(note.trim() ? [`Note: ${note.trim()}`] : []), '',
      'Please confirm availability.',
    ].join('\n')
    window.open(waLink(text, s.phone?.e164), '_blank', 'noopener')
  }

  const head = <div className="pi-sticky"><PageHead title="Your Order" back="/menu" /></div>

  if (ready && !cart.count) {
    return (
      <main className="ps pi">
        {head}
        <div className="co">
          <section>
            <h2>Start with a favourite</h2>
            <p className="co-say">Tap + to add. Your store and time come next.</p>
            {loved.map((i) => {
              const v = i.variants.find((x) => x.key.startsWith('500')) ?? i.variants[0]
              return (
                <div key={i.id} className="co-line">
                  <img src={photo[i.id] ?? i.art ?? '/ps/emblem-red.webp'} alt="" />
                  <p><b>{i.name}</b>{v.label}, {rupee(v.price)}</p>
                  <Count id={i.id} size={v.key} what={i.name} />
                </div>
              )
            })}
          </section>
          <section className="co-all"><Bt w={230} look="red" href="/menu" replace icon={<Ic n="book" />}>See Full Menu</Bt></section>
        </div>
      </main>
    )
  }

  return (
    <main className="ps pi pi-checkout">
      {toast && <div className="pi-toast" role="alert"><span>{toast}</span><button type="button" aria-label="Dismiss" onClick={() => setToast('')}>×</button></div>}
      {head}
      <div className="co">
        <section>
          <h2>Your items</h2>
          {cart.rows.map((r) => {
            const vk = r.key.split(':')[1]
            return (
              <div key={r.key} className="co-line">
                <img src={photo[r.itemId] ?? findItem(r.itemId)?.art ?? '/ps/emblem-red.webp'} alt="" />
                <p><b>{r.name}</b>{r.label}, {rupee(r.price)}</p>
                <Count id={r.itemId} size={vk} what={r.name} />
              </div>
            )
          })}
          <Link className="co-more" href="/menu" replace>+ Add more items</Link>
        </section>

        <section id="pickup">
          <h2>Pick up from</h2>
          <NearBtn busy={busy} onClick={find} />
          <p className="say" role="status">{say}</p>
          <div className="co-stores">
            {stores.map((s) => <button key={s.id} type="button" className={store === s.id ? 'is-on' : undefined} aria-pressed={store === s.id} onClick={() => setStore(s.id)}><Ic n={s.id} /><span><b>{s.name}</b>{s.landmark}{far[s.id] !== undefined ? `, ${kmText(far[s.id])}` : null}</span><i /></button>)}
          </div>
        </section>

        <section>
          <h2>When</h2>
          <div className="co-seg">{days.map((d) => <button key={d} type="button" className={day === d ? 'is-on' : undefined} aria-pressed={day === d} onClick={() => setDay(d)}>{d}</button>)}</div>
          <div className="co-seg">{times.map((d) => <button key={d} type="button" className={time === d ? 'is-on' : undefined} aria-pressed={time === d} onClick={() => setTime(d)}>{icons[d.toLowerCase()]}{d}</button>)}</div>
        </section>

        <section>
          <h2>Your details</h2>
          <input id="o-name" aria-label="Your name" value={name} maxLength={60} autoComplete="name" placeholder="Your name" onChange={(e) => setName(e.target.value)} />
          <input id="o-note" aria-label="Note for the store" value={note} maxLength={140} placeholder="Note for the store (optional)" onChange={(e) => setNote(e.target.value)} />
        </section>
      </div>

      <div className="pi-dock is-white">
        <button type="button" className="cb" onClick={send}><p>Total<strong>{rupee(cart.total)}</strong></p><span>{icons.whatsapp}Send on WhatsApp</span></button>
      </div>
    </main>
  )
}
