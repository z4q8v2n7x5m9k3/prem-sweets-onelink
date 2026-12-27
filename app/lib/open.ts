'use client'

import { useEffect, useState } from 'react'
import { site } from '../data/site'

const part = (d: Date, locale: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: 'Asia/Kolkata' }).format(d)

// The time in Jammu, and whether the stores are open. Empty until the page runs in the browser.
export function useOpen() {
  const [now, setNow] = useState<{ day: string; open: boolean; h: number; m: number } | null>(null)
  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const h = Number(part(d, 'en-GB', { hour: '2-digit', hourCycle: 'h23' }))
      setNow({ day: part(d, 'en-US', { weekday: 'short' }), h, m: Number(part(d, 'en-GB', { minute: '2-digit' })), open: h >= site.callHours.open && h < site.callHours.close })
    }
    tick()
    const t = window.setInterval(tick, 15000)
    return () => window.clearInterval(t)
  }, [])
  return now
}
