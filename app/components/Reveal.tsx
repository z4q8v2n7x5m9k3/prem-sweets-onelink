'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// Lifts its content in, once, when it comes on screen.
export default function Reveal({ children, className = '', d = 0, style }: { children: ReactNode; className?: string; d?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.classList.add('is-in')
      io.disconnect()
    }, { rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`ps-in ${className}`} style={{ ...style, ['--d' as string]: d }}>{children}</div>
}
