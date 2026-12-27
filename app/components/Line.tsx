import Reveal from './Reveal'
import { lines } from '../data/lines'

// What stands between two sections: a pair of fine lines, a small engraving between them, or a long engraved strip.
export default function Line({ of = 'plain', art, strip }: { of?: keyof typeof lines; art?: string; strip?: string }) {
  if (strip) return <Reveal className="sd sd-strip"><img src={`/ps/strip/${strip}.webp`} alt="" loading="lazy" /></Reveal>
  if (!art) {
    return (
      <Reveal className={`sd is-${of}`}>
        <svg viewBox="0 0 440 40" aria-hidden="true">{lines[of].map((d) => <path key={d} d={d} pathLength={1} />)}</svg>
      </Reveal>
    )
  }
  return (
    <Reveal className="sd sd-art">
      <svg viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7C40 25 74 -9 120 7M0 13C40 31 74 -3 120 13" pathLength={1} /></svg>
      <img className={`is-${art.split('/').pop()}`} src={`/ps/${art}.webp`} alt="" loading="lazy" />
      <svg viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true"><path d="M120 7C80 -9 46 25 0 7M120 13C80 -3 46 31 0 13" pathLength={1} /></svg>
    </Reveal>
  )
}
