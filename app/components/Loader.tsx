'use client'

// The opening: the logo builds itself piece by piece, three sweets jump out of the kadai, then the whole
// logo flies to its own place on the card and stays there. All CSS, see .pl in globals.css.
import { useEffect } from 'react'

// the ten letters of the name, as slices of the name layer (left and right edge, in %)
const letters = [[0, 7.2], [7.2, 17], [17, 26], [26, 41], [41, 52], [52, 65.5], [65.5, 74], [74, 83.3], [83.3, 93.8], [93.8, 100]]
const sweets = [['gujiya', -104, -178, 80, -10], ['besan-laddu', 0, -212, 80, 0], ['kaju-paan', 104, -178, 76, 10]] as const

export default function Loader() {
  useEffect(() => {
    const t = window.setTimeout(() => document.documentElement.classList.add('no-open'), 3300)
    return () => window.clearTimeout(t)
  }, [])
  const v = (o: Record<string, string | number>) => o as React.CSSProperties
  return (
    <div className="pl" role="status" aria-label="Loading Prem Sweets">
      <div className="pl-ground" />
      <div className="pl-x"><div className="pl-y"><div className="pl-logo">
        {sweets.map(([n, x, y, w, r], i) => <img key={n} className="pl-pop" src={`/ps/s/${n}.webp`} alt="" style={v({ '--x': x, '--y': y, '--w': w, '--r': `${r}deg`, '--i': i })} />)}
        <img className="pl-pot" src="/ps/l-pot.webp" alt="" />
        <img className="pl-l" src="/ps/l-left.webp" alt="" />
        <img className="pl-r" src="/ps/l-right.webp" alt="" />
        {letters.map(([a, b], i) => <img key={i} className="pl-n" src="/ps/l-name.webp" alt="" style={{ ...v({ '--i': i }), clipPath: `inset(-20% ${100 - b}% -20% ${a}%)` }} />)}
      </div></div></div>
    </div>
  )
}
