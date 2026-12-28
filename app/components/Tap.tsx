'use client'

import { useEffect } from 'react'

// Every press answers at once: a soft circle opens from under the finger and fades. It is added to the
// pressed thing and taken away again, so no button needs to know about it.
const sweets = '.bt, .sq a, .kd a, .fv-ring a, .cu-pick button, .pi-item, .pi-cats button, .pi-cats a'

export default function Tap() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const down = (e: PointerEvent) => {
      // a mithai under the finger lifts a little, and settles when it is let go
      const sweet = (e.target as Element | null)?.closest?.<HTMLElement>(sweets)
      if (sweet) {
        const since = performance.now()
        sweet.dataset.up = ''
        const drop = (wait: boolean) => {
          window.removeEventListener('pointerup', let1)
          window.removeEventListener('pointercancel', let0)
          window.setTimeout(() => { delete sweet.dataset.up }, wait ? Math.max(0, 420 - (performance.now() - since)) : 0)
        }
        const let1 = () => drop(true), let0 = () => drop(false)
        window.addEventListener('pointerup', let1)
        window.addEventListener('pointercancel', let0)
      }
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('a[href], button:not(:disabled)')
      if (!el || e.button > 0 || el.closest('.pc-hero, .tc-hero, .pc-dots, .kd, .fv-ring, .bt')) return
      const r = el.getBoundingClientRect()
      if (r.width < 24 || r.height < 24) return
      const x = e.clientX - r.left, y = e.clientY - r.top
      const d = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y))
      const box = document.createElement('span')
      const dot = document.createElement('span')
      box.className = 'tap'
      box.setAttribute('aria-hidden', 'true')
      dot.style.cssText = `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px`
      box.append(dot)
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
      el.append(box)
      const born = performance.now()
      let gone = false
      const end = (now: boolean) => {
        if (gone) return
        gone = true
        off()
        window.setTimeout(() => { box.classList.add('is-out'); window.setTimeout(() => box.remove(), 420) }, now ? 0 : Math.max(0, 200 - (performance.now() - born)))
      }
      const up = () => end(false)
      const stop = () => end(true) // the finger was scrolling, not pressing
      const off = () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', stop) }
      window.addEventListener('pointerup', up)
      window.addEventListener('pointercancel', stop)
    }
    document.addEventListener('pointerdown', down, { passive: true })
    return () => document.removeEventListener('pointerdown', down)
  }, [])
  return null
}
