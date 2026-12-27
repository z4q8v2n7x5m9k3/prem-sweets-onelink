import type { Metadata } from 'next'
import StoresClient from './StoresClient'

export const metadata: Metadata = {
  title: 'Nearest Store | Prem Sweets',
  description: 'Prem Sweets stores in Prem Nagar, Jammu Airport, Dhammi Nagrota and Katra, with directions, timings and phone numbers.',
}

export default function Page() {
  return <StoresClient />
}
