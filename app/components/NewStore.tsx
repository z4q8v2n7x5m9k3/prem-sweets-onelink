import Bt from './Bt'
import Ic from './Ic'
import Reveal from './Reveal'
import Section from './Section'
import { newStore, site } from '../data/site'

// The new store fills one tall photo; Directions sits in the bend at its foot.
export default function NewStore() {
  return (
    <Section title="Now Open" id="janipur">
      <Reveal className="nw">
        <div className="nw-pic">
          <img src="/ps/photo/janipur-tall.webp" alt="Inside the new Prem Sweets store in Janipur: a long lit counter, cane lamps and the hills of Kud drawn on the wall" width={985} height={1100} loading="lazy" />
          <h3>Janipur</h3>
          <p>Kud ka swaad, ab Janipur mein</p>
        </div>
        <a className="fu-i nw-call" href={`tel:+${site.phones[0].e164}`} aria-label="Call Prem Sweets"><Ic n="phone" /></a>
        <Bt w={188} href={newStore.map} icon={<Ic n="near" />}>Directions</Bt>
      </Reveal>
    </Section>
  )
}
