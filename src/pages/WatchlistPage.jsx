import { Link } from 'react-router-dom'
import ShowCard from '../components/ShowCard'
import { useWatchlist } from '../context/useWatchlist'

function WatchlistPage() {
  const { watchlist, ratings } = useWatchlist()

  const ratedWatchlistCount = watchlist.filter(
    (show) => (ratings[show.id] || 0) > 0
  ).length

  return (
    <div className="watchlist-page">
      <div className="watchlist-page__container">
        <Link to="/" className="show-page__back">
          ← Back to Catalogue
        </Link>

        <header className="watchlist-page__header">
          <div>
            <span className="genre-filter__eyebrow">Personal Library</span>
            <h1 className="watchlist-page__title">My Watchlist</h1>
          </div>

          <div className="watchlist-page__stats">
            <span className="watchlist-stat">
              <strong>{watchlist.length}</strong>{' '}
              {watchlist.length === 1 ? 'Saved Show' : 'Saved Shows'}
            </span>
            <span className="watchlist-stat">
              <strong>{ratedWatchlistCount}</strong> Rated by You
            </span>
          </div>
        </header>

        {watchlist.length === 0 ? (
          <div className="watchlist-empty" role="status">
            <h2>Your Watchlist Is Empty</h2>
            <p>
              Save shows from the home catalogue, search results, or any show
              page — they stay saved right in your browser with your personal
              star ratings.
            </p>
            <Link to="/" className="retry-btn">
              Browse Live Shows
            </Link>
          </div>
        ) : (
          <div className="watchlist-grid">
            {watchlist.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default WatchlistPage
