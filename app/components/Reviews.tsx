import Ic from './Ic'
import Bt from './Bt'
import Link from 'next/link'
import Reveal from './Reveal'
import Section from './Section'
import Stars from './Stars'
import { icons } from './icons'
import { ratingAll, reviewCount, stores } from '../data/site'

export default function Reviews() {
  return (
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
  )
}
