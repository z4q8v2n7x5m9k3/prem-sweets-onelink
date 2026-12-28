import type { ReactNode } from 'react'
import Ic from './Ic'
import Bt from './Bt'
import Link from 'next/link'
import BackToTop from './BackToTop'
import Favourites from './Favourites'
import Footer from './Footer'
import Gifts from './Gifts'
import Hours from './Hours'
import Line from './Line'
import NewStore from './NewStore'
import Reveal from './Reveal'
import Reviews from './Reviews'
import Section from './Section'
import Stores from './Stores'
import { kinds } from '../data/menu'

// each reason: its photo, its drawing, its words
const why = [['line/ghee', 'Pure desi ghee', 'For that deep aroma'], ['emblem-white', 'Made by hand', 'Stirred in a kadai'], ['line/kud', 'Since 1925', 'From Kud, Jammu'], ['line/veg', '100% vegetarian', 'Every single sweet']]

// The home page under whichever main card it is given
export default function HomePage({ card }: { card: ReactNode }) {
  return (
    <>
      <main className="ps home">
        {card}

        <Line strip="patisa" />
        <Section>
          <Reveal className="ex">
            <h2 className="ps-title">Explore Menu</h2>
            <p>Pick a mithai to see its price</p>
          </Reveal>
          <Reveal>
            <div className="kd">
              {kinds.map(([cat, name, img]) => (
                <Link key={cat} href={`/menu?cat=${cat}`}><img src={`/ps/s/${img}.webp`} alt="" loading="lazy" /><b>{name}</b></Link>
              ))}
            </div>
            <Bt className="kd-all" w={204} href="/menu" icon={<Ic n="book" />}>See Full Menu</Bt>
          </Reveal>
        </Section>

        <Line />
        <Section title="The Favourites">
          <span className="bg bg-kud" aria-hidden="true" />
          <Reveal><Favourites /></Reveal>
        </Section>

        <Line />
        <Section title="Our Story">
          <Reveal className="st">
            <span className="st-year" aria-hidden="true">1925</span>
            <img className="st-man" src="/ps/story/founder.webp" alt="Engraving of Pt. Lok Nath Khajuria with the hills behind him" width={860} height={535} loading="lazy" />
            <h3>Pt. Lok Nath Khajuria</h3>
            <p>He began Prem Sweets in Kud, on purity, honesty and the trust of his customers.</p>
          </Reveal>
        </Section>

        <Line />
        <NewStore />

        <Line />
        <Section title="Shaadi & Gifting" id="gifting">
          <Reveal><Gifts /></Reveal>
        </Section>

        <Line art="line/hands" />
        <Section title="Made by Hand">
          <Reveal className="mk">
            <img src="/ps/story/making-3.webp" alt="Patisa being pressed by hand in a wide tray" width={550} height={400} loading="lazy" />
            <img src="/ps/story/making-1.webp" alt="Stirring in an iron kadai" width={550} height={400} loading="lazy" />
            <img src="/ps/story/making-2.webp" alt="Working the kadai by a window" width={550} height={400} loading="lazy" />
          </Reveal>
          <span className="bg bg-kadai" aria-hidden="true" />
        </Section>

        <Line />
        <Section title="Why Prem Sweets" id="why">
          <Reveal className="wy">
            {why.map(([img, t, d]) => <p key={t}><img src={`/ps/${img}.webp`} alt="" loading="lazy" /><b>{t}</b>{d}</p>)}
            <img className="wy-box" src="/ps/photo/x-patisa.webp" alt="An open Prem Sweets box full of patisa" loading="lazy" />
          </Reveal>
        </Section>

        <Line art="line/star" />
        <Reviews />

        <Line />
        <Hours />

        <Line art="line/temple" />
        <Stores />

        <Footer />
        <BackToTop />
      </main>
    </>
  )
}
