import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StarRating from '../components/StarRating'
import { useWatchlist } from '../context/useWatchlist'
import {
  getPersonAvatar,
  getShowGenres,
  getShowPoster,
  getShowRating,
  getShowYear,
  stripHtml,
  TVMAZE_BASE_URL,
} from '../utils/tvmaze'

function ShowPage() {
  const { id } = useParams()
  const { add, remove, isInWatchlist } = useWatchlist()

  const [show, setShow] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadTick, setReloadTick] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const controller = new AbortController()

    async function loadShowDetails() {
      setIsLoading(true)
      setError(null)

      try {
        const showResponse = await fetch(`${TVMAZE_BASE_URL}/shows/${id}`, {
          signal: controller.signal,
        })

        if (!showResponse.ok) {
          throw new Error(
            showResponse.status === 404
              ? `We couldn't find a show with ID "${id}".`
              : `Failed to load show details (HTTP ${showResponse.status}).`
          )
        }

        const showData = await showResponse.json()
        setShow(showData)

        try {
          const castResponse = await fetch(
            `${TVMAZE_BASE_URL}/shows/${id}/cast`,
            { signal: controller.signal }
          )
          if (castResponse.ok) {
            const castData = await castResponse.json()
            setCast(Array.isArray(castData) ? castData : [])
          } else {
            setCast([])
          }
        } catch (castErr) {
          if (castErr.name !== 'AbortError') {
            setCast([])
          }
        }
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(
          err.message ||
            'Network error while contacting TVMaze. Please check your connection and try again.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadShowDetails()
    return () => controller.abort()
  }, [id, reloadTick])

  if (isLoading) {
    return (
      <div className="show-page">
        <div className="show-page__container">
          <Link to="/" className="show-page__back">
            ← Back to Catalogue
          </Link>
          <div className="status-banner status-banner--loading" role="status">
            <span className="status-spinner" aria-hidden="true" />
            <p>Loading show details from TVMaze…</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !show) {
    return (
      <div className="show-page">
        <div className="show-page__container">
          <Link to="/" className="show-page__back">
            ← Back to Catalogue
          </Link>
          <div className="status-banner status-banner--error" role="alert">
            <h2>Unable to Load Show</h2>
            <p>{error || 'Show details could not be loaded.'}</p>
            <div className="status-banner__actions">
              <button
                type="button"
                className="retry-btn"
                onClick={() => setReloadTick((n) => n + 1)}
              >
                Try Again
              </button>
              <Link to="/" className="show-page__back-btn">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const saved = isInWatchlist(show.id)
  const genres = getShowGenres(show)
  const rating = getShowRating(show)
  const year = getShowYear(show)
  const summary = stripHtml(show.summary)
  const networkName = show.network?.name || show.webChannel?.name
  const uniqueCast = []
  const seenCastIds = new Set()
  for (const entry of cast) {
    const key = `${entry.person?.id}-${entry.character?.id}`
    if (!seenCastIds.has(key)) {
      seenCastIds.add(key)
      uniqueCast.push(entry)
    }
    if (uniqueCast.length >= 12) break
  }

  return (
    <div className="show-page">
      <div className="show-page__container">
        <div className="show-page__top-nav">
          <Link to="/" className="show-page__back">
            ← Back to Catalogue
          </Link>
          <Link to="/watchlist" className="show-page__back">
            View My Watchlist →
          </Link>
        </div>

        <article className="show-detail-card">
          <div className="show-detail-card__poster-wrap">
            <img
              className="show-detail-card__poster"
              src={getShowPoster(show, 'original')}
              alt={`${show.name} poster`}
            />
          </div>

          <div className="show-detail-card__content">
            <div className="show-detail-card__genres">
              {genres.map((genre) => (
                <span key={genre} className="modal-genre-pill">
                  {genre}
                </span>
              ))}
              {show.status && (
                <span className="modal-maturity">{show.status}</span>
              )}
            </div>

            <h1 className="show-detail-card__title">{show.name}</h1>

            <div className="show-detail-card__meta">
              <span className="modal-rating">
                {rating === 'N/A' ? 'N/A' : `★ ${rating} TVMaze`}
              </span>
              <span className="modal-dot">•</span>
              <span>{year}</span>
              {show.runtime && (
                <>
                  <span className="modal-dot">•</span>
                  <span>{show.runtime} min</span>
                </>
              )}
              {networkName && (
                <>
                  <span className="modal-dot">•</span>
                  <span>{networkName}</span>
                </>
              )}
              {show.language && (
                <>
                  <span className="modal-dot">•</span>
                  <span>{show.language}</span>
                </>
              )}
            </div>

            <p className="show-detail-card__summary">{summary}</p>

            <div className="show-detail-card__rating-box">
              <StarRating showId={show.id} size="lg" showLabel />
            </div>

            <div className="show-detail-card__actions">
              <button
                type="button"
                className={`modal-watchlist-btn${saved ? ' is-saved' : ''}`}
                aria-pressed={saved}
                onClick={() => (saved ? remove(show.id) : add(show))}
              >
                {saved ? '✓ Remove from Watchlist' : '+ Add to Watchlist'}
              </button>

              {show.officialSite && (
                <a
                  href={show.officialSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-close-btn"
                >
                  Official Site ↗
                </a>
              )}
            </div>
          </div>
        </article>

        <section className="cast-section" aria-labelledby="cast-heading">
          <div className="show-row__header">
            <h2 className="show-row__title" id="cast-heading">
              Top Cast
            </h2>
            <span className="show-row__count">
              {uniqueCast.length}{' '}
              {uniqueCast.length === 1 ? 'member' : 'members'}
            </span>
          </div>

          {uniqueCast.length === 0 ? (
            <div className="show-row__empty">
              <p className="show-row__empty-text">
                No cast information is listed for this show yet.
              </p>
            </div>
          ) : (
            <div className="cast-grid">
              {uniqueCast.map((entry) => (
                <div
                  key={`${entry.person?.id}-${entry.character?.id || entry.character?.name}`}
                  className="cast-card"
                >
                  <img
                    className="cast-card__avatar"
                    src={getPersonAvatar(entry.person)}
                    alt={entry.person?.name || 'Cast member'}
                    loading="lazy"
                  />
                  <div className="cast-card__info">
                    <h3 className="cast-card__actor">
                      {entry.person?.name || 'Unknown Actor'}
                    </h3>
                    {entry.character?.name && (
                      <p className="cast-card__character">
                        as {entry.character.name}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default ShowPage
