import { Link } from 'react-router-dom'
import { useWatchlist } from '../context/useWatchlist'
import StarRating from './StarRating'
import {
  getShowGenres,
  getShowPoster,
  getShowRating,
  getShowYear,
} from '../utils/tvmaze'

function ShowCard({ show }) {
  const { add, remove, isInWatchlist } = useWatchlist()

  const saved = isInWatchlist(show.id)
  const name = show.name || show.title || 'Untitled Show'
  const primaryGenre = getShowGenres(show)[0]
  const year = getShowYear(show)
  const rating = getShowRating(show)
  const poster = getShowPoster(show, 'medium')

  const handleToggle = () => {
    if (saved) {
      remove(show.id)
    } else {
      add(show)
    }
  }

  return (
    <article className="show-card">
      <Link
        to={`/show/${show.id}`}
        className="show-card__link"
        aria-label={`Open ${name} details page`}
      >
        <div className="show-card__poster-wrap">
          <img
            className="show-card__poster"
            src={poster}
            alt={`${name} poster`}
            loading="lazy"
          />
          <div className="show-card__overlay">
            <span className="show-card__genre-pill">{primaryGenre}</span>
          </div>
        </div>

        <div className="show-card__body">
          <h3 className="show-card__title" title={name}>
            {name}
          </h3>
          <div className="show-card__meta">
            <span className="show-card__year">{year}</span>
            <span className="show-card__rating">
              {rating === 'N/A' ? 'N/A' : `★ ${rating}`}
            </span>
          </div>
        </div>
      </Link>

      <div className="show-card__footer">
        <StarRating showId={show.id} size="sm" />

        <button
          type="button"
          className={`show-card__watchlist-btn${saved ? ' is-saved' : ''}`}
          aria-pressed={saved}
          onClick={handleToggle}
        >
          {saved ? '✓ Remove' : '+ Add to Watchlist'}
        </button>
      </div>
    </article>
  )
}

export default ShowCard
