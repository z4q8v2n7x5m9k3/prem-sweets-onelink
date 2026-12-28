'use client'

// The main card, set out on a 440 wide frame in Prem Sweets' red and raw cotton.
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Bt from './Bt'
import Glow from './Glow'
import Ic from './Ic'
import { icons } from './icons'
import Logo from './Logo'
import MenuMould from './MenuMould'
import { saveContact } from '../lib/contact'
import { useOpen } from '../lib/open'
import '../card.css'
import { ratingAll, site, waLink } from '../data/site'

// each banner is a photo with room for a line of its own; a tap opens what it shows
const banners = [
  { img: 'b-patisa', title: ['Kud’s own', 'Patisa'], line: '₹260 for 500 gm', href: '/menu?cat=parampara' },
  { img: 'b-janipur', title: ['Now in', 'Janipur'], line: 'Our new store is open', href: '#janipur' },
  { img: 'b-winter', title: ['Winter', 'Specials'], line: 'From ₹25 a piece', href: '/menu?cat=single' },
  { img: 'b-shaadi', title: ['Shaadi', 'Mix'], line: '₹500 a kilo', href: '/menu?cat=specials' },
  { img: 'b-besan', title: ['Besan', 'Ladoo'], line: '₹240 for 500 gm', href: '/menu?cat=besan' },
  { img: 'b-gift', title: ['Gift', 'Boxes'], line: 'For shaadi and festivals', href: '#gifting' },
]
const edge = 'M133.100 0H374A26 26 0 0 1 400 26V170A26 26 0 0 1 374 196H26A26 26 0 0 1 0 170V27.500A14 14 0 0 1 22.100 16.100A76 76 0 0 0 122.700 4.700A14 14 0 0 1 133.100 0Z'
const doors = [
  ['/menu', 'box', 'Pickup Order', 'btn-order'], ['/custom', 'gift', 'Custom Order', 'btn-gift'],
  ['/stores?near=1', 'pin', 'Nearest Store', 'btn-near'], ['/reviews', 'star', 'Google Reviews', 'btn-love'],
]
const round = 'M16 .5H179A15.500 15.500 0 0 1 194.500 16V36A15.500 15.500 0 0 1 179 51.500H16A15.500 15.500 0 0 1 .5 36V16A15.500 15.500 0 0 1 16 .5Z'
const rise = (i: number) => ({ '--i': i }) as CSSProperties

const ln = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const art: Record<string, ReactNode> = {
  box: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...ln} d="M4.500 8.500h15l-1 11a1.500 1.500 0 0 1-1.500 1.300H7a1.500 1.500 0 0 1-1.500-1.300zM8.500 11V7a3.500 3.500 0 0 1 7 0v4" /></svg>,
  gift: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...ln} d="M4 11.500h16v8A1.500 1.500 0 0 1 18.500 21h-13A1.500 1.500 0 0 1 4 19.500zM3 7.500h18v4H3zM12 7.500V21M12 7.500S11 3 8.300 3a2.200 2.200 0 0 0 0 4.500zM12 7.500S13 3 15.700 3a2.200 2.200 0 0 1 0 4.500z" /></svg>,
  pin: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...ln} d="M12 21.500s7-6.200 7-11.800a7 7 0 0 0-14 0c0 5.600 7 11.800 7 11.800z" /><circle {...ln} cx="12" cy="9.700" r="2.500" /></svg>,
  star: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...ln} d="M12 3l2.700 5.700 6.200.8-4.600 4.300 1.200 6.200L12 17l-5.500 3 1.200-6.200L3.100 9.500l6.200-.8z" /></svg>,
}

