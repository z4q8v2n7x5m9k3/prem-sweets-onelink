import Link from 'next/link'
import { icons } from './icons'

// Back replaces the page, so the phone's own back button does not walk through
// the inner page again after coming home.
export function Back({ to = '/' }: { to?: string }) {
  return <Link href={to} replace data-replace className="bk">{icons.back}Back</Link>
}

// The bar on the menu and the checkout.
export default function PageHead({ title, back, veg }: { title: string; back?: string; veg?: boolean }) {
  return (
    <header className="pi-bar">
      <Back to={back} />
      <h1>{title}</h1>
      {veg ? <span className="pi-veg">{icons.veg}Pure Veg</span> : <Link href="/" replace aria-label="Prem Sweets home"><img src="/ps/logo-white.webp" alt="" width={640} height={617} /></Link>}
    </header>
  )
}
