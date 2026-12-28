'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef } from 'react'

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
type Doc = Document & { startViewTransition?: (f: () => Promise<void>) => { finished: Promise<void> } }

// Pages change like screens of an app: a new one slides in from the right, and Back slides it away again
// onto the page below, which is still where the visitor left it.
export default function Slide() {
  const path = usePathname()
  const router = useRouter()
  const shown = useRef<(() => void) | null>(null)
  const left = useRef<Record<number, number>>({}) // how far down each page was left
  const back = useRef(false)

  useIso(() => {
    const y = left.current[window.psTrail?.at() ?? -1]
    if (back.current && y !== undefined) window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
    back.current = false
    shown.current?.()
    shown.current = null
  }, [path])

  useEffect(() => {
    router.prefetch('/')
    router.prefetch('/menu')
    router.prefetch('/order')
    const pop = () => { back.current = true } // the phone's own back button
    window.addEventListener('popstate', pop)
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const near = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]')
      if (near && !near.closest('.tc-hero')) {
        // a place on this page is not a step of its own, so Back never has to undo it
        e.preventDefault()
        document.querySelector(near.getAttribute('href')!)?.scrollIntoView({ behavior: 'smooth' })
        return
      }
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="/"]')
      if (!a || a.target || a.closest('.pc-hero, .tc-hero, .fv-ring')) return // those two are also dragged
      const to = a.getAttribute('href')!
      const path = to.split(/[?#]/)[0]
      if (path === window.location.pathname) return
      const isBack = a.classList.contains('bk') || path === '/'
      const trail = window.psTrail
      if (trail) left.current[trail.at()] = window.scrollY
      if (trail) delete left.current[trail.at() + 1]
      const go = () => {
        // the page asked for is behind this one: walk back to it, as it was left
        const steps = a.hasAttribute('data-replace') ? trail?.to(path) ?? 0 : 0
        back.current = steps < 0
        if (steps < 0) window.history.go(steps)
        else if (a.hasAttribute('data-replace')) router.replace(to)
        else router.push(to)
      }
      e.preventDefault()
      const d = document.documentElement
      const start = (document as Doc).startViewTransition
      if (!start || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return }
      d.classList.add('no-open', 'vt-on', isBack ? 'vt-back' : 'vt-go')
      start.call(document, () => new Promise<void>((done) => {
        const t = window.setTimeout(done, 400)
        shown.current = () => { window.clearTimeout(t); done() }
        go()
      })).finished.catch(() => undefined).then(() => d.classList.remove('vt-back', 'vt-go'))
    }
    document.addEventListener('click', click, true)
    return () => { window.removeEventListener('popstate', pop); document.removeEventListener('click', click, true) }
  }, [router])
  return null
}
