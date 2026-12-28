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

        {/* first the sweets */}
        <Line strip="patisa" />
        <Section>
          <Reveal className="ex">
            <h2 className="ps-title">Pick Your Mithai</h2>
            <p>Tap one to see the prices</p>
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
        <Section title="Most Loved">
          <span className="bg bg-kud" aria-hidden="true" />
          <Reveal><Favourites /></Reveal>
        </Section>

        <Line />
        <Section title="Shaadi & Gifting" id="gifting">
          <Reveal><Gifts /></Reveal>
        </Section>

        {/* then why to trust them */}
        <Line />
        <Section title="Why Prem Sweets" id="why">
          <Reveal className="wy">
            {why.map(([img, t, d]) => <p key={t}><img src={`/ps/${img}.webp`} alt="" loading="lazy" /><b>{t}</b>{d}</p>)}
            <img className="wy-box" src="/ps/photo/x-patisa.webp" alt="An open Prem Sweets box full of patisa" loading="lazy" />
          </Reveal>
        </Section>

        <Line />
        <Section title="Our Story">
          <Reveal className="st">
            <span className="st-year" aria-hidden="true">1925</span>
            <img className="st-man" src="/ps/story/founder.webp" alt="Engraving of Pt. Lok Nath Khajuria with the hills behind him" width={860} height={535} loading="lazy" />
            <h3>Pt. Lok Nath Khajuria</h3>
            <p>In 1925 he opened Prem Sweets in the hills of Kud, on purity, honesty and his customers’ trust.</p>
          </Reveal>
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

        <Line art="line/star" />
        <Reviews />

        {/* last, coming to a store */}
        <Line />
        <NewStore />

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
