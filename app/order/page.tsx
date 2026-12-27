import type { Metadata } from 'next'
import OrderClient from './OrderClient'

export const metadata: Metadata = { title: 'Your Order | Prem Sweets', robots: { index: false } }

export default function Page() {
  return <OrderClient />
}
