// A drawing in both looks: cream lines for the red page, red lines for the white one. Only the one in use is loaded.
export default function Duo({ src, className = '' }: { src: string; className?: string }) {
  const red = src === 'emblem-white' ? 'emblem-red' : `r/${src.startsWith('strip/') ? src.replace('/', '-') : src.split('/').pop()}`
  return (
    <>
      <img className={`${className} on-red`} src={`/ps/${src}.webp`} alt="" loading="lazy" />
      <img className={`${className} on-white`} src={`/ps/${red}.webp`} alt="" loading="lazy" />
    </>
  )
}
