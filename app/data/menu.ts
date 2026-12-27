export type Variant = { key: string; label: string; price: number }

export type Item = {
  id: string
  name: string
  art?: string
  variants: Variant[]
  note?: string
}

export type Category = {
  id: string
  title: string
  blurb?: string
  cover?: string
  tone?: 'red'
  items: Item[]
}

const kg = (one: number, half: number): Variant[] => [
  { key: '500g', label: '500 gm', price: half },
  { key: '1kg', label: '1 Kg', price: one },
]

const art = (slug: string) => `/ps/s/${slug}.webp`

export const categories: Category[] = [
  {
    id: 'parampara',
    title: 'Parampara',
    blurb: 'The timeless flavours of Kud',
    tone: 'red',
    cover: art('khoya-chocolate'),
    items: [
      { id: 'patisa', name: "Kud's Patisa", art: art('patisa'), variants: kg(520, 260), note: 'Golden . Grainy . Gorgeous.' },
      { id: 'khoya-chocolate', name: 'Khoya Chocolate', art: art('khoya-chocolate'), variants: kg(560, 280) },
      { id: 'kalakand', name: 'Kalakand', art: art('kalakand'), variants: kg(500, 250) },
      { id: 'sund-panjiri', name: 'Sund Panjiri', art: art('sund-panjiri'), variants: kg(1060, 530) },
    ],
  },
  {
    id: 'classics',
    title: 'Classics',
    cover: art('balushahi'),
    items: [
      { id: 'shahi-pinni', name: 'Shahi Pinni', art: art('shahi-pinni'), variants: kg(500, 250) },
      { id: 'balushahi', name: 'Balushahi', art: art('balushahi'), variants: kg(480, 240) },
      { id: 'gujiya', name: 'Gujiya', art: art('gujiya'), variants: kg(480, 240) },
      { id: 'chandrakala', name: 'Chandra-Kala', art: art('chandrakala'), variants: kg(480, 240) },
      { id: 'jelly-belly', name: 'Jelly Belly', art: art('jelly-belly'), variants: kg(480, 240) },
      { id: 'karachi-halwa', name: 'Karachi Halwa', art: art('karachi-halwa'), variants: kg(480, 240) },
    ],
  },
  {
    id: 'barfi',
    title: 'Barfi',
    cover: art('coconut-barfi'),
    items: [
      { id: 'coconut-barfi', name: 'Coconut Barfi', art: art('coconut-barfi'), variants: kg(500, 250) },
      { id: 'dhoda-barfi', name: 'Dhoda Barfi', art: art('doda-barfi'), variants: kg(520, 260) },
      { id: 'pista-barfi', name: 'Pista Barfi', art: art('pista-barfi'), variants: kg(480, 240) },
      { id: 'dry-fruit-barfi', name: 'Dry Fruit Barfi', art: art('dry-fruit-barfi'), variants: kg(1000, 500) },
      { id: 'khajoor-barfi', name: 'Khajoor Barfi', art: art('khajoor'), variants: kg(900, 450) },
    ],
  },
  {
    id: 'milk-bengali',
    title: 'Milk / Bengali',
    cover: art('small-rasgulla'),
    items: [
      { id: 'chhena-murki', name: 'Chhena Murki', art: art('chhena-murki'), variants: kg(480, 240) },
      { id: 'small-rasgulli', name: 'Small Rasgulli', art: art('small-rasgulla'), variants: kg(340, 170) },
      { id: 'milk-cake', name: 'Milk Cake', art: art('milk-cake'), variants: kg(500, 250) },
      { id: 'gulab-jamun', name: 'Gulab Jamun', art: art('gulab-jamun'), variants: kg(440, 220) },
      { id: 'mohan-bhog', name: 'Mohan Bhog', art: art('mohan-bhog'), variants: kg(480, 240) },
    ],
  },
  {
    id: 'kaju',
    title: 'Kaju Mithai',
    cover: art('kaju-barfi'),
    items: [
      { id: 'kaju-bar', name: 'Kaju Bar', art: art('kaju-barfi'), variants: kg(1000, 500) },
      { id: 'kaju-paan', name: 'Kaju Paan', art: art('kaju-paan'), variants: kg(1000, 500) },
    ],
  },
  {
    id: 'besan',
    title: 'Besan',
    cover: art('besan-laddu'),
    items: [
      { id: 'ladoo-besan', name: 'Ladoo Besan', art: art('besan-laddu'), variants: kg(480, 240) },
      { id: 'ladoo-motichoor', name: 'Ladoo Motichoor', art: art('motichoor'), variants: kg(480, 240) },
    ],
  },
  {
    id: 'jalebi',
    title: "Jalebi's",
    cover: art('imarti'),
    items: [
      { id: 'emrati', name: 'Emrati', art: art('imarti'), variants: kg(500, 210) },
      { id: 'paneer-jalebi', name: 'Paneer Jalebi', art: art('paneer-jalebi'), variants: kg(500, 210) },
    ],
  },
  {
    id: 'seasonal',
    title: 'Seasonal',
    cover: '/ps/s/katlama.webp',
    items: [
      { id: 'til-bhugga', name: 'Til Bhugga', art: art('til-bhugga'), variants: kg(480, 240) },
      { id: 'fenia', name: 'Fenia', art: art('fenia'), variants: kg(520, 250) },
      { id: 'katlama', name: 'Katlama', art: art('katlama'), variants: kg(520, 250) },
      { id: 'purey', name: 'Purey', art: art('purey'), variants: kg(500, 250) },
    ],
  },
  {
    id: 'specials',
    title: 'Specials',
    cover: '/ps/s/shaadi-mix.webp',
    items: [
      { id: 'shaadi-mix', name: 'Shaadi Mix Sweets', art: art('shaadi-mix'), variants: kg(500, 250) },
      { id: 'sugar-free-motichoor', name: 'Sugar Free Ladoo Motichoor', art: art('motichoor'), variants: kg(500, 250) },
    ],
  },
  {
    id: 'namkeen',
    title: "Namkeen's",
    cover: '/ps/s/samosa-mathi.webp',
    items: [
      { id: 'samosa-mathi', name: 'Samosa Mathi', art: art('samosa-mathi'), variants: kg(480, 240) },
      { id: 'methi-mathi', name: 'Methi Mathi', art: art('methi-mathi'), variants: kg(480, 240) },
      { id: 'big-mathi', name: 'Big Mathi', art: art('big-mathi'), variants: kg(400, 200) },
      { id: 'sweet-mathi', name: 'Sweet Mathi', art: art('sweet-mathi'), variants: kg(400, 200) },
      { id: 'mongra', name: 'Mongra', art: art('mongra'), variants: kg(480, 240) },
      { id: 'dal', name: 'Dal', art: art('dal'), variants: kg(480, 240) },
      { id: 'mix-dal-mongra', name: 'Mix Dal Mongra', art: art('mix-dal-mongra'), variants: kg(480, 240) },
    ],
  },
  {
    id: 'single',
    title: 'Single Items',
    cover: '/ps/s/rasmalai.webp',
    items: [
      { id: 'big-rasgulla', name: 'Big Rasgulla', art: art('small-rasgulla'), variants: [{ key: 'piece', label: 'Per piece', price: 35 }, { key: 'plate', label: 'Per plate', price: 70 }] },
      { id: 'rasmalai', name: 'Rasmalai', art: art('rasmalai'), variants: [{ key: 'piece', label: 'Per piece', price: 40 }, { key: 'plate', label: 'Per plate', price: 80 }] },
      { id: 'gulab-jamun-single', name: 'Gulab Jamun', art: art('gulab-jamun'), variants: [{ key: 'piece', label: 'Per piece', price: 25 }, { key: 'plate', label: 'Per plate', price: 50 }] },
      { id: 'gajar-halwa', name: 'Gajar Halwa', art: art('gajar-halwa'), variants: [{ key: 'plate', label: 'Per plate', price: 50 }] },
    ],
  },
]

// Sealed packs sold at the counter. Price is the MRP printed on the pack.
export const packed = ['Mongra', 'Dal', 'Big Mathi', 'Samosa Mathi', 'Methi Mathi']

export const allItems = categories.flatMap((c) => c.items)

export function findItem(id: string) {
  return allItems.find((i) => i.id === id)
}

export const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`

// real photos, for the sweets that have one; the rest show their drawing
const shot = (n: string) => `/ps/photo/x-${n}.webp`
export const photo: Record<string, string | undefined> = {
  patisa: shot('patisa'), 'ladoo-besan': shot('ladoo'), 'gulab-jamun': shot('jamun'), 'gulab-jamun-single': shot('jamun'), rasmalai: shot('rasmalai'), 'gajar-halwa': shot('gajar'),
}

// menu section, name, drawing, photo
export const kinds = [
  ['parampara', 'Patisa', 'patisa-first', 'k-patisa'],
  ['besan', 'Ladoo', 'besan-laddu', 'x-ladoo'],
  ['barfi', 'Barfi', 'pista-barfi', 'k-barfi'],
  ['milk-bengali', 'Bengali', 'small-rasgulla', 'k-rasgulla'],
  ['kaju', 'Kaju', 'kaju-paan', 'k-kaju'],
  ['jalebi', 'Jalebi', 'paneer-jalebi', 'k-jalebi'],
  ['classics', 'Classics', 'gujiya', 'k-gujiya'],
  ['seasonal', 'Seasonal', 'katlama', 'k-katlama'],
  ['namkeen', 'Namkeen', 'samosa-mathi', 'k-samosa-mathi'],
]
