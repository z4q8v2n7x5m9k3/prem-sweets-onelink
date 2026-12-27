import type { Metadata } from 'next'
import Ic from '../components/Ic'
import { Back } from '../components/PageHead'
import PageTop from '../components/PageTop'
import Stars from '../components/Stars'
import { icons } from '../components/icons'
import { ratingAll, reviewCount, stores, writeReview } from '../data/site'

export const metadata: Metadata = {
  title: 'Google Reviews | Prem Sweets',
  description: 'Google ratings of every Prem Sweets store. Read what people say or write your own review.',
}

export default function Page() {
  return (
    <main className="ps pi">
      <PageTop img="b-ladoo" title="Google Reviews">
        <div><span>{icons.google}{ratingAll.toFixed(1)}{icons.star}</span><span>{reviewCount} reviews</span></div>
      </PageTop>
      <div className="ps-col pi-stack">
        {stores.map((s) => (
          <article key={s.id} id={s.id} className="ps-card shop">
            <h3>{s.name}<small className="n">{s.rating?.toFixed(1)}</small></h3>
            <p className="shop-m" style={{ justifyContent: 'space-between' }}><Stars rating={s.rating ?? 0} /><span>{s.reviews} reviews</span></p>
            <div className="shop-b">
              <a className="sb sb-red" href={writeReview(s)} target="_blank" rel="noopener noreferrer"><Ic n="star" />Write Review</a>
              <a className="sb sb-line" href={s.map} target="_blank" rel="noopener noreferrer">Read All</a>
            </div>
          </article>
        ))}
        <Back />
      </div>
    </main>
  )
}
