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
  const home = useRef(0) // how far down the home page was left
  const back = useRef(false)

  useIso(() => {
    if (path === '/' && back.current) window.scrollTo({ top: home.current, behavior: 'instant' as ScrollBehavior })
    back.current = false
    shown.current?.()
    shown.current = null
  }, [path])

  useEffect(() => {
    router.prefetch('/')
    router.prefetch('/menu')
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="/"]')
      if (!a || a.target || a.closest('.pc-hero, .tc-hero, .fv-ring')) return // those two are also dragged
      const to = a.getAttribute('href')!
      const path = to.split(/[?#]/)[0]
      if (path === window.location.pathname) return
      const isBack = a.classList.contains('bk') || path === '/'
      if (window.location.pathname === '/') home.current = window.scrollY
      const go = () => {
        back.current = isBack
        const how = { scroll: !(isBack && path === '/') }
        if (a.hasAttribute('data-replace')) router.replace(to, how)
        else router.push(to, how)
      }
      e.preventDefault()
      const d = document.documentElement
      const start = (document as Doc).startViewTransition
      if (!start || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return }
      d.classList.add('no-open', 'vt-on', isBack ? 'vt-back' : 'vt-go')
      start.call(document, () => new Promise<void>((done) => {
        const t = window.setTimeout(done, 1500)
        shown.current = () => { window.clearTimeout(t); done() }
        go()
      })).finished.catch(() => undefined).then(() => d.classList.remove('vt-back', 'vt-go'))
    }
    document.addEventListener('click', click, true)
    return () => document.removeEventListener('click', click, true)
  }, [router])
  return null
}
