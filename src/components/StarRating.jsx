import { useState } from 'react'
import { useWatchlist } from '../context/useWatchlist'

const STARS = [1, 2, 3, 4, 5]

function StarRating({ showId, size = 'md', showLabel = false }) {
  const { getRating, setRating } = useWatchlist()
  const [hoveredStar, setHoveredStar] = useState(0)

  const currentRating = getRating(showId)
  const displayRating = hoveredStar || currentRating

  return (
    <div
      className={`star-rating star-rating--${size}`}
      role="group"
      aria-label="Your personal star rating"
    >
      <div
        className="star-rating__stars"
        onMouseLeave={() => setHoveredStar(0)}
      >
        {STARS.map((star) => {
          const isFilled = star <= displayRating
          return (
            <button
              key={star}
              type="button"
              className={`star-rating__btn${isFilled ? ' is-filled' : ''}`}
              aria-label={`Rate ${star} out of 5 stars`}
              aria-pressed={currentRating === star}
              onMouseEnter={() => setHoveredStar(star)}
              onClick={() => setRating(showId, star)}
            >
              ★
            </button>
          )
        })}
      </div>

      {showLabel && (
        <span className="star-rating__label">
          {currentRating > 0
            ? `Your rating: ${currentRating}/5`
            : 'Rate this show'}
        </span>
      )}
    </div>
  )
}

export default StarRating
