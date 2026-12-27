import Ic from './Ic'
import Bt from './Bt'
import Link from 'next/link'
import Line from './Line'
import Reveal from './Reveal'
import Section from './Section'
import Stars from './Stars'
import { icons } from './icons'
import { ratingAll, reviewCount, site, stores } from '../data/site'

const shots = [
  ['g-hands', 'Patisa being pulled by hand'], ['g-box', 'A box of mixed mithai'], ['g-ladoo', 'Besan ladoo'],
  ['g-gift', 'Gift boxes'], ['g-store', 'The Janipur store'], ['g-ghee', 'Desi ghee in a brass bowl'],
]

export default function Reviews() {
  return (
    <>
      <Section title="Google Reviews" id="reviews">
        <Reveal>
          <div className="gr">
            <div className="gr-h">
              <strong>{ratingAll.toFixed(1)}</strong>
              <div><Stars rating={ratingAll} /><p>{reviewCount} reviews from four stores</p></div>
              {icons.google}
            </div>
            <ul>
              {stores.map((s) => <li key={s.id}><Link href={`/reviews#${s.id}`}><span>{s.name}<small>{s.reviews} reviews</small></span><b>{s.rating?.toFixed(1)}{icons.star}</b>{icons.next}</Link></li>)}
            </ul>
          </div>
          <div className="gr-b">
            <Bt w={193} look="dark" mark href="/reviews" icon={icons.google}>Read Reviews</Bt>
            <Bt w={193} side="r" href="/reviews" icon={<Ic n="star" />}>Write Review</Bt>
          </div>
        </Reveal>
      </Section>

      <Line art="line/katli" />
      <Section title="On Instagram">
        <Reveal>
          <a className="ig" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <span className="ig-h">
              <i><img src="/ps/emblem-red.webp" alt="" /></i>
              <span><b>Prem Sweets</b>Kud wale, since 1925</span>
              <em>Follow</em>
            </span>
            {shots.map(([img, alt]) => <img key={img} src={`/ps/photo/${img}.webp`} alt={alt} width={420} height={420} loading="lazy" />)}
          </a>
        </Reveal>
      </Section>
    </>
  )
}
