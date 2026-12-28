import type { CSSProperties } from 'react'

// The outline of a button with one soft light that keeps turning around it. d is the outline inside a w by h box;
// the outline masks a cotton gradient whose angle turns. k sets where on the round this button starts.
export default function Glow({ d, w, h, k = 0, turn }: { d: string; w: number; h: number; k?: number; turn?: string }) {
  const line = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}"${turn ? ` transform="${turn}"` : ''} fill="none" stroke="#000" stroke-width="1.2"/></svg>`
  const mask = `url("data:image/svg+xml,${encodeURIComponent(line)}")`
  return <em className="glow" aria-hidden="true" style={{ WebkitMaskImage: mask, maskImage: mask, animationDelay: `${k * -2.25}s` } as CSSProperties} />
}
