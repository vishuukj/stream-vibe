function ShowCard({ show, isInWatchlist = false, onSelectShow, onToggleWatchlist }) {
  const { id, title, genre, year, rating, poster } = show

  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectShow?.(show)
    }
  }

  return (
    <article
      className="show-card"
      tabIndex={0}
      role="button"
      aria-label={`View details for ${title}`}
      onClick={() => onSelectShow?.(show)}
      onKeyDown={handleCardKeyDown}
    >
      <div className="show-card__poster-wrap">
        <img
          className="show-card__poster"
          src={poster}
          alt={`${title} poster`}
          loading="lazy"
        />
        <div className="show-card__overlay">
          <span className="show-card__genre-pill">{genre}</span>
        </div>
      </div>

      <div className="show-card__info">
        <h3 className="show-card__title" title={title}>
          {title}
        </h3>
        <div className="show-card__meta">
          <span className="show-card__year">{year}</span>
          <span className="show-card__rating">★ {rating.toFixed(1)}</span>
        </div>

        <button
          type="button"
          className={`show-card__watchlist-btn${isInWatchlist ? ' is-saved' : ''}`}
          aria-pressed={isInWatchlist}
          onClick={(event) => {
            event.stopPropagation()
            onToggleWatchlist?.(id)
          }}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {isInWatchlist ? '✓ Remove' : '+ Add to Watchlist'}
        </button>
      </div>
    </article>
  )
}

export default ShowCard
