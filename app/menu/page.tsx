import type { Metadata } from 'next'
import MenuClient from './MenuClient'

export const metadata: Metadata = {
  title: 'Menu & Order | Prem Sweets',
  description: 'Prem Sweets menu with prices: patisa, barfi, kaju mithai, ladoo, namkeen and more. Order on WhatsApp.',
}

export default function MenuPage() {
  return <MenuClient />
}
