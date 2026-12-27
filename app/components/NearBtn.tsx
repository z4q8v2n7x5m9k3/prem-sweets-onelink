import { icons } from './icons'

export default function NearBtn({ busy, onClick }: { busy: boolean; onClick: () => void }) {
  return (
    <button type="button" className="nb" disabled={busy} onClick={onClick}>
      <img src="/ps/ink/map.webp" alt="" />
      <span><b>{busy ? 'Finding you…' : 'Find Nearest Store'}</b>See the one closest to you</span>
      <em>{icons.next}</em>
    </button>
  )
}
