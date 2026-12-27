import type { CSSProperties } from 'react'

// The drawn icons in /ps/icon, used as a mask so one file takes any colour.
export default function Ic({ n }: { n: string }) {
  return <i className="ic" aria-hidden="true" style={{ '--m': `url(/ps/icon/${n === 'kadai' ? 'kadai.svg' : `${n}.webp`})` } as CSSProperties} />
}
