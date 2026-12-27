import Ic from './Ic'
import Reveal from './Reveal'
import Section from './Section'
import { icons } from './icons'
import { newStore, site } from '../data/site'

export default function NewStore() {
  return (
    <Section title="Now Open in Janipur" id="janipur">
      <Reveal className="nw">
        <img src={newStore.photo} alt="Inside the new Prem Sweets store: a long lit counter, cane lamps and the hills of Kud drawn on the wall" width={1180} height={885} loading="lazy" />
        <p>Kud ka swaad, ab Janipur mein.</p>
        <div>
          <a className="sb" href={newStore.map} target="_blank" rel="noopener noreferrer"><i>{icons.maps}</i>Directions</a>
          <a className="sb sb-ghost" href={`tel:+${site.phones[0].e164}`}><Ic n="phone" />Call Now</a>
        </div>
      </Reveal>
    </Section>
  )
}
