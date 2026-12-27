import type { ReactNode } from 'react'
import Reveal from './Reveal'

// Every section opens the same way: its name in the middle, a short line under it.
export default function Section({ title, id, children }: { title?: string; id?: string; children: ReactNode }) {
  return (
    <section className="ps-sec" id={id}>
      {title ? <Reveal className="ps-head"><h2 className="ps-title">{title}</h2></Reveal> : null}
      {children}
    </section>
  )
}
