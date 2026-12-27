// Five stars, the last one part filled to match the rating.
export default function Stars({ rating }: { rating: number }) {
  const star = 'M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z'
  return (
    <span className="ps-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={star} /></svg>
          <em style={{ width: `${Math.max(0, Math.min(1, rating - i)) * 100}%` }}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={star} /></svg></em>
        </span>
      ))}
    </span>
  )
}
