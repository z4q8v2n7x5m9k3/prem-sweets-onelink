'use client'

import { useEffect, useState } from 'react'
import PageHead from '../components/PageHead'
import { icons } from '../components/icons'
import { kinds } from '../data/menu'
import { waLink } from '../data/site'

const uses = ['Shaadi', 'Festival', 'Office', 'Other']
const sizes = ['Up to 5 kg', '5 to 20 kg', 'Over 20 kg']

const Seg = ({ list, at, set, four }: { list: string[]; at: string; set: (v: string) => void; four?: boolean }) => (
  <div className={`co-seg${four ? ' is-four' : ''}`}>{list.map((x) => <button key={x} type="button" className={at === x ? 'is-on' : undefined} aria-pressed={at === x} onClick={() => set(x)}>{x}</button>)}</div>
)

// Everything for a custom order on one sheet: pick, tap, send. The store answers on WhatsApp.
export default function CustomClient() {
  const [use, setUse] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [size, setSize] = useState('')
  const [date, setDate] = useState('')
  const [today, setToday] = useState('')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    const d = new Date()
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10))
    const f = new URLSearchParams(window.location.search).get('for')
    if (f && uses.includes(f)) setUse(f)
  }, [])
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(''), 4000)
    return () => window.clearTimeout(t)
  }, [toast])

  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))
  const send = () => {
    if (!picked.length && !note.trim()) {
      setToast('Please choose a mithai first.')
      document.getElementById('c-pick')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (name.trim().length < 2) {
      setToast('Please enter your name.')
      document.getElementById('c-name')?.focus()
      return
    }
    const on = date ? new Date(`${date}T00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : ''
    window.open(waLink([
      'Namaste Prem Sweets, I would like to place a custom order:', '',
      ...(use ? [`For: ${use}`] : []),
      ...(picked.length ? [`Mithai: ${picked.join(', ')}`] : []),
      ...(size ? [`How much: ${size}`] : []),
      ...(on ? [`Needed on: ${on}`] : []),
      `Name: ${name.trim()}`,
      ...(note.trim() ? [`Note: ${note.trim()}`] : []), '',
      'Please share the price and availability.',
    ].join('\n')), '_blank', 'noopener')
  }

  return (
    <main className="ps pi pi-checkout pi-custom">
      {toast && <div className="pi-toast" role="alert"><span>{toast}</span><button type="button" aria-label="Dismiss" onClick={() => setToast('')}>×</button></div>}
      <div className="pi-sticky"><PageHead title="Custom Order" /></div>
      <div className="co">
        <header className="cu-top">
          <img src="/ps/story/hands-ink.webp" alt="" />
          <h2>Made just for you</h2>
          <p>Choose what you like, we reply on WhatsApp.</p>
        </header>
        <section>
          <h2>What is it for?</h2>
          <Seg list={uses} at={use} set={setUse} four />
        </section>
        <section id="c-pick">
          <h2>Which mithai?</h2>
          <div className="cu-pick">
            {kinds.map(([, k, img]) => <button key={k} type="button" className={picked.includes(k) ? 'is-on' : undefined} aria-pressed={picked.includes(k)} onClick={() => toggle(k)}><img src={`/ps/s/${img}.webp`} alt="" /><b>{k}</b></button>)}
          </div>
        </section>
        <section>
          <h2>How much?</h2>
          <Seg list={sizes} at={size} set={setSize} />
        </section>
        <section>
          <h2>When do you need it?</h2>
          <input type="date" aria-label="Date you need it" min={today || undefined} value={date} onChange={(e) => setDate(e.target.value)} />
        </section>
        <section>
          <h2>Your details</h2>
          <input id="c-name" aria-label="Your name" value={name} maxLength={60} autoComplete="name" placeholder="Your name" onChange={(e) => setName(e.target.value)} />
          <input id="c-note" aria-label="Anything special" value={note} maxLength={200} placeholder="Anything special? (optional)" onChange={(e) => setNote(e.target.value)} />
        </section>
      </div>
      <div className="pi-dock is-white">
        <button type="button" className="cb" onClick={send}><p>Custom order<strong>{picked.length ? `${picked.length} chosen` : 'Your choice'}</strong></p><span>{icons.whatsapp}Send on WhatsApp</span></button>
      </div>
    </main>
  )
}
