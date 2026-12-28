'use client'

import { useEffect, useState } from 'react'

export default function BackToTop({ above }: { above?: boolean }) {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const check = () => setOn(window.scrollY > 600)
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return (
    <button type="button" className={`ps-round ph-top${above ? ' is-above' : ''}${on ? ' is-on' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" tabIndex={on ? 0 : -1}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M12 19V6M5.5 11.5l6.5-6 6.5 6" /></svg>
    </button>
  )
}
