'use client'

// A OneLink is a page of links first: photos, the logo cut into their edge,
// and every action within reach on the first screen.
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import Bt from './Bt'
import Ic from './Ic'
import Logo from './Logo'
import MenuCard from './MenuCard'
import { icons } from './icons'
import { useOpen } from '../lib/open'
import { ratingAll, site, stores, waLink } from '../data/site'

// each banner is a photo with room for a line of its own; a tap opens what it shows
const covers = [
  { img: 'b-patisa', title: ['Kud’s own', 'Patisa'], line: '₹260 for 500 gm', href: '/menu?cat=parampara' },
  { img: 'b-janipur', title: ['Janipur'], line: 'New store, now open', href: '#janipur' },
  { img: 'b-winter', title: ['Winter', 'Specials'], line: 'From ₹25 a piece', href: '/menu?cat=single' },
  { img: 'b-shaadi', title: ['Shaadi', 'Mix'], line: '₹500 a kilo', href: '/menu?cat=specials' },
  { img: 'b-besan', title: ['Besan', 'Ladoo'], line: '₹240 for 500 gm', href: '/menu?cat=besan' },
  { img: 'b-gift', title: ['Gift', 'Boxes'], line: 'Plan yours', href: '#gifting' },
]
const rise = (i: number) => ({ '--i': i }) as CSSProperties

function saveContact() {
  const card = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:;Prem Sweets;;;', 'FN:Prem Sweets', 'ORG:Prem Sweets',
    ...site.phones.map((p) => `TEL;TYPE=WORK,VOICE:+${p.e164}`),
    `URL:${site.website}`,
    `ADR;TYPE=WORK:;;${stores[0].address.replace(/,/g, '\\,')};;;;India`,
    'NOTE:Kud patisa and mithai since 1925', 'END:VCARD',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([card], { type: 'text/vcard;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'Prem Sweets.vcf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export default function MainCard() {
  const [at, setAt] = useState(0)
  const [copied, setCopied] = useState(false)
  const now = useOpen()
  const swipe = useRef<number | null>(null)
  const moved = useRef(false)
  const opened = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Patisa rests longest, and longer still the first time, while the logo is landing
    const t = window.setInterval(() => { if (!document.hidden) { opened.current = true; setAt((n) => (n + 1) % covers.length) } }, at ? 3600 : opened.current ? 5000 : 8000)
    return () => window.clearInterval(t)
  }, [at])

  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: site.name, text: 'Prem Sweets, Kud patisa and mithai since 1925', url: window.location.origin }); return }
      await navigator.clipboard.writeText(window.location.origin)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch { /* the visitor closed the share sheet */ }
  }

  // the two looks change places, opening like a circle from the button
  const flip = (e: MouseEvent<HTMLButtonElement>) => {
    const d = document.documentElement
    const r = e.currentTarget.getBoundingClientRect()
    d.style.setProperty('--fx', `${r.left + r.width / 2}px`)
    d.style.setProperty('--fy', `${r.top + r.height / 2}px`)
    const swap = () => {
      const on = d.classList.toggle('flip')
      try { localStorage.setItem('ps-card', on ? 'red' : 'white') } catch { /* private window */ }
    }
    const doc = document as Document & { startViewTransition?: (f: () => void) => { finished: Promise<void> } }
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { swap(); return }
    d.classList.add('is-flipping')
    doc.startViewTransition(swap).finished.catch(() => undefined).then(() => d.classList.remove('is-flipping'))
  }

  const n = covers.length
  return (
    <section className="pc" aria-label="Prem Sweets">
      <div className="pc-quick">
        <button type="button" onClick={flip} aria-label="Change the colours, red or white">{icons.look}</button>
        <button type="button" onClick={saveContact} aria-label="Save Prem Sweets to your contacts">{icons.save}</button>
        <button type="button" onClick={share} aria-label="Share Prem Sweets">{icons.share}</button>
      </div>

      <div
        className="pc-hero pc-rise"
        style={rise(1)}
        onPointerDown={(e) => { swipe.current = e.clientX; moved.current = false }}
        onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation() } }}
        onPointerUp={(e) => {
          if (swipe.current === null) return
          const dx = e.clientX - swipe.current
          swipe.current = null
          moved.current = Math.abs(dx) > 8
          if (Math.abs(dx) > 30) setAt((k) => (k + (dx < 0 ? 1 : n - 1)) % n)
        }}
        onPointerCancel={() => { swipe.current = null }}
      >
        {covers.map((c, i) => {
          const d = ((i - at + n + 2) % n) - 2
          return (
            <Link key={c.img} href={c.href} draggable={false} tabIndex={d === 0 ? 0 : -1} aria-hidden={d !== 0} style={{ '--d': d } as CSSProperties} className={`bn${d === 0 ? ' is-on' : Math.abs(d) > 1 ? ' is-off' : ''}`}>
              <img src={`/ps/photo/${c.img}.webp`} alt="" loading={i < 2 ? 'eager' : 'lazy'} draggable={false} />
              <span><b>{c.title.map((t) => <i key={t}>{t}</i>)}</b><em>{c.line}{icons.arrow}</em></span>
            </Link>
          )
        })}
      </div>
      <div className="pc-dots pc-rise" style={rise(1)}>
        {covers.map((c, i) => <button key={c.img} type="button" className={i === at ? 'is-on' : undefined} onClick={() => setAt(i)} aria-label={`Banner ${i + 1} of ${n}`} />)}
      </div>

      <div className="pc-id">
        <div className="pc-seal"><h1 className="pc-logo"><span className="sr">Prem Sweets</span><Logo ink /></h1></div>
        <div className="pc-say pc-rise" style={rise(1)}>
          <h2>Prem Sweets</h2>
          <p>Kud wale, since 1925</p>
          <nav className="pc-st" aria-label="Hours and rating">
            <Bt small look="line" w={206} href="#hours" icon={icons.clock} className={now?.open ? 'is-open' : ''}>{now ? (now.open ? 'Open now' : 'Closed now') : '8 AM to 8 PM'}</Bt>
            <Bt small look="line" w={158} href="#reviews" icon={icons.google} mark>{ratingAll.toFixed(1)}{icons.star}</Bt>
          </nav>
        </div>
      </div>

      <div className="pc-do pc-rise" style={rise(1)}>
        <Bt w={196} href="/menu" icon={<Ic n="order" />}>Pickup Order</Bt>
        <Bt w={196} side="r" href="/custom" icon={<Ic n="gift" />}>Custom Order</Bt>
        <Bt w={196} href="/stores?near=1" icon={<Ic n="map" />}>Nearest Store</Bt>
        <Bt w={196} side="r" href={`tel:+${site.phones[0].e164}`} icon={<Ic n="phone" />}>Call Now</Bt>
      </div>

      <MenuCard />

      <nav className="pc-do is-app pc-rise" style={rise(3)} aria-label="Find us online">
        <Bt w={196} mark href={site.instagram} icon={<img src="/ps/instagram.png" alt="" />}>Instagram</Bt>
        <Bt w={196} side="r" mark href={waLink('Namaste Prem Sweets, ')} icon={<span className="wa">{icons.whatsapp}</span>}>WhatsApp</Bt>
      </nav>

      {copied && <p className="pc-toast" role="status">Link copied</p>}
    </section>
  )
}
