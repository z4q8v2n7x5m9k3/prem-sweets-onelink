import Ic from '../components/Ic'
import BackToTop from '../components/BackToTop'
import Bt from '../components/Bt'
import type { Metadata } from 'next'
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
              <Bt w={196} look="red" href={writeReview(s)} icon={<Ic n="star" />}>Write Review</Bt>
              <Bt w={150} side="r" look="white" mark href={s.map} icon={icons.google}>Read All</Bt>
            </div>
          </article>
        ))}
        <Back />
      </div>
      <BackToTop />
    </main>
  )
}
