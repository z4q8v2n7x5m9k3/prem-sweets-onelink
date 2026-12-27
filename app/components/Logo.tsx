// The real Prem Sweets logo, white, in four layers so the two karigars can work the kadai.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`logo ${className}`} aria-hidden="true">
      <img className="l-pot" src="/ps/l-pot.webp" alt="" width={900} height={868} />
      <img className="l-left" src="/ps/l-left.webp" alt="" width={900} height={868} />
      <img className="l-right" src="/ps/l-right.webp" alt="" width={900} height={868} />
      <img className="l-name" src="/ps/l-name.webp" alt="" width={900} height={868} />
    </span>
  )
}
