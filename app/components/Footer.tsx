import Link from 'next/link'
import Reveal from './Reveal'
import { site } from '../data/site'

// A heap of their own drawn sweets on a cream panel; at its foot the hills of Kud rise against the cream.
export default function Footer() {
  return (
    <footer className="foot">
      <Reveal className="foot-art"><img src="/ps/s/shaadi-mix.webp" alt="" loading="lazy" /></Reveal>
      <Reveal>
        <img className="foot-logo" src="/ps/logo-red.webp" alt="Prem Sweets" width={620} height={554} loading="lazy" />
        <p className="foot-line">Kud wale, since 1925</p>
        <nav className="foot-l" aria-label="Pages">
          <Link href="/menu">Menu</Link><Link href="/stores">Stores</Link><Link href="/reviews">Reviews</Link>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a><a href={site.website} target="_blank" rel="noopener noreferrer">Website</a>
        </nav>
      </Reveal>
      <div className="foot-end">
        <img className="foot-hills" src="/ps/foot-hills.webp" alt="" width={1400} height={529} loading="lazy" />
        <a className="one" href="https://www.onelink.cards/" target="_blank" rel="noopener noreferrer">Powered by <img src="/ps/onelink.png" alt="OneLink" width={360} height={90} /></a>
      </div>
    </footer>
  )
}
