import Link from 'next/link'
import Glow from './Glow'
import { useId, type CSSProperties, type ReactNode } from 'react'

// The Prem Sweets button. As the banner bends around the logo, the button bends around its own round icon,
// which sits outside it. w is the width in design units; side is where the icon sits.
type Props = {
  children: ReactNode; icon: ReactNode; w: number; side?: 'l' | 'r'; look?: 'cream' | 'red' | 'dark' | 'white'
  mark?: boolean; glow?: number; href?: string; replace?: boolean; onClick?: () => void; disabled?: boolean; className?: string
}

export default function Bt({ children, icon, w, side = 'l', look = 'cream', mark, glow, href, replace, onClick, disabled, className = '' }: Props) {
  const id = `b${useId().replace(/:/g, '')}`
  const cls = `bt is-${look} is-${side}${mark ? ' is-mark' : ''} ${className}`.trim()
  const style = { '--bw': w } as CSSProperties
  const e = w - 24
  const d = `M59 4H${e}A24 24 0 0 1 ${e} 52H59Q51.500 52 55 47A33 33 0 0 0 55 9Q51.500 4 59 4Z`
  const inner = (
    <>
      <svg className="bt-s" viewBox={`0 0 ${w} 56`} aria-hidden="true">
        <defs>
          <linearGradient id={`${id}f`}><stop className="s1" /><stop className="s2" offset="1" /></linearGradient>
          <linearGradient id={`${id}g`} x2="1" y2="1"><stop className="g1" /><stop className="g2" offset=".35" /><stop className="g1" offset=".65" /><stop className="g2" offset="1" /></linearGradient>
        </defs>
        <path fill={`url(#${id}f)`} stroke={`url(#${id}g)`} d={d} />
      </svg>
      {glow === undefined ? null : <Glow d={d} w={w} h={56} k={glow} turn={side === 'r' ? `matrix(-1 0 0 1 ${w} 0)` : undefined} />}
      <i className="bt-i" aria-hidden="true">{icon}</i>
      <b>{children}</b>
    </>
  )
  if (!href) return <button type="button" className={cls} style={style} onClick={onClick} disabled={disabled}>{inner}</button>
  if (href.startsWith('/')) return <Link className={cls} style={style} href={href} replace={replace} data-replace={replace ? '' : undefined}>{inner}</Link>
  const out = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return <a className={cls} style={style} href={href} {...out}>{inner}</a>
}
