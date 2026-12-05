import { useEffect } from 'react'

function ShowModal({ show, isInWatchlist, onClose, onToggleWatchlist }) {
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

  const {
    id,
    title,
    genre,
    year,
    rating,
    poster,
    duration,
    maturity,
    cast,
    description,
  } = show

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
            src={poster}
            alt={`${title} poster`}
          />
        </div>

        <div className="modal-details-col">
          <div className="modal-badges">
            <span className="modal-genre-pill">{genre}</span>
            {maturity && <span className="modal-maturity">{maturity}</span>}
          </div>

          <h2 className="modal-title" id="modal-show-title">
            {title}
          </h2>

          <div className="modal-meta">
            <span className="modal-rating">★ {rating.toFixed(1)}</span>
            <span className="modal-dot">•</span>
            <span>{year}</span>
            {duration && (
              <>
                <span className="modal-dot">•</span>
                <span>{duration}</span>
              </>
            )}
          </div>

          <p className="modal-description">{description}</p>

          {cast && (
            <p className="modal-cast">
              <strong>Starring:</strong> {cast}
            </p>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className={`modal-watchlist-btn${isInWatchlist ? ' is-saved' : ''}`}
              aria-pressed={isInWatchlist}
              onClick={() => onToggleWatchlist(id)}
            >
              {isInWatchlist ? '✓ Remove' : '+ Add to Watchlist'}
            </button>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
            >
              Close
            </button>
          </div>

          <p className="modal-hint">Tip: Press Esc or click outside to close</p>
        </div>
      </div>
    </div>
  )
}

export default ShowModal
