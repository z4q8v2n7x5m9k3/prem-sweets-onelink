import Bt from './Bt'
import Ic from './Ic'

// The boxes stand on the edge of a cream card; the button sits in the bend at its foot.
export default function Gifts() {
  return (
    <div className="gf">
      <span className="gf-card" aria-hidden="true" />
      <img src="/ps/photo/x-boxes.webp" alt="Three red gift boxes tied with ribbon, the top one open and full of mithai" width={900} height={663} loading="lazy" />
      <h3>Boxes for your big day</h3>
      <p>For a shaadi, a festival or your office</p>
      <Bt w={212} href="/custom" icon={<Ic n="gift" />}>Plan My Order</Bt>
    </div>
  )
}
