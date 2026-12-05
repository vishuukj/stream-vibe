import { useEffect } from 'react'
import { useWatchlist } from '../context/useWatchlist'
import StarRating from './StarRating'
import {
  getShowGenres,
  getShowPoster,
  getShowRating,
  getShowYear,
  stripHtml,
} from '../utils/tvmaze'

function ShowModal({ show, onClose }) {
  const { add, remove, isInWatchlist } = useWatchlist()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!show) return null

  const saved = isInWatchlist(show.id)
  const title = show.name || show.title || 'Untitled Show'
  const genre = getShowGenres(show)[0]
  const year = getShowYear(show)
  const rating = getShowRating(show)
  const description = stripHtml(show.summary || show.description)

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-show-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-icon"
          aria-label="Close show details"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="modal-poster-col">
          <img
            className="modal-poster"
            src={getShowPoster(show, 'original')}
            alt={`${title} poster`}
          />
        </div>

        <div className="modal-details-col">
          <div className="modal-badges">
            <span className="modal-genre-pill">{genre}</span>
          </div>

          <h2 className="modal-title" id="modal-show-title">
            {title}
          </h2>

          <div className="modal-meta">
            <span className="modal-rating">
              {rating === 'N/A' ? 'N/A' : `★ ${rating}`}
            </span>
            <span className="modal-dot">•</span>
            <span>{year}</span>
          </div>

          <p className="modal-description">{description}</p>

          <div className="show-detail-card__rating-box">
            <StarRating showId={show.id} size="md" showLabel />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className={`modal-watchlist-btn${saved ? ' is-saved' : ''}`}
              aria-pressed={saved}
              onClick={() => (saved ? remove(show.id) : add(show))}
            >
              {saved ? '✓ Remove' : '+ Add to Watchlist'}
            </button>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowModal
