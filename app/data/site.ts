export const site = {
  name: 'Prem Sweets',
  line: 'Virasat',
  tagline: 'Pure hand-crafted sweets, made with love.',
  origin: 'Since 1925 · Kud, Jammu',
  url: 'https://premsweets.onelink.cards',
  website: 'https://premsweets.in',
  websiteLabel: 'premsweets.in',
  // No Instagram handle is confirmed yet, so this opens a search. Put the real profile link here.
  instagram: 'https://www.instagram.com/explore/search/keyword/?q=prem%20sweets%20kud',
  facebook: 'https://www.facebook.com/premsweetskud',
  fssai: '11017150000132',
  callHours: { open: 8, close: 20, label: '8 AM to 8 PM' },
  phones: [
    { display: '94193 04408', e164: '919419304408' },
    { display: '94192 33456', e164: '919419233456' },
    { display: '97978 32377', e164: '919797832377' },
  ],
  // Orders and WhatsApp chats go to this number unless a store has its own.
  whatsapp: '919419304408',
}

export type Store = {
  id: string
  lat: number
  lng: number
  placeId: string
  landmark: string
  name: string
  area: string
  address: string
  hours: string
  rating?: number
  reviews?: number
  phone?: { display: string; e164: string }
  map: string
  closed?: boolean
}

export const stores: Store[] = [
  {
    id: 'prem-nagar',
    lat: 32.7509993,
    lng: 74.8548345,
    placeId: 'ChIJ1UEwLACFHjkRp67EHgG89sA',
    landmark: 'Sarwal, New Plot',
    name: 'Prem Nagar',
    area: 'Jammu',
    address: 'Sarwal, Prem Nagar, New Plot, Jammu 180007',
    hours: 'Opens 8 AM',
    rating: 5.0,
    reviews: 4,
    map: 'https://www.google.com/maps/place/PREM+SWEETS+(VIRASAT)/@32.7509993,74.8548345,17z/data=!4m6!3m5!1s0x391e85002c3041d5:0xc0f6bc011ec4aea7!8m2!3d32.7509993!4d74.8548345!16s%2Fg%2F11_05ycnb5',
  },
  {
    id: 'airport',
    lat: 32.6813836,
    lng: 74.8422786,
    placeId: 'ChIJY4CDLlabHjkRV8Y_IZWv_hE',
    landmark: 'Near Boarding Gate 5',
    name: 'Jammu Airport',
    area: 'Jammu',
    address: 'Near Boarding Gate 5, First Floor, Jammu Airport, Satwari 180003',
    hours: 'Opens 8 AM',
    rating: 4.4,
    reviews: 54,
    map: 'https://www.google.com/maps/place/Prem+Sweets@Jammu+Airport/@32.6813836,74.8422786,17z/data=!4m6!3m5!1s0x391e9b562e838063:0x11feaf95213fc657!8m2!3d32.6813836!4d74.8422786!16s%2Fg%2F11lkftr1b8',
  },
  {
    id: 'dhammi',
    lat: 32.8323332,
    lng: 74.9067113,
    placeId: 'ChIJS4u1F3qBHjkRDpCHyA0HFcQ',
    landmark: 'Visitor Centre, near IIM',
    name: 'Dhammi',
    area: 'Nagrota',
    address: 'Visitor Centre, Dhammi, near IIM, Nagrota, Jammu 181221',
    hours: 'Opens 8 AM',
    rating: 4.5,
    reviews: 18,
    map: 'https://www.google.com/maps/place/PREM+SWEETS+VISITOR+CENTRE/@32.8323332,74.9067113,17z/data=!4m6!3m5!1s0x391e817a17b58b4b:0xc415070dc887900e!8m2!3d32.8323332!4d74.9067113!16s%2Fg%2F11t6pwv3cr',
  },
  {
    id: 'katra',
    lat: 32.9915065,
    lng: 74.9306986,
    placeId: 'ChIJCWDUqON5HjkRyRMrlTKLVgw',
    landmark: 'Near Fawara Chowk',
    name: 'Katra',
    area: 'Vaishno Devi',
    address: 'Near Fawara Chowk, next to Madhuban Restaurant, Katra 182320',
    hours: '8 AM to 10 PM',
    rating: 4.6,
    reviews: 38,
    phone: { display: '97978 32377', e164: '919797832377' },
    map: 'https://www.google.com/maps/place/Prem+Sweets,Vaishno+Devi,Katra./@32.9915065,74.9306986,17z/data=!4m6!3m5!1s0x391e79e3a8d46009:0xc568b32952b13c9!8m2!3d32.9915065!4d74.9306986!16s%2Fg%2F11vzcfd_p6',
  },
]

// Janipur is new. The address and the real Google Maps link are still to come; until then `map` is a search.
export const newStore = {
  name: 'Janipur',
  photo: '/ps/photo/janipur.webp',
  map: 'https://www.google.com/maps/search/?api=1&query=Prem%20Sweets%20Janipur%20Jammu',
}

export function waLink(text: string, number: string = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export const writeReview = (s: Store) => `https://search.google.com/local/writereview?placeid=${s.placeId}`

// Google ratings of the four stores, weighted by how many people reviewed each one.
export const reviewCount = stores.reduce((n, s) => n + (s.reviews ?? 0), 0)
export const ratingAll = stores.reduce((n, s) => n + (s.rating ?? 0) * (s.reviews ?? 0), 0) / reviewCount
