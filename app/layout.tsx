import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/lexend/wght.css'
import '@fontsource/baskervville/latin-400.css'
import '@fontsource/baskervville/latin-500.css'
import '@fontsource/baskervville/latin-600.css'
import './globals.css'
import { site } from './data/site'
import Motion from './components/Motion'
import Slide from './components/Slide'
import Tap from './components/Tap'
import { CartProvider } from './lib/cart'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Prem Sweets | Kud Patisa & Mithai since 1925',
  description:
    'Prem Sweets, Kud wale. Hand-crafted patisa and mithai since 1925. See the menu and prices, order on WhatsApp and find our stores in Jammu, Nagrota, Katra and at Jammu Airport.',
  openGraph: {
    title: 'Prem Sweets | Virasat since 1925',
    description: 'Hand-crafted Kud patisa and mithai. Menu, prices, stores and WhatsApp ordering in one place.',
    type: 'website',
    images: [{ url: '/ps/share.jpg', width: 1200, height: 630 }],
  },
  icons: { icon: '/ps/icon.png', apple: '/ps/icon.png' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#DF2D1B',
}

// Runs before paint: marks JS as on, and skips the opening when the
// visitor comes back with the browser's back button.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');d.classList.add('flip');try{if(localStorage.getItem('ps-card')==='white')d.classList.remove('flip')}catch(e){}try{var n=performance.getEntriesByType('navigation')[0];var t=n?n.type:'navigate';if(t==='back_forward'||location.pathname!=='/'){d.classList.add('no-open','is-back')}}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <CartProvider>{children}</CartProvider>
        <Slide />
        <Tap />
        <Motion />
      </body>
    </html>
  )
}
