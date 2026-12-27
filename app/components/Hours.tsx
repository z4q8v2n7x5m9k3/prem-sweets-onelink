'use client'

import { useState, type CSSProperties } from 'react'
import Reveal from './Reveal'
import Section from './Section'
import { useOpen } from '../lib/open'

const days = [['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday'], ['Sun', 'Sunday']]
const OPEN = 8 * 60, CLOSE = 20 * 60
const span = (m: number) => [m >= 60 ? `${Math.floor(m / 60)} hr` : '', m % 60 ? `${m % 60} min` : ''].filter(Boolean).join(' ')

// The day over the hills of Kud: the sun crosses from opening to closing time, the moon takes the night.
// It stands where it really is, by the clock in Jammu.
// Tap a day and only the words change, the sky stays as it is; tap today to come back to now.
export default function Hours() {
  const now = useOpen()
  const [pick, setPick] = useState('')
  const other = days.find(([d]) => d === pick && d !== now?.day)
  const m = now ? now.h * 60 + now.m : OPEN
  const day = !now || now.open
  const f = day ? (m - OPEN) / (CLOSE - OPEN) : ((m - CLOSE + 1440) % 1440) / 720
  return (
    <Section title="Store Hours" id="hours">
      <Reveal><div className={`hr${day ? '' : ' is-night'}`}>
        <div className="hr-sky" style={{ '--a': `${f * 180 - 90}deg`, '--f': 1 - f } as CSSProperties}>
          <svg viewBox="0 0 394 250" aria-hidden="true">
            {!day && <path className="hr-stars" d="M62 58h.01M108 26h.01M150 74h.01M246 82h.01M292 30h.01M338 66h.01M30 118h.01M366 124h.01M197 26h.01M96 104h.01M304 108h.01" />}
            <path className="hr-way" d="M42 210A155 155 0 0 1 352 210" />
            <path className="hr-went" d="M42 210A155 155 0 0 1 352 210" pathLength={1} />
            <g className="hr-turn"><g transform="translate(197 55)">
              {day ? <><circle className="hr-glow" r="38" /><circle className="hr-sun" r="14.500" /><path className="hr-rays" d="M0.0 -19.0L0.0 -26.0M7.3 -17.6L8.8 -21.2M13.4 -13.4L18.4 -18.4M17.6 -7.3L21.2 -8.8M19.0 -0.0L26.0 -0.0M17.6 7.3L21.2 8.8M13.4 13.4L18.4 18.4M7.3 17.6L8.8 21.2M0.0 19.0L0.0 26.0M-7.3 17.6L-8.8 21.2M-13.4 13.4L-18.4 18.4M-17.6 7.3L-21.2 8.8M-19.0 0.0L-26.0 0.0M-17.6 -7.3L-21.2 -8.8M-13.4 -13.4L-18.4 -18.4M-7.3 -17.6L-8.8 -21.2" /></> : <path className="hr-moon" d="M7 -15A16 16 0 1 0 14 9A13 13 0 0 1 7 -15Z" />}
            </g></g>
          </svg>
{other
            ? <p key={pick}><b>{other[1]}</b>Open as usual</p>
            : <p key="now"><b>{now ? (day ? 'Open now' : 'Closed now') : 'Open daily'}</b>{now ? (day ? `Closes in ${span(CLOSE - m)}` : 'We open at 8 AM') : '8 AM to 8 PM'}</p>}
          <i aria-hidden="true" />
        </div>
        <div className="hr-days" role="group" aria-label="Hours by day" style={{ '--n': days.findIndex(([d]) => d === (pick || now?.day)) } as CSSProperties}>
          {now ? <span className="hr-mark" aria-hidden="true" /> : null}
          {days.map(([d, full]) => {
            const on = pick ? d === pick : d === now?.day
            return <button key={d} type="button" className={on ? 'is-on' : undefined} aria-pressed={on} aria-label={full} onClick={() => setPick(d)}>{d}<i className={d === now?.day ? 'is-now' : undefined} /></button>
          })}
        </div>
        <p className="hr-say"><b>8 AM to 8 PM</b>Every day. Katra stays open till 10 PM.</p>
      </div></Reveal>
    </Section>
  )
}
