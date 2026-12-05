function ShowCard({ show }) {
  const { title, genre, year, rating, poster } = show

  return (
    <article className="show-card">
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
      </div>
    </article>
  )
}

export default ShowCard
