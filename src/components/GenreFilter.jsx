function GenreFilter({ genres, selectedGenre, onSelectGenre, matchCount }) {
  return (
    <section className="genre-filter" aria-label="Filter catalogue by genre">
      <div className="genre-filter__header">
        <div className="genre-filter__label-group">
          <span className="genre-filter__eyebrow">Browse by Genre</span>
          <span className="genre-filter__summary">
            Showing <strong>{matchCount}</strong>{' '}
            {matchCount === 1 ? 'show' : 'shows'}
            {selectedGenre !== 'All' ? ` in ${selectedGenre}` : ''}
          </span>
        </div>

        <div className="genre-filter__buttons" role="group" aria-label="Show genres">
          {genres.map((genre) => {
            const isActive = selectedGenre === genre
            return (
              <button
                key={genre}
                type="button"
                className={`genre-btn${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelectGenre(genre)}
              >
                {genre}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default GenreFilter
