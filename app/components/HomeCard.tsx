'use client'

// The main card, set out on a 440 wide frame in Prem Sweets' red and raw cotton.
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Bt from './Bt'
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
const edge = 'M133.100 206H374A26 26 0 0 0 400 180V26A26 26 0 0 0 374 0H26A26 26 0 0 0 0 26V178.5A14 14 0 0 0 22.100 189.9A76 76 0 0 1 122.700 201.3A14 14 0 0 0 133.100 206Z'
const rise = (i: number) => ({ '--i': i }) as CSSProperties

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
            <a href="#reviews" aria-label={`Rated ${ratingAll.toFixed(1)} on Google`}>{ratingAll.toFixed(1)}{icons.star}Google</a>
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
              <Link key={c.img} href={c.href} onClick={c.href[0] === '#' ? (e) => { e.preventDefault(); document.querySelector(c.href)?.scrollIntoView({ behavior: 'smooth' }) } : undefined} draggable={false} tabIndex={d ? -1 : 0} aria-hidden={d !== 0} style={{ '--d': d } as CSSProperties} className={`bn${d === 0 ? ' is-on' : Math.abs(d) > 1 ? ' is-off' : ''}`}>
                <img src={`/ps/photo/${c.img}.webp`} alt="" loading={i < 2 ? 'eager' : 'lazy'} draggable={false} />
                <span><b>{c.title.map((w) => <i key={w}>{w}</i>)}</b><em>{c.line}{icons.arrow}</em></span>
              </Link>
            )
          })}
        </div>
        <svg className="tc-edge" viewBox="0 0 400 206" aria-hidden="true">
          <defs><linearGradient id="tc-e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e2" /><stop offset=".5" stopColor="#fbf3e2" stopOpacity=".5" /><stop offset="1" stopColor="#fbf3e2" stopOpacity=".34" /></linearGradient>
            <linearGradient id="tc-gold" x2="1" y2="1"><stop stopColor="#c98a45" /><stop offset=".35" stopColor="#f8dba6" /><stop offset=".65" stopColor="#c98a45" /><stop offset="1" stopColor="#f8dba6" /></linearGradient></defs>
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
        <Bt w={196} href="/menu" icon={<Ic n="order" />}>Pickup Order</Bt>
        <Bt w={196} side="r" href="/custom" icon={<Ic n="gift" />}>Custom Order</Bt>
        <Bt w={196} href="/stores?near=1" icon={<Ic n="map" />}>Nearest Store</Bt>
        <Bt w={196} side="r" href="/reviews" icon={<Ic n="star" />}>Google Reviews</Bt>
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
