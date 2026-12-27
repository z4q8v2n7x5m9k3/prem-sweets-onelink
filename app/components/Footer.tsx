import Link from 'next/link'
import Reveal from './Reveal'
import { icons } from './icons'
import { site, waLink } from '../data/site'

// A heap of their own drawn sweets sits on the edge of a white panel.
export default function Footer() {
  return (
    <footer className="foot">
      <Reveal className="foot-art"><img src="/ps/s/shaadi-mix.webp" alt="" loading="lazy" /></Reveal>
      <Reveal>
        <img className="foot-logo" src="/ps/logo-red.webp" alt="Prem Sweets" width={620} height={554} loading="lazy" />
        <p className="foot-line">Kud wale, since 1925</p>
        <nav className="foot-l" aria-label="Pages"><Link href="/menu">Menu</Link><Link href="/stores">Stores</Link><Link href="/reviews">Reviews</Link><a href={site.website} target="_blank" rel="noopener noreferrer">Website</a></nav>
        <div className="foot-s">
          <a href={waLink('Namaste Prem Sweets, ')} style={{ color: '#25d366' }} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">{icons.whatsapp}</a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="/ps/instagram.png" alt="" width={512} height={512} /></a>
          <a href={site.facebook} style={{ color: '#1877f2' }} target="_blank" rel="noopener noreferrer" aria-label="Facebook">{icons.facebook}</a>
        </div>
        <img className="foot-sky" src="/ps/story/skyline.webp" alt="" width={868} height={282} loading="lazy" />
        <p className="foot-v">{icons.veg}100% vegetarian. FSSAI {site.fssai}</p>
        <a className="one" href="https://www.onelink.cards/" target="_blank" rel="noopener noreferrer">Powered by <img src="/ps/onelink.png" alt="OneLink" width={360} height={90} /></a>
      </Reveal>
    </footer>
  )
}
