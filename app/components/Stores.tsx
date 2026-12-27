'use client'

import Ic from './Ic'
import Bt from './Bt'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import Section from './Section'
import { icons } from './icons'
import { kmText, useNear } from '../lib/near'
import { newStore, site, stores, waLink } from '../data/site'

const embed = (lat: number, lng: number) => `https://www.google.com/maps?q=${encodeURIComponent('Prem Sweets')}@${lat},${lng}&ll=${lat},${lng}&z=16&output=embed`
const list = [
  { id: 'janipur', tab: newStore.name, name: newStore.name, address: 'Janipur, Jammu', map: newStore.map, src: '', phone: site.phones[0] },
  ...stores.map((s) => ({ id: s.id, tab: s.name.replace('Jammu ', ''), name: s.name, address: s.address, map: s.map, src: embed(s.lat, s.lng), phone: s.phone ?? site.phones[0] })),
]

// Swipe through the stores, or tap a name. "Find Nearest Store" brings the closest one forward.
export default function Stores() {
  const { far, near, busy, say, find } = useNear()
  const row = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [seen, setSeen] = useState(1) // maps load only as far as the visitor has come

  const go = (i: number) => {
    const el = row.current
    const card = el?.children[i] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' })
  }
  const onScroll = () => {
    const el = row.current
    if (!el) return
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0
    Array.from(el.children).forEach((c, i) => {
      const m = (k: Element) => Math.abs((k as HTMLElement).offsetLeft + (k as HTMLElement).offsetWidth / 2 - mid)
      if (m(c) < m(el.children[best])) best = i
    })
    if (best !== at) setAt(best)
  }
  useEffect(() => {
    setSeen((n) => Math.max(n, at + 1))
    const t = tabs.current
    const b = t?.children[at] as HTMLElement | undefined
    if (t && b) t.scrollTo({ left: b.offsetLeft - (t.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' })
  }, [at])
  useEffect(() => { if (near) go(list.findIndex((s) => s.id === near)) }, [near])

  return (
    <Section title="Find Us" id="stores">
      <Reveal>
        <div className="fu-tabs" role="group" aria-label="Choose a store" ref={tabs}>
          {list.map((x, i) => <button key={x.id} type="button" className={i === at ? 'is-on' : undefined} onClick={() => go(i)}>{x.tab}</button>)}
        </div>
        <div className="fu-row" ref={row} onScroll={onScroll}>
          {list.map((x, i) => (
            <article key={x.id} className={`fu${i === at ? ' is-on' : ''}`}>
              <a className="fu-map" href={x.map} target="_blank" rel="noopener noreferrer" aria-label={`Open ${x.name} in Google Maps`}>
                {x.src
                  ? i <= seen ? <iframe src={x.src} title={`Map of Prem Sweets ${x.name}`} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer-when-downgrade" /> : null
                  : <img src="/ps/photo/janipur-2.webp" alt="Inside the Janipur store" loading="lazy" />}
                {x.src ? null : <small>New store</small>}
              </a>
              <div className="fu-t">
                <h3>{x.name}{far[x.id] !== undefined ? <em>{kmText(far[x.id])}</em> : null}</h3>
                <p>{icons.maps}{x.address}</p>
                <div>
                  <Bt w={186} look="red" href={x.map} icon={<Ic n="near" />}>Directions</Bt>
                  <a className="fu-i" href={`tel:+${x.phone.e164}`} aria-label={`Call ${x.name}`}><Ic n="phone" /></a>
                  <a className="fu-i is-wa" href={waLink('Namaste Prem Sweets, ', x.phone.e164)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${x.name}`}>{icons.whatsapp}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Bt className="fu-near" w={246} look="dark" disabled={busy} onClick={find} icon={<Ic n="map" />}>{busy ? 'Finding you…' : 'Find Nearest Store'}</Bt>
        <p className="say" role="status">{say}</p>
      </Reveal>
    </Section>
  )
}
