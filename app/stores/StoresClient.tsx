'use client'

import Bt from '../components/Bt'
import { useEffect, useRef } from 'react'
import NearBtn from '../components/NearBtn'
import { Back } from '../components/PageHead'
import BackToTop from '../components/BackToTop'
import PageTop from '../components/PageTop'
import StoreCard from '../components/StoreCard'
import { useNear } from '../lib/near'
import Ic from '../components/Ic'
import { newStore, site, stores } from '../data/site'

export default function StoresClient() {
  const { far, near, busy, say, find } = useNear()
  const once = useRef(false)

  // arrived from the "Nearest Store" button: look straight away
  useEffect(() => {
    if (once.current || !new URLSearchParams(window.location.search).has('near')) return
    once.current = true
    find()
  }, [find])

  const list = near ? [...stores].sort((a, b) => far[a.id] - far[b.id]) : stores
  return (
    <main className="ps pi">
      <PageTop img="b-janipur" title="Our Stores"><p>Four in Jammu, one in Katra</p></PageTop>
      <div className="ps-col pi-stack pi-near">
        <div>
          <NearBtn busy={busy} onClick={find} />
          <p className="say" role="status">{say}</p>
        </div>
        {list.map((s) => <StoreCard key={s.id} s={s} km={far[s.id]} nearest={near === s.id} />)}
        <div className="ps-card shop">
          <p className="shop-n">New store</p>
          <div className="shop-t"><Ic n="prem-nagar" /><div><h3>{newStore.name}</h3><p>Janipur, Jammu</p></div></div>
          <div className="shop-b">
            <Bt w={196} look="red" href={newStore.map} icon={<Ic n="near" />}>Directions</Bt>
            <Bt w={146} side="r" look="white" href={`tel:+${site.phones[0].e164}`} icon={<Ic n="phone" />}>Call</Bt>
          </div>
        </div>
        <Back />
      </div>
      <BackToTop />
    </main>
  )
}
