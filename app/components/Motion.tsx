'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// What moves in as the visitor scrolls, and how. Each thing waits unseen below the fold, comes in when it is
// reached, a moment after the one before it, and is then left exactly as its own styles have it.
const moves: Record<string, string> = {
  title: '.ps-title',
  up: '.ex p, .kd-all, .fv-say, .fv > .bt, .st h3, .st p, .nw p, .nw > div > a, .gf h3, .gf p, .gf .bt, .gr, .gr-b a, .ig, .hr, .hr-days button, .hr-say, .fu-tabs button, .fu-near, .foot-logo, .foot-line, .foot-l a, .one, .pi-item, .shop, .nb',
  pop: '.kd a, .wy p, .foot-s a, .pi-cat img, .cu-pick button',
  zoom: '.fv-ring, .wy-box, .ig > img, .st-man',
  open: '.nw > img, .gf, .mk img',
  side: '.gr li',
  row: '.fu-row',
  wipe: '.bg-kadai, .foot-pat, .sd-strip img',
}

export default function Motion() {
  const path = usePathname()
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const free = (el: HTMLElement) => { delete el.dataset.mo; delete el.dataset.go; el.style.removeProperty('--w') }
    const done = (e: AnimationEvent) => { if (e.target === e.currentTarget && e.animationName.startsWith('mo-')) free(e.currentTarget as HTMLElement) }
    let last = 0
    const see = (list: IntersectionObserverEntry[], io: IntersectionObserver) => {
      const now = performance.now()
      for (const { target, isIntersecting, boundingClientRect } of list) {
        const el = target as HTMLElement
        if (boundingClientRect.bottom < 0) { io.unobserve(el); free(el); continue }
        if (!isIntersecting) continue
        io.unobserve(el)
        last = Math.min(Math.max(now, last + 75), now + 450)
        el.style.setProperty('--w', `${Math.round(last - now)}ms`)
        el.dataset.go = ''
      }
    }
    const page = new IntersectionObserver(see, { rootMargin: '0px 0px -9% 0px' })
    const foot = new IntersectionObserver(see) // the last lines of the page can never climb higher
    const all: HTMLElement[] = []
    const hows = new Map<HTMLElement, string>()
    for (const [how, what] of Object.entries(moves)) {
      document.querySelectorAll<HTMLElement>(what).forEach((el) => {
        if (el.getBoundingClientRect().top >= window.innerHeight) { all.push(el); hows.set(el, how) } // the rest is in sight
      })
    }
    all.forEach((el) => { el.dataset.mo = hows.get(el); el.addEventListener('animationend', done) })
    all.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    all.forEach((el) => (el.closest('.foot') ? foot : page).observe(el))
    return () => { page.disconnect(); foot.disconnect(); all.forEach((el) => { el.removeEventListener('animationend', done); free(el) }) }
  }, [path])
  return null
}
