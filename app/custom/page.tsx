import type { Metadata } from 'next'
import CustomClient from './CustomClient'

export const metadata: Metadata = {
  title: 'Custom Order | Prem Sweets',
  description: 'Mithai made for your shaadi, festival or office. Tell Prem Sweets what you need and send it on WhatsApp.',
}

export default function Page() {
  return <CustomClient />
}
