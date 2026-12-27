'use client'

// Nearest store, the way it works on Talla: ask once, measure, remember for this visit.
import { useCallback, useState } from 'react'
import { stores } from '../data/site'

const KEY = 'prem-pos'
type Pos = { lat: number; lng: number; t: number }

const km = (a: Pos, lat: number, lng: number) => {
  const r = (x: number) => (x * Math.PI) / 180
  const h = Math.sin(r(lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(lat)) * Math.sin(r(lng - a.lng) / 2) ** 2
  return 12742 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
}
const ask = (o: PositionOptions) => new Promise<GeolocationPosition>((ok, no) => navigator.geolocation.getCurrentPosition(ok, no, o))

export const kmText = (d: number) => `${d < 100 ? d.toFixed(1) : Math.round(d)} km`

export function useNear() {
  const [far, setFar] = useState<Record<string, number>>({})
  const [near, setNear] = useState('')
  const [busy, setBusy] = useState(false)
  const [say, setSay] = useState('')

  const place = useCallback((p: Pos) => {
    const d = Object.fromEntries(stores.map((s) => [s.id, km(p, s.lat, s.lng)]))
    const best = stores.reduce((a, b) => (d[b.id] < d[a.id] ? b : a))
    setFar(d)
    setNear(best.id)
    setSay('')
    return best.id
  }, [])

  const find = useCallback(async () => {
    try {
      const p = JSON.parse(sessionStorage.getItem(KEY) || 'null') as Pos | null
      if (p && Date.now() - p.t < 900000) return place(p)
    } catch { /* private mode */ }
    if (!navigator.geolocation || !window.isSecureContext) { setSay('Location is not available here. Pick a store below.'); return '' }
    setBusy(true)
    setSay('')
    try {
      let g: GeolocationPosition
      try { g = await ask({ enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }) } catch (e) {
        if ((e as GeolocationPositionError).code === 1) throw e
        g = await ask({ enableHighAccuracy: true, timeout: 20000, maximumAge: 0 })
      }
      const p = { lat: g.coords.latitude, lng: g.coords.longitude, t: Date.now() }
      try { sessionStorage.setItem(KEY, JSON.stringify(p)) } catch { /* private mode */ }
      return place(p)
    } catch (e) {
      setSay((e as GeolocationPositionError).code === 1 ? 'Location is off. Pick a store below.' : 'Could not find you. Pick a store below.')
      return ''
    } finally {
      setBusy(false)
    }
  }, [place])

  return { far, near, busy, say, find }
}