export default function HomeCard() {
  const [at, setAt] = useState(0)
  const [copied, setCopied] = useState(false)
  const now = useOpen()
  const from = useRef<number | null>(null)
  const swiped = useRef(false)
  const opened = useRef(false)
  const n = banners.length
  const card = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = card.current!
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-away', !e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Patisa rests longer the first time, while the logo is landing
    const t = window.setInterval(() => { if (!document.hidden && from.current === null) { opened.current = true; setAt((k) => (k + 1) % n) } }, at || opened.current ? 5000 : 8000)
    return () => window.clearInterval(t)
  }, [at, n])

  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: site.name, text: 'Prem Sweets, Kud patisa and mithai since 1925', url: window.location.origin }); return }
      await navigator.clipboard.writeText(window.location.origin)
      setCopied(true); window.setTimeout(() => setCopied(false), 1800)
    } catch { /* the visitor closed the share sheet */ }
  }

  return (
    <section ref={card} className="tc" aria-label="Prem Sweets">
      <div className="pc tc-id"><div className="pc-id">
        <div className="pc-seal"><h1 className="pc-logo"><span className="sr">Prem Sweets</span><Logo ink="dark" /></h1></div>
        <div className="pc-say">
          <h2>Prem Sweets</h2>
          <p>Kud wale, since 1925</p>
          <div>
            <a href="#hours" className={now?.open ? 'is-open' : undefined}>{now ? (now.open ? 'Open till 8 PM' : 'Opens at 8 AM') : '8 AM to 8 PM'}</a>
            <a href="#reviews">{icons.google}{ratingAll.toFixed(1)}{icons.star}</a>
          </div>
        </div>
      </div></div>

      <div className="tc-top pc-rise" style={rise(1)}>
        <div
          className="tc-hero"
          onPointerDown={(e) => { from.current = e.clientX; swiped.current = false }}
          onClickCapture={(e) => { if (swiped.current) { e.preventDefault(); e.stopPropagation() } }}
          onPointerUp={(e) => {
            if (from.current === null) return
            const dx = e.clientX - from.current
            from.current = null
            swiped.current = Math.abs(dx) > 8
            if (Math.abs(dx) > 30) setAt((k) => (k + (dx < 0 ? 1 : n - 1)) % n)
          }}
          onPointerCancel={() => { from.current = null }}
        >
          {banners.map((c, i) => {
            const d = ((i - at + n + 2) % n) - 2
            return (
              <Link key={c.img} href={c.href} draggable={false} tabIndex={d ? -1 : 0} aria-hidden={d !== 0} style={{ '--d': d } as CSSProperties} className={`bn${d === 0 ? ' is-on' : Math.abs(d) > 1 ? ' is-off' : ''}`}>
                <img src={`/ps/photo/${c.img}.webp`} alt="" loading={i < 2 ? 'eager' : 'lazy'} draggable={false} />
                <span><b>{c.title.map((w) => <i key={w}>{w}</i>)}</b><em>{c.line}{icons.arrow}</em></span>
              </Link>
            )
          })}
        </div>
        <svg className="tc-edge" viewBox="0 0 400 196" aria-hidden="true">
          <defs><linearGradient id="tc-e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e2" /><stop offset=".5" stopColor="#fbf3e2" stopOpacity=".5" /><stop offset="1" stopColor="#fbf3e2" stopOpacity=".34" /></linearGradient></defs>
          <path d={edge} fill="none" stroke="url(#tc-e)" />
        </svg>
        <div className="tc-quick">
          <button type="button" onClick={saveContact} aria-label="Save Prem Sweets to your contacts">{icons.save}</button>
          <button type="button" onClick={share} aria-label="Share Prem Sweets">{icons.share}</button>
        </div>
        <div className="tc-dots">
          {banners.map((c, i) => <button key={c.img} type="button" className={i === at ? 'is-on' : undefined} onClick={() => setAt(i)} aria-label={`Banner ${i + 1} of ${n}`} />)}
        </div>
      </div>

      <nav className="tc-do pc-rise" style={rise(2)} aria-label="Order and visit">
        {doors.map(([href, icon, name, img], k) => (
          <Link key={name} href={href}>
            <i style={{ WebkitMaskImage: `url(/ps/${img}.webp)`, maskImage: `url(/ps/${img}.webp)` }} />
            {art[icon]}<b>{name}</b>
            <Glow d={round} w={195} h={52} k={k} />
          </Link>
        ))}
      </nav>

      <MenuMould />

      <nav className="tc-talk pc-rise" style={rise(4)} aria-label="Talk to us">
        <Bt w={196} glow={1} href={waLink('Namaste Prem Sweets, ')} icon={icons.whatsapp}>WhatsApp</Bt>
        <Bt w={196} glow={3} side="r" href={`tel:+${site.phones[0].e164}`} icon={<Ic n="phone" />}>Call Now</Bt>
      </nav>
      {copied && <p className="pc-toast" role="status">Link copied</p>}
    </section>
  )
}
