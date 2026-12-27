import type { ReactNode } from 'react'
import { Back } from './PageHead'

// The stores and reviews pages open like the home page: a photo with the round logo cut into its edge.
export default function PageTop({ img, title, children }: { img: string; title: string; children: ReactNode }) {
  return (
    <header className="pt">
      <Back />
      <img className="pt-img" src={`/ps/photo/${img}.webp`} alt="" />
      <div className="pc-id">
        <div className="pc-seal"><img src="/ps/emblem-white.webp" alt="Prem Sweets" /></div>
        <div className="pc-say"><h1>{title}</h1>{children}</div>
      </div>
    </header>
  )
}
