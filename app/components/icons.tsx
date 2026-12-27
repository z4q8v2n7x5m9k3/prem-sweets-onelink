// Prem Sweets icon family: solid, two colours, easy to read at a glance. Apps keep their own marks.
import type { ReactNode } from 'react'

const RED = '#df2d1b'
const INK = '#560b22'
const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const icons: Record<string, ReactNode> = {
  afternoon: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="1.500" d="M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 4.500V2M12 22v-2.500M4.500 12H2M22 12h-2.500M6.700 6.700 5 5M19 19l-1.700-1.700M6.700 17.300 5 19M19 5l-1.700 1.700" /></svg>,
  share: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2.300" d="M12 15V3.400M7.600 7.400 12 3l4.400 4.400M5 12.600v5.600A2.800 2.800 0 0 0 7.800 21h8.400a2.800 2.800 0 0 0 2.800-2.800v-5.600" /></svg>,
  insta: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="5" {...line} strokeWidth="1.900" /><circle cx="12" cy="12" r="4" {...line} strokeWidth="1.900" /><circle cx="16.900" cy="7.100" r="1.150" fill="currentColor" /></svg>,
  order: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="1.500" d="M5.500 8.500h13l1 12h-15zM8.700 11V7.300a3.300 3.300 0 0 1 6.600 0V11" /></svg>,
  dial: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="1.500" d="M21 16.500v2.700a1.800 1.800 0 0 1-2 1.800 17.800 17.800 0 0 1-7.700-2.800 17.500 17.500 0 0 1-5.400-5.400A17.800 17.800 0 0 1 3.100 5 1.800 1.800 0 0 1 4.900 3h2.700a1.800 1.800 0 0 1 1.800 1.500c.1.900.3 1.700.6 2.500a1.800 1.800 0 0 1-.4 1.900L8.500 10a14.400 14.400 0 0 0 5.400 5.400l1.100-1.100a1.800 1.800 0 0 1 1.900-.4c.8.300 1.600.5 2.500.6A1.800 1.800 0 0 1 21 16.500z" /></svg>,
  gift: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="1.500" d="M4.500 12v8.500h15V12M3 8h18v4H3zM12 8v12.500M12 8C9 8 7 6.900 7 5.200S9.900 3 12 8c2.100-5 5-4.500 5-2.800S15 8 12 8z" /></svg>,
  pin: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="1.500" d="M12 21.500s7-6.400 7-11.700a7 7 0 0 0-14 0c0 5.300 7 11.700 7 11.700z" /><circle cx="12" cy="9.700" r="2.500" {...line} strokeWidth="1.500" /></svg>,
  look: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.500" {...line} strokeWidth="1.900" /><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor" /></svg>,
  star5: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="1.500" d="M12 3.200l2.600 5.500 6 .8-4.400 4.100 1.100 5.900L12 16.600l-5.300 2.900 1.100-5.900-4.400-4.100 6-.8z" /></svg>,
  next: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2" d="M9 5l7 7-7 7" /></svg>,
  arrow: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2" d="M5 12h13M12.500 6l6 6-6 6" /></svg>,
  back: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2" d="M19 12H6M11.500 6l-6 6 6 6" /></svg>,
  up: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2.800" d="M12 19V6M5.500 11.500l6.500-6 6.500 6" /></svg>,
  close: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2.800" d="M6 6l12 12M18 6 6 18" /></svg>,
  search: <svg viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2.800" d="M10.500 17.500a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.800 15.800 21 21" /></svg>,
  clock: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.500" {...line} strokeWidth="2.400" /><path {...line} strokeWidth="2.400" d="M12 6.800V12l3.300 2.200" /></svg>,
  star: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.600l2.900 6 6.500.9-4.700 4.600 1.100 6.500L12 17.500l-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.9z" /></svg>,
  veg: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.500" y="2.500" width="19" height="19" rx="2.500" fill="none" stroke="#1f8a3b" strokeWidth="2.200" /><circle cx="12" cy="12" r="5" fill="#1f8a3b" /></svg>,
  instagram: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.200" y="2.200" width="19.600" height="19.600" rx="5.800" {...line} strokeWidth="2" /><circle cx="12" cy="12" r="4.700" {...line} strokeWidth="2" /><circle cx="17.800" cy="6.200" r="1.400" fill="currentColor" /></svg>,
  facebook: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12.070C24 5.410 18.630 0 12 0S0 5.410 0 12.070C0 18.100 4.390 23.090 10.130 24v-8.440H7.080v-3.490h3.050V9.410c0-3.030 1.790-4.700 4.530-4.700 1.310 0 2.690.240 2.690.240v2.970h-1.510c-1.490 0-1.960.930-1.960 1.890v2.260h3.330l-.530 3.490h-2.800V24C19.610 23.090 24 18.100 24 12.070z" /></svg>,
  google: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.490 12.270c0-.790-.070-1.540-.190-2.270H12v4.510h6.470c-.290 1.480-1.140 2.730-2.400 3.580v3h3.860c2.260-2.090 3.560-5.170 3.560-8.820z" />
      <path fill="#34A853" d="M12 24c3.240 0 5.950-1.080 7.930-2.910l-3.860-3c-1.080.720-2.450 1.160-4.070 1.160-3.130 0-5.780-2.110-6.730-4.960H1.290v3.090C3.260 21.300 7.310 24 12 24z" />
      <path fill="#FBBC05" d="M5.270 14.290c-.250-.720-.380-1.490-.380-2.290s.140-1.570.380-2.290V6.620H1.290C.470 8.240 0 10.060 0 12s.470 3.760 1.290 5.380l3.980-3.090z" />
      <path fill="#EA4335" d="M12 4.750c1.770 0 3.350.610 4.600 1.800l3.420-3.420C17.950 1.190 15.240 0 12 0 7.310 0 3.260 2.700 1.290 6.620l3.980 3.090c.950-2.850 3.600-4.960 6.730-4.960z" />
    </svg>
  ),
  save: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9.4" cy="7.2" r="4.7" fill="currentColor" />
      <path fill="currentColor" d="M.9 21.3c0-4.7 3.5-7.9 8.500-7.900 1.500 0 2.900.3 4.100.8a6.400 6.400 0 0 0 .5 7.900H1.700a.8.8 0 0 1-.8-.8z" />
      <path fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" d="M18.800 13.700v7.400M15.100 17.400h7.400" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.5 16.6v2.7a1.9 1.9 0 0 1-2.07 1.9 18.6 18.6 0 0 1-8.1-2.88 18.3 18.3 0 0 1-5.64-5.64A18.6 18.6 0 0 1 1.8 4.53 1.9 1.9 0 0 1 3.7 2.5h2.7a1.9 1.9 0 0 1 1.9 1.63c.12.9.34 1.79.66 2.64a1.9 1.9 0 0 1-.43 2l-1.14 1.14a15 15 0 0 0 5.64 5.64l1.14-1.14a1.9 1.9 0 0 1 2-.43c.85.32 1.74.54 2.64.66a1.9 1.9 0 0 1 1.69 1.96z" />
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M14.6 2.6a7.4 7.4 0 0 1 6.8 6.8M14.6 6.4a3.7 3.7 0 0 1 3 3" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  ),
  maps: (
    <svg viewBox="0 0 92.3 132.3" aria-hidden="true">
      <path fill="#1a73e8" d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z" />
      <path fill="#ea4335" d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z" />
      <path fill="#4285f4" d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3" />
      <path fill="#fbbc04" d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3" />
      <path fill="#34a853" d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2" />
    </svg>
  ),
}
