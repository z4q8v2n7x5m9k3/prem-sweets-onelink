import Ic from './Ic'
import { icons } from './icons'
import { kmText } from '../lib/near'
import { site, type Store } from '../data/site'

export default function StoreCard({ s, km, nearest }: { s: Store; km?: number; nearest?: boolean }) {
  const phone = s.phone ?? site.phones[0]
  return (
    <div className="ps-card shop">
      {nearest ? <p className="shop-n">Nearest to you</p> : null}
      <div className="shop-t">
        <Ic n={s.id} />
        <div>
          <h3>{s.name}{km !== undefined ? <small>{kmText(km)}</small> : null}</h3>
          <p>{s.address}</p>
        </div>
      </div>
      <p className="shop-m"><span>{icons.clock}{s.hours}</span><span>{icons.star}{s.rating?.toFixed(1)} on Google</span></p>
      <div className="shop-b">
        <a className="sb sb-red" href={s.map} target="_blank" rel="noopener noreferrer"><i>{icons.maps}</i>Directions</a>
        <a className="sb sb-line" href={`tel:+${phone.e164}`}><Ic n="phone" />Call</a>
      </div>
    </div>
  )
}
