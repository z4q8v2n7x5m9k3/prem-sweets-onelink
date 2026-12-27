import Bt from './Bt'
import Link from 'next/link'
import { icons } from './icons'

export default function Gifts() {
  return (
    <div className="gf">
      <img src="/ps/photo/o-shaadi.webp" alt="Three red gift boxes tied with ribbon, the top one open and full of mithai" loading="lazy" />
      <h3>Boxes for your big day</h3>
      <p>For a shaadi, a festival or your office</p>
      <Bt w={208} href="/custom" icon={icons.calendar}>Plan My Order</Bt>
    </div>
  )
}
